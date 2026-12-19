// KAZUTube サーバー関数（Vercel）
// DB接続・ログイン・権限チェックはすべてここで行います。
// 必要な環境変数: DATABASE_URL, SESSION_SECRET, ADMIN_PASSWORD,
//                 CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
import { neon } from "@neondatabase/serverless";
import crypto from "node:crypto";

class HttpError extends Error {
  constructor(status, message, extra = {}) {
    super(message);
    this.status = status;
    this.extra = extra;
  }
}

/* ---------- DB ---------- */
let _sql = null;
function getSql() {
  if (!_sql) {
    if (!process.env.DATABASE_URL) throw new HttpError(500, "DATABASE_URL が設定されていません。");
    _sql = neon(process.env.DATABASE_URL);
  }
  return _sql;
}
const sql = (strings, ...values) => getSql()(strings, ...values);

/* ---------- セッション（署名付きCookie） ---------- */
const COOKIE = "kt_session";
const MAX_AGE = 60 * 60 * 24 * 30;

function getSecret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 16) throw new HttpError(500, "SESSION_SECRET が未設定、または短すぎます（16文字以上）。");
  return s;
}

function signToken(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", getSecret()).update(body).digest("base64url");
  return `${body}.${sig}`;
}

function verifyToken(token) {
  if (!token || !token.includes(".")) return null;
  const [body, sig] = token.split(".");
  const expected = crypto.createHmac("sha256", getSecret()).update(body).digest("base64url");
  const a = Buffer.from(sig || "");
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, "base64url").toString());
    if (!p.exp || p.exp < Date.now() / 1000) return null;
    return p;
  } catch {
    return null;
  }
}

function parseCookies(header = "") {
  const out = {};
  header.split(";").forEach((part) => {
    const i = part.indexOf("=");
    if (i < 0) return;
    try {
      out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
    } catch { /* ignore */ }
  });
  return out;
}

function setSession(res, payload) {
  const token = signToken({ ...payload, exp: Math.floor(Date.now() / 1000) + MAX_AGE });
  res.setHeader("Set-Cookie", `${COOKIE}=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${MAX_AGE}`);
}

function clearSession(res) {
  res.setHeader("Set-Cookie", `${COOKIE}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`);
}

/* ---------- パスワード ---------- */
function hashPassword(pw) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(pw, salt, 32);
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

function safeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

// 保存形式が scrypt$... ならハッシュ照合、それ以外（旧: 平文）なら平文照合
function verifyPassword(pw, stored) {
  if (!stored) return true; // パスワードなしのチャンネル
  if (stored.startsWith("scrypt$")) {
    const [, saltHex, hashHex] = stored.split("$");
    const calc = crypto.scryptSync(pw, Buffer.from(saltHex, "hex"), 32);
    const exp = Buffer.from(hashHex, "hex");
    return calc.length === exp.length && crypto.timingSafeEqual(calc, exp);
  }
  return safeEqual(pw, stored);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- 入力チェック ---------- */
function text(v, { max, min = 0, label }) {
  const s = typeof v === "string" ? v.trim() : "";
  if (s.length < min) throw new HttpError(400, `${label}を入力してください。`);
  if (s.length > max) throw new HttpError(400, `${label}は${max}文字以内にしてください。`);
  return s;
}

function toId(v, label = "ID") {
  const s = String(v ?? "");
  if (!/^\d{1,18}$/.test(s)) throw new HttpError(400, `${label}が不正です。`);
  return s;
}

function httpsUrl(v, { cloudinaryOnly = false } = {}) {
  const s = typeof v === "string" ? v.trim() : "";
  if (!s) return "";
  if (s.length > 1000) throw new HttpError(400, "URLが長すぎます。");
  let u;
  try {
    u = new URL(s);
  } catch {
    throw new HttpError(400, "URLが不正です。");
  }
  if (u.protocol !== "https:") throw new HttpError(400, "URLは https:// で始まる必要があります。");
  if (cloudinaryOnly) {
    const cn = process.env.CLOUDINARY_CLOUD_NAME;
    if (u.hostname !== "res.cloudinary.com" || (cn && !u.pathname.startsWith(`/${cn}/`))) {
      throw new HttpError(400, "アップロード済みファイルのURLではありません。");
    }
  }
  return u.toString();
}

// "#ゲーム #実況" のような入力から、正規化したタグ文字列を作る
function parseTags(v) {
  const src = (typeof v === "string" ? v : "").normalize("NFKC");
  const found = src.match(/#[^\s#]+/g) || [];
  const out = [];
  for (const raw of found) {
    const t = raw.slice(1).toLowerCase();
    if (t.length > 30) throw new HttpError(400, "タグは1つ30文字以内にしてください。");
    if (!out.includes(t)) out.push(t);
  }
  if (out.length > 10) throw new HttpError(400, "タグは10個までです。");
  return out.map((t) => `#${t}`).join(" ");
}

// schema.sql が未実行のとき（列/テーブルが無い）
function isSchemaError(e) {
  return e?.code === "42703" || e?.code === "42P01" || /column .* does not exist|relation .* does not exist/i.test(e?.message || "");
}

function isBanned(ch) {
  if (!ch || !ch.banned_until) return false;
  const t = new Date(ch.banned_until).getTime();
  return !Number.isNaN(t) && t > Date.now();
}

/* ---------- ユーザー ---------- */
async function getUser(req, res) {
  const p = verifyToken(parseCookies(req.headers.cookie || "")[COOKIE]);
  if (!p) return null;
  if (p.r === "admin") return { role: "admin", name: "管理者" };
  if (p.r === "channel" && /^\d+$/.test(String(p.id))) {
    const rows = await sql`
      SELECT id, name, icon_url, banned_until
      FROM channels
      WHERE id = ${String(p.id)}::bigint
      LIMIT 1
    `;
    const ch = rows[0];
    if (!ch || isBanned(ch)) {
      clearSession(res);
      return null;
    }
    return { role: "channel", id: String(ch.id), name: ch.name, icon_url: ch.icon_url };
  }
  return null;
}

function requireUser(ctx) {
  if (!ctx.user) throw new HttpError(401, "ログインが必要です。");
  return ctx.user;
}

function requireAdmin(ctx) {
  const u = requireUser(ctx);
  if (u.role !== "admin") throw new HttpError(403, "管理者のみ実行できます。");
  return u;
}

function canEditChannel(user, channelId) {
  return !!user && (user.role === "admin" || (user.role === "channel" && user.id === String(channelId)));
}

function requireChannelEditor(ctx, channelId) {
  const u = requireUser(ctx);
  if (!canEditChannel(u, channelId)) throw new HttpError(403, "このチャンネルを編集する権限がありません。");
  return u;
}

function actorKeyOf(user, req) {
  if (user?.role === "channel") return `ch:${user.id}`;
  if (user?.role === "admin") return "admin";
  const v = String(req.headers["x-viewer-id"] || "");
  return /^[A-Za-z0-9-]{8,64}$/.test(v) ? `guest:${v}` : null;
}

/* ---------- 共通クエリ ---------- */
async function getEngagement(actor) {
  const [likeRows, subRows] = await Promise.all([
    sql`SELECT video_id, COUNT(*)::int AS count FROM video_likes GROUP BY video_id`,
    sql`SELECT channel_id, COUNT(*)::int AS count FROM channel_subscriptions GROUP BY channel_id`
  ]);
  let myLikes = [];
  let mySubs = [];
  if (actor) {
    const [ml, ms] = await Promise.all([
      sql`SELECT video_id FROM video_likes WHERE actor_key = ${actor}`,
      sql`SELECT channel_id FROM channel_subscriptions WHERE actor_key = ${actor}`
    ]);
    myLikes = ml.map((r) => String(r.video_id));
    mySubs = ms.map((r) => String(r.channel_id));
  }
  return {
    likeCounts: Object.fromEntries(likeRows.map((r) => [String(r.video_id), r.count])),
    subCounts: Object.fromEntries(subRows.map((r) => [String(r.channel_id), r.count])),
    myLikes,
    mySubs
  };
}

async function getPlaylists() {
  let pls;
  let items;
  try {
    [pls, items] = await Promise.all([
      sql`SELECT id, channel_id, title, description FROM playlists ORDER BY id ASC`,
      sql`SELECT playlist_id, video_id FROM playlist_videos ORDER BY position ASC, added_at ASC`
    ]);
  } catch (e) {
    if (isSchemaError(e)) return { playlists: [], playlistItems: {}, schemaMissing: true };
    throw e;
  }
  const playlistItems = {};
  items.forEach((r) => {
    const k = String(r.playlist_id);
    (playlistItems[k] ||= []).push(String(r.video_id));
  });
  return { playlists: pls, playlistItems };
}

async function getPlaylistRow(id) {
  const rows = await sql`
    SELECT id, channel_id, title, description
    FROM playlists
    WHERE id = ${id}::bigint
    LIMIT 1
  `;
  if (!rows[0]) throw new HttpError(404, "再生リストが見つかりません。");
  return rows[0];
}

/* ---------- アクション ---------- */
const actions = {
  /* ===== 公開 ===== */
  async bootstrap(ctx) {
    const [videos, channels, pl, engagement] = await Promise.all([
      sql`
        SELECT
          v.*,
          c.name AS channel_name,
          c.icon_url AS channel_icon,
          c.banned_until AS channel_banned_until
        FROM videos v
        LEFT JOIN channels c ON v.channel_id = c.id
        WHERE c.banned_until IS NULL OR c.banned_until <= NOW()
        ORDER BY v.id DESC
      `,
      sql`
        SELECT id, name, icon_url, banner_url, description, banned_until
        FROM channels
        ORDER BY id ASC
      `.catch(async (e) => {
        if (!isSchemaError(e)) throw e;
        const rows = await sql`SELECT id, name, icon_url, banned_until FROM channels ORDER BY id ASC`;
        return rows.map((r) => ({ ...r, banner_url: "", description: "" }));
      }),
      getPlaylists(),
      getEngagement(ctx.actor)
    ]);
    return {
      videos,
      channels,
      playlists: pl.playlists,
      playlistItems: pl.playlistItems,
      schemaMissing: Boolean(pl.schemaMissing),
      engagement
    };
  },

  async engagement(ctx) {
    return getEngagement(ctx.actor);
  },

  async playlists() {
    return getPlaylists();
  },

  async video(ctx, body) {
    const id = toId(body.id, "動画ID");
    const rows = await sql`
      SELECT
        v.*,
        c.name AS channel_name,
        c.icon_url AS channel_icon,
        c.banned_until AS channel_banned_until
      FROM videos v
      LEFT JOIN channels c ON v.channel_id = c.id
      WHERE v.id = ${id}::bigint
      LIMIT 1
    `;
    const v = rows[0];
    if (!v || (isBanned({ banned_until: v.channel_banned_until }) && ctx.user?.role !== "admin")) {
      throw new HttpError(404, "動画が見つかりません。");
    }
    return { video: v };
  },

  async setLike(ctx, body) {
    if (!ctx.actor) throw new HttpError(400, "ブラウザの識別情報がありません。");
    const id = toId(body.videoId, "動画ID");
    if (body.on) {
      const ex = await sql`SELECT 1 FROM videos WHERE id = ${id}::bigint`;
      if (ex.length === 0) throw new HttpError(404, "動画が見つかりません。");
      await sql`
        INSERT INTO video_likes (video_id, actor_key)
        VALUES (${id}::bigint, ${ctx.actor})
        ON CONFLICT (video_id, actor_key) DO NOTHING
      `;
    } else {
      await sql`DELETE FROM video_likes WHERE video_id = ${id}::bigint AND actor_key = ${ctx.actor}`;
    }
    return { ok: true };
  },

  async setSub(ctx, body) {
    if (!ctx.actor) throw new HttpError(400, "ブラウザの識別情報がありません。");
    const id = toId(body.channelId, "チャンネルID");
    if (body.on) {
      const ex = await sql`SELECT 1 FROM channels WHERE id = ${id}::bigint`;
      if (ex.length === 0) throw new HttpError(404, "チャンネルが見つかりません。");
      await sql`
        INSERT INTO channel_subscriptions (channel_id, actor_key)
        VALUES (${id}::bigint, ${ctx.actor})
        ON CONFLICT (channel_id, actor_key) DO NOTHING
      `;
    } else {
      await sql`DELETE FROM channel_subscriptions WHERE channel_id = ${id}::bigint AND actor_key = ${ctx.actor}`;
    }
    return { ok: true };
  },

  /* ===== ログイン ===== */
  async me(ctx) {
    return { user: ctx.user };
  },

  async loginChannelList() {
    const channels = await sql`
      SELECT id, name, icon_url, banned_until, (COALESCE(password, '') <> '') AS has_password
      FROM channels
      ORDER BY id ASC
    `;
    return { channels };
  },

  async loginChannel(ctx, body) {
    const cid = toId(body.id, "チャンネルID");
    const pw = typeof body.password === "string" ? body.password : "";
    const rows = await sql`
      SELECT id, name, icon_url, banned_until, ban_reason, password
      FROM channels
      WHERE id = ${cid}::bigint
      LIMIT 1
    `;
    const ch = rows[0];
    if (!ch || !verifyPassword(pw, ch.password || "")) {
      await sleep(500);
      throw new HttpError(401, "パスワードが違います。");
    }
    if (isBanned(ch)) {
      throw new HttpError(403, "このチャンネルはBANされています。", {
        banned_until: ch.banned_until,
        ban_reason: ch.ban_reason || ""
      });
    }
    // 旧: 平文保存のパスワードをログイン成功時にハッシュへ移行
    if (ch.password && !ch.password.startsWith("scrypt$")) {
      await sql`UPDATE channels SET password = ${hashPassword(pw)} WHERE id = ${cid}::bigint`;
    }
    setSession(ctx.res, { r: "channel", id: String(ch.id) });
    return { user: { role: "channel", id: String(ch.id), name: ch.name, icon_url: ch.icon_url } };
  },

  async loginAdmin(ctx, body) {
    const expected = process.env.ADMIN_PASSWORD;
    if (!expected) throw new HttpError(500, "ADMIN_PASSWORD が設定されていません。");
    const pw = typeof body.password === "string" ? body.password : "";
    if (!safeEqual(pw, expected)) {
      await sleep(500);
      throw new HttpError(401, "管理者パスワードが違います。");
    }
    setSession(ctx.res, { r: "admin" });
    return { user: { role: "admin", name: "管理者" } };
  },

  async logout(ctx) {
    clearSession(ctx.res);
    return { ok: true };
  },

  /* ===== アップロード署名（ログイン必須） ===== */
  async signUpload(ctx) {
    requireUser(ctx);
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;
    if (!cloudName || !apiKey || !apiSecret) {
      throw new HttpError(500, "Cloudinary の環境変数が設定されていません。");
    }
    const timestamp = Math.floor(Date.now() / 1000);
    const folder = "kazutube";
    const signature = crypto
      .createHash("sha1")
      .update(`folder=${folder}&timestamp=${timestamp}${apiSecret}`)
      .digest("hex");
    return { cloudName, apiKey, timestamp, folder, signature };
  },

  /* ===== スタジオ ===== */
  async studioVideos(ctx) {
    const user = requireUser(ctx);
    const videos = user.role === "admin"
      ? await sql`
          SELECT v.*, c.name AS channel_name, c.icon_url AS channel_icon, c.banned_until AS channel_banned_until
          FROM videos v
          LEFT JOIN channels c ON v.channel_id = c.id
          ORDER BY v.id DESC
        `
      : await sql`
          SELECT v.*, c.name AS channel_name, c.icon_url AS channel_icon, c.banned_until AS channel_banned_until
          FROM videos v
          LEFT JOIN channels c ON v.channel_id = c.id
          WHERE v.channel_id = ${user.id}::bigint
          ORDER BY v.id DESC
        `;
    return { videos };
  },

  async studioChannels(ctx) {
    requireAdmin(ctx);
    const channels = await sql`
      SELECT
        c.id,
        c.name,
        c.icon_url,
        c.banned_until,
        c.ban_reason,
        (COALESCE(c.password, '') <> '') AS has_password,
        COUNT(v.id)::int AS video_count
      FROM channels c
      LEFT JOIN videos v ON v.channel_id = c.id
      GROUP BY c.id, c.name, c.icon_url, c.banned_until, c.ban_reason, c.password
      ORDER BY c.id ASC
    `;
    return { channels };
  },

  async postVideo(ctx, body) {
    const user = requireUser(ctx);
    const title = text(body.title, { min: 1, max: 150, label: "タイトル" });
    const videoUrl = httpsUrl(body.videoUrl, { cloudinaryOnly: true });
    const thumbUrl = httpsUrl(body.thumbnailUrl, { cloudinaryOnly: true });
    if (!videoUrl) throw new HttpError(400, "動画URLがありません。");

    let channelId;
    if (user.role === "admin") {
      channelId = toId(body.channelId, "投稿先チャンネル");
      const ex = await sql`SELECT 1 FROM channels WHERE id = ${channelId}::bigint`;
      if (ex.length === 0) throw new HttpError(404, "投稿先チャンネルが見つかりません。");
    } else {
      channelId = user.id;
    }

    const tags = parseTags(body.tags);
    try {
      await sql`
        INSERT INTO videos (channel_id, title, video_url, thumbnail_url, is_short, tags)
        VALUES (${channelId}::bigint, ${title}, ${videoUrl}, ${thumbUrl || null}, ${Boolean(body.isShort)}, ${tags})
      `;
    } catch (e) {
      if (!isSchemaError(e)) throw e;
      if (tags) throw new HttpError(500, "タグの保存には schema.sql の実行が必要です。");
      await sql`
        INSERT INTO videos (channel_id, title, video_url, thumbnail_url, is_short)
        VALUES (${channelId}::bigint, ${title}, ${videoUrl}, ${thumbUrl || null}, ${Boolean(body.isShort)})
      `;
    }
    return { ok: true };
  },

  async updateVideoTags(ctx, body) {
    const user = requireUser(ctx);
    const id = toId(body.id, "動画ID");
    const target = await sql`SELECT channel_id FROM videos WHERE id = ${id}::bigint`;
    if (target.length === 0) throw new HttpError(404, "動画が見つかりません。");
    if (!canEditChannel(user, target[0].channel_id)) throw new HttpError(403, "この動画を編集する権限がありません。");
    const tags = parseTags(body.tags);
    try {
      await sql`UPDATE videos SET tags = ${tags} WHERE id = ${id}::bigint`;
    } catch (e) {
      if (isSchemaError(e)) throw new HttpError(500, "タグの保存には schema.sql の実行が必要です。");
      throw e;
    }
    return { ok: true, tags };
  },

  async deleteVideo(ctx, body) {
    const user = requireUser(ctx);
    const id = toId(body.id, "動画ID");
    const target = await sql`SELECT channel_id FROM videos WHERE id = ${id}::bigint`;
    if (target.length === 0) throw new HttpError(404, "削除対象の動画が見つかりませんでした。");
    if (!canEditChannel(user, target[0].channel_id)) throw new HttpError(403, "この動画を削除する権限がありません。");
    await sql`DELETE FROM video_likes WHERE video_id = ${id}::bigint`;
    await sql`DELETE FROM videos WHERE id = ${id}::bigint`;
    return { ok: true };
  },

  /* ===== チャンネル管理 ===== */
  async addChannel(ctx, body) {
    requireAdmin(ctx);
    const name = text(body.name, { min: 1, max: 60, label: "チャンネル名" });
    const password = typeof body.password === "string" ? body.password : "";
    if (password.length > 200) throw new HttpError(400, "パスワードが長すぎます。");
    const iconUrl = httpsUrl(body.iconUrl);
    await sql`
      INSERT INTO channels (name, password, icon_url)
      VALUES (${name}, ${password ? hashPassword(password) : ""}, ${iconUrl})
    `;
    return { ok: true };
  },

  async deleteChannel(ctx, body) {
    requireAdmin(ctx);
    const id = toId(body.id, "チャンネルID");
    await sql`DELETE FROM video_likes WHERE video_id IN (SELECT id FROM videos WHERE channel_id = ${id}::bigint)`;
    await sql`DELETE FROM channel_subscriptions WHERE channel_id = ${id}::bigint`;
    await sql`DELETE FROM videos WHERE channel_id = ${id}::bigint`;
    const rows = await sql`DELETE FROM channels WHERE id = ${id}::bigint RETURNING id`;
    if (rows.length === 0) throw new HttpError(404, "削除対象のチャンネルが見つかりませんでした。");
    return { ok: true };
  },

  async banChannel(ctx, body) {
    requireAdmin(ctx);
    const id = toId(body.id, "チャンネルID");
    const until = new Date(String(body.until || ""));
    if (Number.isNaN(until.getTime()) || until.getTime() <= Date.now()) {
      throw new HttpError(400, "現在より未来の日時を指定してください。");
    }
    const reason = text(body.reason, { max: 200, label: "理由" });
    await sql`
      UPDATE channels
      SET banned_until = ${until.toISOString()}::timestamptz, ban_reason = ${reason}
      WHERE id = ${id}::bigint
    `;
    return { ok: true };
  },

  async unbanChannel(ctx, body) {
    requireAdmin(ctx);
    const id = toId(body.id, "チャンネルID");
    await sql`UPDATE channels SET banned_until = NULL, ban_reason = '' WHERE id = ${id}::bigint`;
    return { ok: true };
  },

  async updateChannel(ctx, body) {
    const id = toId(body.id, "チャンネルID");
    requireChannelEditor(ctx, id);
    const name = text(body.name, { min: 1, max: 60, label: "チャンネル名" });
    const description = text(body.description, { max: 1000, label: "説明" });
    const iconUrl = httpsUrl(body.iconUrl);
    const bannerUrl = httpsUrl(body.bannerUrl);
    let rows;
    try {
      rows = await sql`
        UPDATE channels
        SET name = ${name}, description = ${description}, icon_url = ${iconUrl}, banner_url = ${bannerUrl}
        WHERE id = ${id}::bigint
        RETURNING id
      `;
    } catch (e) {
      if (!isSchemaError(e)) throw e;
      if (bannerUrl || description) {
        throw new HttpError(500, "説明・バナーの保存には schema.sql の実行が必要です（アイコンと名前だけなら保存できます）。");
      }
      rows = await sql`
        UPDATE channels
        SET name = ${name}, icon_url = ${iconUrl}
        WHERE id = ${id}::bigint
        RETURNING id
      `;
    }
    if (rows.length === 0) throw new HttpError(404, "チャンネルが見つかりません。");

    const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";
    if (newPassword) {
      if (newPassword.length > 200) throw new HttpError(400, "パスワードが長すぎます。");
      await sql`UPDATE channels SET password = ${hashPassword(newPassword)} WHERE id = ${id}::bigint`;
    }
    return { ok: true };
  },

  /* ===== 再生リスト ===== */
  async createPlaylist(ctx, body) {
    const channelId = toId(body.channelId, "チャンネルID");
    requireChannelEditor(ctx, channelId);
    const title = text(body.title, { min: 1, max: 100, label: "タイトル" });
    const description = text(body.description, { max: 500, label: "説明" });
    await sql`
      INSERT INTO playlists (channel_id, title, description)
      VALUES (${channelId}::bigint, ${title}, ${description})
    `;
    return { ok: true };
  },

  async updatePlaylist(ctx, body) {
    const pl = await getPlaylistRow(toId(body.id, "再生リストID"));
    requireChannelEditor(ctx, pl.channel_id);
    const title = text(body.title, { min: 1, max: 100, label: "タイトル" });
    const description = text(body.description, { max: 500, label: "説明" });
    await sql`
      UPDATE playlists
      SET title = ${title}, description = ${description}
      WHERE id = ${String(pl.id)}::bigint
    `;
    return { ok: true };
  },

  async deletePlaylist(ctx, body) {
    const pl = await getPlaylistRow(toId(body.id, "再生リストID"));
    requireChannelEditor(ctx, pl.channel_id);
    await sql`DELETE FROM playlist_videos WHERE playlist_id = ${String(pl.id)}::bigint`;
    await sql`DELETE FROM playlists WHERE id = ${String(pl.id)}::bigint`;
    return { ok: true };
  },

  async addToPlaylist(ctx, body) {
    const pl = await getPlaylistRow(toId(body.playlistId, "再生リストID"));
    requireChannelEditor(ctx, pl.channel_id);
    const videoId = toId(body.videoId, "動画ID");
    const v = await sql`SELECT channel_id FROM videos WHERE id = ${videoId}::bigint`;
    if (v.length === 0) throw new HttpError(404, "動画が見つかりません。");
    if (String(v[0].channel_id) !== String(pl.channel_id)) {
      throw new HttpError(400, "同じチャンネルの動画だけ追加できます。");
    }
    await sql`
      INSERT INTO playlist_videos (playlist_id, video_id, position)
      SELECT ${String(pl.id)}::bigint, ${videoId}::bigint, COALESCE(MAX(position), 0) + 1
      FROM playlist_videos
      WHERE playlist_id = ${String(pl.id)}::bigint
      ON CONFLICT (playlist_id, video_id) DO NOTHING
    `;
    return { ok: true };
  },

  async removeFromPlaylist(ctx, body) {
    const pl = await getPlaylistRow(toId(body.playlistId, "再生リストID"));
    requireChannelEditor(ctx, pl.channel_id);
    const videoId = toId(body.videoId, "動画ID");
    await sql`
      DELETE FROM playlist_videos
      WHERE playlist_id = ${String(pl.id)}::bigint AND video_id = ${videoId}::bigint
    `;
    return { ok: true };
  }
};

/* ---------- ハンドラ ---------- */
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }
  if (!String(req.headers["content-type"] || "").includes("application/json")) {
    return res.status(415).json({ error: "Content-Type は application/json にしてください。" });
  }

  try {
    let body = req.body;
    if (typeof body === "string") {
      try {
        body = JSON.parse(body);
      } catch {
        throw new HttpError(400, "リクエストが不正です。");
      }
    }
    body = body && typeof body === "object" ? body : {};

    const fn = Object.prototype.hasOwnProperty.call(actions, body.action) ? actions[body.action] : null;
    if (!fn) throw new HttpError(400, "不明な操作です。");

    const user = await getUser(req, res);
    const ctx = { req, res, user, actor: actorKeyOf(user, req) };
    const result = await fn(ctx, body);
    return res.status(200).json(result ?? { ok: true });
  } catch (error) {
    if (error instanceof HttpError) {
      return res.status(error.status).json({ error: error.message, ...error.extra });
    }
    console.error("API error:", error);
    return res.status(500).json({ error: "サーバーでエラーが発生しました。" });
  }
}