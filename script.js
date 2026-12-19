/* ===================== DOM ===================== */
const btnHome = document.getElementById("btn-home");
const btnShorts = document.getElementById("btn-shorts");
const btnLib = document.getElementById("btn-lib");
const btnSub = document.getElementById("btn-sub");
const btnMyCh = document.getElementById("btn-mych");
const btnStudio = document.getElementById("btn-studio");
const logoEl = document.getElementById("logo");
const home = document.querySelector(".home");
const shorts = document.querySelector(".shorts");
const lib = document.querySelector(".lib");
const sub = document.querySelector(".sub");
const studio = document.querySelector(".studio");
const chPage = document.querySelector(".ch-page");
const plPage = document.querySelector(".pl-page");
const homeGrid = document.getElementById("home-grid");
const shortsGrid = document.getElementById("shorts-grid");
const libLikedGrid = document.getElementById("lib-liked-grid");
const libEmpty = document.getElementById("lib-empty");
const subEmpty = document.getElementById("sub-empty");
const subChannelsList = document.getElementById("sub-channels-list");
const subVideosHeading = document.getElementById("sub-videos-heading");
const subVideosEmpty = document.getElementById("sub-videos-empty");
const subVideosGrid = document.getElementById("sub-videos-grid");
const toastEl = document.getElementById("toast");

/* 検索 */
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const searchPage = document.querySelector(".search-page");
const searchTitle = document.getElementById("search-title");
const searchChannelsHeading = document.getElementById("search-channels-heading");
const searchChannelsList = document.getElementById("search-channels");
const searchEmpty = document.getElementById("search-empty");
const searchGrid = document.getElementById("search-grid");
const postTags = document.getElementById("post-tags");

/* チャンネルページ */
const chNotice = document.getElementById("ch-notice");
const chContent = document.getElementById("ch-content");
const chBanner = document.getElementById("ch-banner");
const chAvatarWrap = document.getElementById("ch-avatar");
const chNameEl = document.getElementById("ch-name");
const chMetaEl = document.getElementById("ch-meta");
const chDescEl = document.getElementById("ch-desc");
const chSubBtn = document.getElementById("ch-sub-btn");
const chEditBtn = document.getElementById("ch-edit-btn");
const chCopyBtn = document.getElementById("ch-copy-btn");
const chTabBtns = Array.from(document.querySelectorAll(".ch-tab"));
const chPanelVideos = document.getElementById("ch-panel-videos");
const chPanelShorts = document.getElementById("ch-panel-shorts");
const chPanelPlaylists = document.getElementById("ch-panel-playlists");
const chVideosGrid = document.getElementById("ch-videos-grid");
const chVideosEmpty = document.getElementById("ch-videos-empty");
const chShortsGrid = document.getElementById("ch-shorts-grid");
const chShortsEmpty = document.getElementById("ch-shorts-empty");
const chPlToolbar = document.getElementById("ch-pl-toolbar");
const chPlCreate = document.getElementById("ch-pl-create");
const chPlEmpty = document.getElementById("ch-pl-empty");
const chPlGrid = document.getElementById("ch-pl-grid");

/* 再生リストページ */
const plpNotice = document.getElementById("plp-notice");
const plpBody = document.getElementById("plp-body");
const plpTitle = document.getElementById("plp-title");
const plpMeta = document.getElementById("plp-meta");
const plpDesc = document.getElementById("plp-desc");
const plpPlayBtn = document.getElementById("plp-play-btn");
const plpCopyBtn = document.getElementById("plp-copy-btn");
const plpEditBtn = document.getElementById("plp-edit-btn");
const plpDelBtn = document.getElementById("plp-del-btn");
const plpAddBar = document.getElementById("plp-add-bar");
const plpAddSelect = document.getElementById("plp-add-select");
const plpAddBtn = document.getElementById("plp-add-btn");
const plpEmpty = document.getElementById("plp-empty");
const plpGrid = document.getElementById("plp-grid");

/* 再生リスト モーダル */
const plModal = document.getElementById("pl-modal");
const plModalClose = document.getElementById("pl-modal-close");
const plModalHeading = document.getElementById("pl-modal-heading");
const formPl = document.getElementById("form-pl");
const plTitleInput = document.getElementById("pl-title-input");
const plDescInput = document.getElementById("pl-desc-input");
const btnSubmitPl = document.getElementById("btn-submit-pl");
const plError = document.getElementById("pl-error");

/* チャンネル編集 モーダル */
const chEditModal = document.getElementById("ch-edit-modal");
const chEditClose = document.getElementById("ch-edit-close");
const formChEdit = document.getElementById("form-ch-edit");
const chEditName = document.getElementById("ch-edit-name");
const chEditDesc = document.getElementById("ch-edit-desc");
const chEditPass = document.getElementById("ch-edit-pass");
const chEditProgress = document.getElementById("ch-edit-progress");
const btnSubmitChEdit = document.getElementById("btn-submit-ch-edit");
const chEditError = document.getElementById("ch-edit-error");
const editUI = {
  banner: {
    img: document.getElementById("ch-edit-banner-img"),
    input: document.getElementById("ch-edit-banner-input"),
    clear: document.getElementById("ch-edit-banner-clear"),
    empty: document.getElementById("ch-edit-banner-empty")
  },
  icon: {
    img: document.getElementById("ch-edit-icon-img"),
    input: document.getElementById("ch-edit-icon-input"),
    clear: document.getElementById("ch-edit-icon-clear"),
    empty: document.getElementById("ch-edit-icon-empty")
  }
};

/* スタジオ */
const studioHeading = document.getElementById("studio-heading");
const studioTabPost = document.getElementById("studio-tab-post");
const studioTabVideos = document.getElementById("studio-tab-videos");
const studioTabChannels = document.getElementById("studio-tab-channels");
const studioPanelPost = document.getElementById("studio-panel-post");
const studioPanelVideos = document.getElementById("studio-panel-videos");
const studioPanelChannels = document.getElementById("studio-panel-channels");
const studioMessage = document.getElementById("studio-message");
const formVideoPost = document.getElementById("form-video-post");
const postChannelWrap = document.getElementById("post-channel-wrap");
const postChannelSelect = document.getElementById("post-channel-select");
const postTitle = document.getElementById("post-title");
const postVideoFile = document.getElementById("post-video-file");
const videoDropzone = document.getElementById("video-dropzone");
const videoPreviewWrap = document.getElementById("video-preview-wrap");
const postVideoPreview = document.getElementById("post-video-preview");
const videoFileInfo = document.getElementById("video-file-info");
const btnClearVideo = document.getElementById("btn-clear-video");
const postThumbFile = document.getElementById("post-thumb-file");
const thumbDropzone = document.getElementById("thumb-dropzone");
const thumbPreviewWrap = document.getElementById("thumb-preview-wrap");
const postThumbPreview = document.getElementById("post-thumb-preview");
const thumbFileInfo = document.getElementById("thumb-file-info");
const btnClearThumb = document.getElementById("btn-clear-thumb");
const postIsShort = document.getElementById("post-is-short");
const uploadProgressWrap = document.getElementById("upload-progress-wrap");
const uploadProgressText = document.getElementById("upload-progress-text");
const uploadProgressBar = document.getElementById("upload-progress-bar");
const btnSubmitPost = document.getElementById("btn-submit-post");
const filterVideoKeyword = document.getElementById("filter-video-keyword");
const filterVideoChannel = document.getElementById("filter-video-channel");
const studioVideosList = document.getElementById("studio-videos-list");
const formChannelAdd = document.getElementById("form-channel-add");
const addChName = document.getElementById("add-ch-name");
const addChPassword = document.getElementById("add-ch-password");
const addChIcon = document.getElementById("add-ch-icon");
const btnSubmitAddCh = document.getElementById("btn-submit-add-ch");
const studioChannelsList = document.getElementById("studio-channels-list");

/* プレイヤー */
const playerModal = document.getElementById("player-modal");
const playerContent = playerModal?.querySelector(".player-content");
const playerVideo = document.getElementById("player-video");
const playerTitle = document.getElementById("player-title");
const playerChannel = playerModal?.querySelector(".player-channel");
const playerSubBtn = document.getElementById("player-sub-btn");
const playerLikeBtn = document.getElementById("player-like-btn");
const playerLikeCount = document.getElementById("player-like-count");
const playerCopyBtn = document.getElementById("player-copy-btn");
const playerClose = document.getElementById("player-close");
const playerPlaylistBar = document.getElementById("player-playlist-bar");
const playerPlText = document.getElementById("player-pl-text");
const playerPlPrev = document.getElementById("player-pl-prev");
const playerPlNext = document.getElementById("player-pl-next");
const playerPlAdd = document.getElementById("player-pl-add");
const playerPlSelect = document.getElementById("player-pl-select");
const playerPlAddBtn = document.getElementById("player-pl-add-btn");

/* ログイン / BAN */
const btnLogin = document.getElementById("btn-login");
const btnLogout = document.getElementById("btn-logout");
const accountBox = document.getElementById("account-box");
const accountAvatar = document.getElementById("account-avatar");
const accountName = document.getElementById("account-name");
const accountRole = document.getElementById("account-role");
const loginModal = document.getElementById("login-modal");
const loginClose = document.getElementById("login-close");
const tabChannel = document.getElementById("tab-channel");
const tabAdmin = document.getElementById("tab-admin");
const formChannelLogin = document.getElementById("form-channel-login");
const formAdminLogin = document.getElementById("form-admin-login");
const loginChannelSelect = document.getElementById("login-channel-select");
const loginChannelPassWrap = document.getElementById("login-channel-pass-wrap");
const loginChannelPass = document.getElementById("login-channel-pass");
const loginChannelNote = document.getElementById("login-channel-note");
const btnSubmitChannel = document.getElementById("btn-submit-channel");
const loginAdminPass = document.getElementById("login-admin-pass");
const btnSubmitAdmin = document.getElementById("btn-submit-admin");
const loginError = document.getElementById("login-error");
const banModal = document.getElementById("ban-modal");
const banClose = document.getElementById("ban-close");
const banTargetName = document.getElementById("ban-target-name");
const formBan = document.getElementById("form-ban");
const banDuration = document.getElementById("ban-duration");
const banCustomWrap = document.getElementById("ban-custom-wrap");
const banCustomUntil = document.getElementById("ban-custom-until");
const banReason = document.getElementById("ban-reason");
const btnSubmitBan = document.getElementById("btn-submit-ban");
const banError = document.getElementById("ban-error");

/* ===================== 設定 ===================== */
const API_URL = "/api/rpc";
const LOGIN_STORAGE_KEY = "kazutube_session"; // 表示用キャッシュ（認証はサーバーのCookie）
const VIEWER_STORAGE_KEY = "kazutube_viewer_id";

/* ===================== 状態 ===================== */
let allPublicVideos = [];
let allChannels = [];
let allPlaylists = [];
let playlistItems = new Map(); // playlistId(string) -> [videoId(string)]
let cachedStudioVideos = [];
let cachedStudioChannels = [];
let likeCounts = new Map();
let likedVideoIds = new Set();
let subCounts = new Map();
let subscribedChannelIds = new Set();
let currentPlayerVideo = null;
let currentPlaylistCtx = null; // { playlist, ids }
let currentStudioTab = "post";
let banTargetId = null;
let toastTimer = null;
let shortMuted = true;
let shortsObserver = null;
let renderedShortIdsKey = null;
let activeShortSlide = null;
let selectedVideoFile = null;
let selectedThumbFile = null;
let videoPreviewObjectUrl = null;
let thumbPreviewObjectUrl = null;

let currentPage = null;
let lastBaseHash = null;
let currentChannelId = null;
let currentChTab = "videos";
let currentPlaylistId = null;
let currentSearchQuery = "";
let dataReadyPromise = null;
let schemaWarned = false;

let plModalMode = "create";
let plModalEditId = null;
let plModalChannelId = null;

const editState = {
  id: null,
  icon: { file: null, url: "", obj: null },
  banner: { file: null, url: "", obj: null }
};

/* ===================== 共通ヘルパー ===================== */
function getViewerId() {
  try {
    let id = localStorage.getItem(VIEWER_STORAGE_KEY) || "";
    if (!/^[A-Za-z0-9-]{8,64}$/.test(id)) {
      id = typeof crypto?.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(VIEWER_STORAGE_KEY, id);
    }
    return id;
  } catch {
    return "";
  }
}

function banMessage(data) {
  const until = formatBanUntil(data?.banned_until);
  const reason = data?.ban_reason ? `（理由: ${data.ban_reason}）` : "";
  return `このチャンネルは ${until} までBANされています。${reason}`;
}

async function api(action, body = {}) {
  let res;
  try {
    res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Viewer-Id": getViewerId() },
      body: JSON.stringify({ action, ...body })
    });
  } catch {
    throw new Error("サーバーに接続できませんでした。");
  }

  let data = {};
  try {
    data = await res.json();
  } catch { /* ignore */ }

  if (!res.ok) {
    const err = new Error(data.error || `エラーが発生しました (HTTP ${res.status})`);
    err.status = res.status;
    err.data = data;
    if (res.status === 401 && !["loginChannel", "loginAdmin", "me"].includes(action) && getCurrentUser()) {
      showToast("ログインが無効になりました（期限切れ・BAN・削除など）。再度ログインしてください。", true);
      setCurrentUser(null);
    }
    throw err;
  }
  return data;
}

function normalizeId(rawId) {
  return /^\d+$/.test(String(rawId)) ? Number(rawId) : rawId;
}

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getLikeCount(videoId) {
  return likeCounts.get(String(videoId)) || 0;
}

function getSubCount(channelId) {
  return subCounts.get(String(channelId)) || 0;
}


function showToast(text, isError = false) {
  if (!toastEl) return;
  toastEl.textContent = text;
  toastEl.classList.toggle("error", isError);
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 4000);
}

function isVideoFile(file) {
  return file && (file.type.startsWith("video/") || /\.(mp4|webm|mov|m4v|ogv|ogg)$/i.test(file.name));
}

function isImageFile(file) {
  return file && (file.type.startsWith("image/") || /\.(png|jpe?g|webp|gif)$/i.test(file.name));
}

/* ---------- URL ---------- */
function buildUrl(hashPath) {
  const u = new URL(location.href);
  u.hash = hashPath;
  return u.toString();
}
function getVideoUrl(videoId) { return buildUrl(`/watch/${videoId}`); }
function getChannelUrl(channelId) { return buildUrl(`/channel/${channelId}`); }
function getPlaylistUrl(playlistId) { return buildUrl(`/playlist/${playlistId}`); }

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("URLをコピーしました。");
  } catch {
    window.prompt("このURLをコピーしてください", text);
  }
}

/* ---------- 権限 ---------- */
function isOwnChannel(channelId) {
  const u = getCurrentUser();
  return u?.role === "channel" && String(u.id) === String(channelId);
}
function canEditChannel(channelId) {
  const u = getCurrentUser();
  return !!u && (u.role === "admin" || isOwnChannel(channelId));
}

/* ---------- 検索 ---------- */
function findChannel(id) {
  return allChannels.find((c) => String(c.id) === String(id)) || null;
}
function findVideo(id) {
  return allPublicVideos.find((v) => String(v.id) === String(id)) || null;
}
function findPlaylist(id) {
  return allPlaylists.find((p) => String(p.id) === String(id)) || null;
}
function getPlaylistVideos(pl) {
  return (playlistItems.get(String(pl.id)) || []).map((id) => findVideo(id)).filter(Boolean);
}

/* ===================== 検索・タグ ===================== */
function getVideoTags(video) {
  return String(video?.tags || "").split(/\s+/).filter((t) => t.startsWith("#") && t.length > 1);
}

function normalizeSearch(text) {
  return String(text || "").normalize("NFKC").toLowerCase().trim();
}

function parseSearchTerms(query) {
  return normalizeSearch(query).split(/\s+/).filter((t) => t && t !== "#");
}

function videoMatchesTerms(video, terms) {
  const tags = getVideoTags(video).map((t) => t.slice(1));
  const hay = normalizeSearch(`${video.title || ""} ${video.channel_name || ""}`);
  return terms.every((term) => {
    if (term.startsWith("#")) {
      const key = term.slice(1);
      return tags.some((t) => t.includes(key));
    }
    return hay.includes(term) || tags.some((t) => t.includes(term));
  });
}

function searchFor(query) {
  const q = String(query || "").trim();
  navigate(q ? `/search?q=${encodeURIComponent(q)}` : "/");
}

function renderSearchPage() {
  if (!searchPage) return;
  const terms = parseSearchTerms(currentSearchQuery);
  searchGrid.innerHTML = "";
  searchChannelsList.innerHTML = "";

  if (terms.length === 0) {
    searchTitle.textContent = "検索";
    searchChannelsHeading.classList.add("hidden");
    searchEmpty.textContent = "キーワードを入力してください。（#タグ でタグ検索もできます）";
    searchEmpty.classList.remove("hidden");
    return;
  }

  searchTitle.textContent = `「${currentSearchQuery.trim()}」の検索結果`;

  // チャンネル（タグ指定が無いときだけ名前で検索）
  const hasTagTerm = terms.some((t) => t.startsWith("#"));
  const channels = hasTagTerm
    ? []
    : allChannels.filter(
      (ch) => !isChannelBanned(ch) && terms.every((t) => normalizeSearch(ch.name).includes(t))
    );
  searchChannelsHeading.classList.toggle("hidden", channels.length === 0);
  channels.forEach((ch) => {
    const card = document.createElement("div");
    card.className = "sub-ch-card";

    const info = document.createElement("div");
    info.className = "sub-ch-info link-ch";
    info.addEventListener("click", () => navigate(`/channel/${ch.id}`));
    info.appendChild(createChannelAvatar(ch.icon_url, ch.name, 42));

    const texts = document.createElement("div");
    texts.className = "studio-row-texts";
    const nameRow = document.createElement("div");
    nameRow.className = "sub-ch-name link-text";
    nameRow.textContent = ch.name;
    texts.appendChild(nameRow);
    const countEl = document.createElement("div");
    countEl.className = "sub-ch-count";
    countEl.textContent = `登録者 ${getSubCount(ch.id)}人`;
    texts.appendChild(countEl);

    info.appendChild(texts);
    card.appendChild(info);
    searchChannelsList.appendChild(card);
  });

  const videos = allPublicVideos.filter((v) => videoMatchesTerms(v, terms));
  videos.forEach((v) => searchGrid.appendChild(createVideoCard(v)));
  searchEmpty.textContent = "該当する動画はありません。";
  searchEmpty.classList.toggle("hidden", videos.length > 0);
}

searchForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  searchFor(searchInput?.value || "");
});

/* ===================== ルーティング（#/...） ===================== */
function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, query] = raw.split("?");
  const parts = path.split("/").filter(Boolean);
  return { parts, params: new URLSearchParams(query || "") };
}

function navigate(path) {
  const target = `#${path}`;
  if (location.hash === target || (path === "/" && (location.hash === "" || location.hash === "#"))) {
    handleRoute();
  } else {
    location.hash = path;
  }
}

async function fetchVideoById(id) {
  if (!/^\d+$/.test(String(id))) return null;
  try {
    const { video } = await api("video", { id: String(id) });
    return video || null;
  } catch {
    return null;
  }
}

async function handleRoute() {
  if (dataReadyPromise) await dataReadyPromise;

  const { parts, params } = parseHash();
  const head = parts[0] || "home";

  if (head !== "watch") {
    hidePlayerModal();
    lastBaseHash = location.hash || "#/";
  }

  switch (head) {
    case "home":
      showPage("home");
      break;
    case "shorts":
      showPage("shorts");
      break;
    case "lib":
      showPage("lib");
      renderLibraryPage();
      break;
    case "sub":
      showPage("sub");
      renderSubscriptionsPage();
      break;
    case "search":
      currentSearchQuery = params.get("q") || "";
      if (searchInput) searchInput.value = currentSearchQuery;
      showPage("search");
      renderSearchPage();
      window.scrollTo(0, 0);
      break;
    case "studio":
      await openStudio();
      break;
    case "channel":
      currentChannelId = parts[1] || null;
      currentChTab = ["shorts", "playlists"].includes(parts[2]) ? parts[2] : "videos";
      showPage("channel");
      renderChannelPage();
      window.scrollTo(0, 0);
      break;
    case "playlist":
      currentPlaylistId = parts[1] || null;
      showPage("playlist");
      renderPlaylistPage();
      window.scrollTo(0, 0);
      break;
    case "watch": {
      const id = parts[1];
      const listId = params.get("list");
      let video = findVideo(id);
      let allowed = !!video;
      if (!video) {
        video = await fetchVideoById(id);
        if (video) {
          const banned = isChannelBanned({ banned_until: video.channel_banned_until });
          allowed = !banned || getCurrentUser()?.role === "admin";
        }
      }
      if (!video || !allowed) {
        showToast("この動画は見つからないか、公開されていません。", true);
        location.hash = (lastBaseHash || "#/").replace(/^#/, "") || "/";
        return;
      }
      if (!currentPage) {
        showPage("home");
        lastBaseHash = video.channel_id != null ? `#/channel/${video.channel_id}` : "#/";
      }
      openPlayerModal(video, listId);
      break;
    }
    default:
      showPage("home");
  }
}

function showPage(page) {
  currentPage = page;
  home?.classList.toggle("hidden", page !== "home");
  shorts?.classList.toggle("hidden", page !== "shorts");
  lib?.classList.toggle("hidden", page !== "lib");
  sub?.classList.toggle("hidden", page !== "sub");
  studio?.classList.toggle("hidden", page !== "studio");
  chPage?.classList.toggle("hidden", page !== "channel");
  plPage?.classList.toggle("hidden", page !== "playlist");
  searchPage?.classList.toggle("hidden", page !== "search");
  document.body.classList.toggle("shorts-mode", page === "shorts");

  if (page === "shorts") {
    requestAnimationFrame(() => playVisibleShort());
  } else {
    pauseAllShortVideos();
  }
}

/* ===================== アップロード ===================== */
function setUploadProgress(text, percent) {
  if (!uploadProgressWrap || !uploadProgressText || !uploadProgressBar) return;
  uploadProgressWrap.classList.remove("hidden");
  uploadProgressText.textContent = text;
  uploadProgressBar.style.width = `${Math.max(0, Math.min(100, percent))}%`;
}

function hideUploadProgress() {
  if (!uploadProgressWrap || !uploadProgressBar) return;
  uploadProgressWrap.classList.add("hidden");
  uploadProgressBar.style.width = "0%";
}

async function uploadToCloudinary(file, resourceType, onProgress) {
  const sig = await api("signUpload", { resourceType });

  return new Promise((resolve, reject) => {
    const url = `https://api.cloudinary.com/v1_1/${encodeURIComponent(sig.cloudName)}/${resourceType}/upload`;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("api_key", sig.apiKey);
    formData.append("timestamp", String(sig.timestamp));
    formData.append("folder", sig.folder);
    formData.append("signature", sig.signature);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);

    xhr.upload.addEventListener("progress", (e) => {
      if (e.lengthComputable && typeof onProgress === "function") {
        onProgress(Math.round((e.loaded / e.total) * 100));
      }
    });

    xhr.addEventListener("load", () => {
      let data = {};
      try {
        data = JSON.parse(xhr.responseText || "{}");
      } catch {
        reject(new Error("アップロード結果の読み込みに失敗しました。"));
        return;
      }

      if (xhr.status >= 200 && xhr.status < 300 && data.secure_url) {
        resolve(data.secure_url);
      } else {
        const msg = data.error?.message || `HTTP ${xhr.status}`;
        reject(new Error(`アップロード失敗: ${msg}`));
      }
    });

    xhr.addEventListener("error", () => {
      reject(new Error("通信エラーが発生しました。ネット接続やCloudinary設定を確認してください。"));
    });

    xhr.send(formData);
  });
}

function clearVideoSelection() {
  selectedVideoFile = null;
  if (postVideoFile) postVideoFile.value = "";
  if (videoPreviewObjectUrl) {
    URL.revokeObjectURL(videoPreviewObjectUrl);
    videoPreviewObjectUrl = null;
  }
  if (postVideoPreview) {
    postVideoPreview.pause();
    postVideoPreview.removeAttribute("src");
    postVideoPreview.load();
  }
  videoPreviewWrap?.classList.add("hidden");
  videoDropzone?.classList.remove("hidden");
}

function setVideoSelection(file) {
  if (!isVideoFile(file)) {
    showStudioMessage("動画ファイル（MP4 / WebM / MOV など）を選んでください。", true);
    return;
  }
  clearStudioMessage();
  if (videoPreviewObjectUrl) URL.revokeObjectURL(videoPreviewObjectUrl);
  selectedVideoFile = file;
  videoPreviewObjectUrl = URL.createObjectURL(file);
  if (postVideoPreview) postVideoPreview.src = videoPreviewObjectUrl;
  if (videoFileInfo) videoFileInfo.textContent = `${file.name}（${formatFileSize(file.size)}）`;
  videoDropzone?.classList.add("hidden");
  videoPreviewWrap?.classList.remove("hidden");
}

function clearThumbSelection() {
  selectedThumbFile = null;
  if (postThumbFile) postThumbFile.value = "";
  if (thumbPreviewObjectUrl) {
    URL.revokeObjectURL(thumbPreviewObjectUrl);
    thumbPreviewObjectUrl = null;
  }
  if (postThumbPreview) postThumbPreview.removeAttribute("src");
  thumbPreviewWrap?.classList.add("hidden");
  thumbDropzone?.classList.remove("hidden");
}

function setThumbSelection(file) {
  if (!isImageFile(file)) {
    showStudioMessage("画像ファイル（PNG / JPG / WebP など）を選んでください。", true);
    return;
  }
  clearStudioMessage();
  if (thumbPreviewObjectUrl) URL.revokeObjectURL(thumbPreviewObjectUrl);
  selectedThumbFile = file;
  thumbPreviewObjectUrl = URL.createObjectURL(file);
  if (postThumbPreview) postThumbPreview.src = thumbPreviewObjectUrl;
  if (thumbFileInfo) thumbFileInfo.textContent = `${file.name}（${formatFileSize(file.size)}）`;
  thumbDropzone?.classList.add("hidden");
  thumbPreviewWrap?.classList.remove("hidden");
}

function resetPostForm() {
  formVideoPost?.reset();
  clearVideoSelection();
  clearThumbSelection();
  hideUploadProgress();
}

function bindUploadZone(zone, input, onSelect) {
  if (!zone || !input) return;
  zone.addEventListener("click", () => input.click());
  zone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      input.click();
    }
  });
  zone.addEventListener("dragover", (e) => {
    e.preventDefault();
    zone.classList.add("dragover");
  });
  zone.addEventListener("dragleave", () => {
    zone.classList.remove("dragover");
  });
  zone.addEventListener("drop", (e) => {
    e.preventDefault();
    zone.classList.remove("dragover");
    const file = e.dataTransfer?.files?.[0];
    if (file) onSelect(file);
  });
  input.addEventListener("change", () => {
    const file = input.files?.[0];
    if (file) onSelect(file);
  });
}

bindUploadZone(videoDropzone, postVideoFile, setVideoSelection);
bindUploadZone(thumbDropzone, postThumbFile, setThumbSelection);
btnClearVideo?.addEventListener("click", clearVideoSelection);
btnClearThumb?.addEventListener("click", clearThumbSelection);

/* ===================== ユーザー / BAN ===================== */
function getCurrentUser() {
  try {
    const raw = localStorage.getItem(LOGIN_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeUserCache(user) {
  try {
    if (user) {
      localStorage.setItem(LOGIN_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(LOGIN_STORAGE_KEY);
    }
  } catch { /* ignore */ }
}

function setCurrentUser(user) {
  writeUserCache(user);
  updateAccountUI();
  refreshAllViews();
}

function isChannelBanned(ch) {
  if (!ch || !ch.banned_until) return false;
  const d = new Date(ch.banned_until);
  return !Number.isNaN(d.getTime()) && d.getTime() > Date.now();
}

function formatBanUntil(bannedUntil) {
  const d = new Date(bannedUntil);
  if (Number.isNaN(d.getTime())) return "";
  if (d.getUTCFullYear() >= 2099) return "無期限";
  return d.toLocaleString("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function toDatetimeLocalValue(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function showStudioMessage(text, isError = false) {
  if (!studioMessage) return;
  studioMessage.textContent = text;
  studioMessage.classList.toggle("error", isError);
  studioMessage.classList.remove("hidden");
}

function clearStudioMessage() {
  if (!studioMessage) return;
  studioMessage.textContent = "";
  studioMessage.classList.remove("error");
  studioMessage.classList.add("hidden");
}

function resetConfirmButton(btn, label = "削除") {
  if (!btn || !btn.isConnected) return;
  if (btn.dataset.confirmTimer) clearTimeout(Number(btn.dataset.confirmTimer));
  btn.disabled = false;
  btn.dataset.confirmed = "";
  btn.textContent = label;
}

function confirmTwoClick(btn, label = "削除") {
  if (!btn) return true;
  if (btn.dataset.confirmed !== "true") {
    btn.dataset.confirmed = "true";
    btn.textContent = "本当に削除？";
    if (btn.dataset.confirmTimer) clearTimeout(Number(btn.dataset.confirmTimer));
    btn.dataset.confirmTimer = String(setTimeout(() => {
      resetConfirmButton(btn, label);
    }, 4000));
    return false;
  }
  if (btn.dataset.confirmTimer) clearTimeout(Number(btn.dataset.confirmTimer));
  btn.disabled = true;
  btn.textContent = "削除中...";
  return true;
}

/* ===================== 表示パーツ ===================== */
function createChannelAvatar(iconUrl, name, size = 36) {
  const safeName = (name || "?").trim() || "?";
  const initial = Array.from(safeName)[0].toUpperCase();
  const cleanUrl = typeof iconUrl === "string" ? iconUrl.trim() : "";

  const makeFallback = () => {
    const fallback = document.createElement("div");
    fallback.className = "ch-avatar-fallback";
    fallback.style.width = `${size}px`;
    fallback.style.height = `${size}px`;
    fallback.style.fontSize = `${Math.max(12, Math.floor(size * 0.45))}px`;
    fallback.textContent = initial;
    return fallback;
  };

  if (!cleanUrl) return makeFallback();

  const img = document.createElement("img");
  img.src = cleanUrl;
  img.alt = safeName;
  img.className = "ch-avatar";
  img.style.width = `${size}px`;
  img.style.height = `${size}px`;
  img.addEventListener("error", () => {
    img.replaceWith(makeFallback());
  });

  return img;
}

function makeChannelLink(el, channelId) {
  if (!el || channelId === null || channelId === undefined || channelId === "") return;
  el.classList.add("link-ch");
  el.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/channel/${channelId}`);
  });
}

function createThumbElement(video) {
  const thumbUrl = typeof video?.thumbnail_url === "string" ? video.thumbnail_url.trim() : "";
  const videoUrl = typeof video?.video_url === "string" ? video.video_url.trim() : "";

  if (thumbUrl) {
    const thumb = document.createElement("img");
    thumb.src = thumbUrl;
    thumb.alt = video.title || "";
    thumb.className = "video-thumb";
    return thumb;
  }
  if (videoUrl) {
    const preview = document.createElement("video");
    preview.src = videoUrl.includes("#") ? videoUrl : `${videoUrl}#t=0.1`;
    preview.preload = "metadata";
    preview.muted = true;
    preview.playsInline = true;
    preview.className = "video-thumb";
    return preview;
  }
  const box = document.createElement("div");
  box.className = "video-thumb";
  return box;
}

function createVideoCard(video, opts = {}) {
  const card = document.createElement("a");
  card.className = "video-card";
  card.href = `#/watch/${video.id}${opts.listId ? `?list=${opts.listId}` : ""}`;

  card.appendChild(createThumbElement(video));

  const meta = document.createElement("div");
  meta.className = "video-meta";

  const channelName = video.channel_name || `チャンネルID: ${video.channel_id}`;
  const avatar = createChannelAvatar(video.channel_icon, channelName, 36);
  makeChannelLink(avatar, video.channel_id);
  meta.appendChild(avatar);

  const texts = document.createElement("div");
  texts.className = "video-texts";

  const title = document.createElement("h3");
  title.className = "video-card-title";
  title.textContent = video.title;
  texts.appendChild(title);

  const chName = document.createElement("div");
  chName.className = "video-card-channel link-text";
  chName.textContent = channelName;
  makeChannelLink(chName, video.channel_id);
  texts.appendChild(chName);

  const stats = document.createElement("div");
  stats.className = "video-card-stats";
  stats.textContent = `高評価 ${getLikeCount(video.id)}件`;
  texts.appendChild(stats);

  const cardTags = getVideoTags(video);
  if (cardTags.length > 0) {
    const tagRow = document.createElement("div");
    tagRow.className = "video-card-tags";
    cardTags.forEach((tag) => {
      const chip = document.createElement("span");
      chip.className = "tag-chip";
      chip.textContent = tag;
      chip.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        searchFor(tag);
      });
      tagRow.appendChild(chip);
    });
    texts.appendChild(tagRow);
  }

  if (typeof opts.onRemove === "function") {
    const rm = document.createElement("button");
    rm.type = "button";
    rm.className = "studio-btn danger card-remove-btn";
    rm.textContent = "再生リストから外す";
    rm.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      opts.onRemove(rm);
    });
    texts.appendChild(rm);
  }

  meta.appendChild(texts);
  card.appendChild(meta);
  return card;
}

function createPlaylistCard(pl) {
  const card = document.createElement("a");
  card.className = "pl-card";
  card.href = `#/playlist/${pl.id}`;

  const vids = getPlaylistVideos(pl);
  const wrap = document.createElement("div");
  wrap.className = "pl-thumb-wrap";
  wrap.appendChild(createThumbElement(vids[0] || null));

  const badge = document.createElement("div");
  badge.className = "pl-thumb-badge";
  badge.textContent = `${vids.length}本`;
  wrap.appendChild(badge);
  card.appendChild(wrap);

  const title = document.createElement("h3");
  title.className = "video-card-title pl-card-title";
  title.textContent = pl.title;
  card.appendChild(title);

  const meta = document.createElement("div");
  meta.className = "video-card-stats";
  meta.textContent = `再生リスト ・ 動画 ${vids.length}本`;
  card.appendChild(meta);

  return card;
}

/* ===================== 高評価 / 登録 ===================== */
function renderAllEngagementUI() {
  renderVideos(allPublicVideos);
  renderLibraryPage();
  renderSubscriptionsPage();
  if (currentPage === "channel") renderChannelPage();
  if (currentPage === "playlist") renderPlaylistPage();
  if (currentPage === "search") renderSearchPage();
  updatePlayerEngagementUI();
  if (studio && !studio.classList.contains("hidden")) {
    renderStudioVideos();
    if (getCurrentUser()?.role === "admin") renderStudioChannels();
  }
}

function applyEngagement(e) {
  likeCounts = new Map(Object.entries(e?.likeCounts || {}).map(([k, v]) => [String(k), Number(v) || 0]));
  likedVideoIds = new Set((e?.myLikes || []).map(String));
  subCounts = new Map(Object.entries(e?.subCounts || {}).map(([k, v]) => [String(k), Number(v) || 0]));
  subscribedChannelIds = new Set((e?.mySubs || []).map(String));
}

function applyPlaylists(d) {
  allPlaylists = d?.playlists || [];
  playlistItems = new Map(
    Object.entries(d?.playlistItems || {}).map(([k, v]) => [String(k), (v || []).map(String)])
  );
}

async function loadEngagement() {
  try {
    applyEngagement(await api("engagement"));
  } catch (error) {
    console.error("高評価・登録情報の読み込みに失敗しました:", error);
  }
}

async function loadPlaylists() {
  try {
    applyPlaylists(await api("playlists"));
  } catch (error) {
    console.error("再生リストの読み込みに失敗しました:", error);
  }
}


async function refreshAllViews() {
  await loadVideos();
  if (studio && !studio.classList.contains("hidden")) {
    const user = getCurrentUser();
    if (user) {
      await Promise.all([
        loadStudioVideos(),
        user.role === "admin" ? loadStudioChannels() : Promise.resolve()
      ]);
    }
  }
}

function renderPlayerChannelBlock(video) {
  if (!playerChannel) return;
  const channelName = video.channel_name || `チャンネルID: ${video.channel_id}`;
  playerChannel.innerHTML = "";
  playerChannel.appendChild(createChannelAvatar(video.channel_icon, channelName, 36));

  const meta = document.createElement("div");
  meta.className = "player-ch-meta";

  const nameEl = document.createElement("div");
  nameEl.className = "player-ch-name";
  nameEl.textContent = channelName;
  meta.appendChild(nameEl);

  const subCountEl = document.createElement("div");
  subCountEl.className = "player-ch-subs";
  subCountEl.textContent = `登録者 ${getSubCount(video.channel_id)}人`;
  meta.appendChild(subCountEl);

  playerChannel.appendChild(meta);
}

function updatePlayerPlaylistUI() {
  if (!currentPlayerVideo) return;

  if (playerPlaylistBar && playerPlText && playerPlPrev && playerPlNext) {
    if (currentPlaylistCtx) {
      const { playlist, ids } = currentPlaylistCtx;
      const idx = ids.indexOf(String(currentPlayerVideo.id));
      playerPlText.textContent = `再生リスト: ${playlist.title}（${idx + 1}/${ids.length}）`;
      playerPlPrev.disabled = idx <= 0;
      playerPlNext.disabled = idx < 0 || idx >= ids.length - 1;
      playerPlaylistBar.classList.remove("hidden");
    } else {
      playerPlaylistBar.classList.add("hidden");
    }
  }

  if (playerPlAdd && playerPlSelect) {
    const channelId = currentPlayerVideo.channel_id;
    const pls = canEditChannel(channelId)
      ? allPlaylists.filter((p) => String(p.channel_id) === String(channelId))
      : [];
    if (pls.length === 0) {
      playerPlAdd.classList.add("hidden");
    } else {
      const prev = playerPlSelect.value;
      playerPlSelect.innerHTML = "";
      pls.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = String(p.id);
        opt.textContent = p.title;
        playerPlSelect.appendChild(opt);
      });
      if (prev && pls.some((p) => String(p.id) === prev)) playerPlSelect.value = prev;
      playerPlAdd.classList.remove("hidden");
    }
  }
}

function updatePlayerEngagementUI() {
  if (!currentPlayerVideo) return;
  const videoIdKey = String(currentPlayerVideo.id);
  const channelIdKey = String(currentPlayerVideo.channel_id ?? "");

  renderPlayerChannelBlock(currentPlayerVideo);

  if (playerLikeBtn && playerLikeCount) {
    const liked = likedVideoIds.has(videoIdKey);
    playerLikeBtn.classList.toggle("liked", liked);
    playerLikeBtn.setAttribute("aria-pressed", liked ? "true" : "false");
    playerLikeCount.textContent = String(getLikeCount(videoIdKey));
  }

  if (playerSubBtn) {
    const hasChannel = channelIdKey !== "";
    playerSubBtn.classList.toggle("hidden", !hasChannel);
    if (hasChannel) {
      const subscribed = subscribedChannelIds.has(channelIdKey);
      playerSubBtn.classList.toggle("subscribed", subscribed);
      playerSubBtn.textContent = subscribed ? "登録済み" : "チャンネル登録";
    }
  }

  updatePlayerPlaylistUI();
}

async function toggleVideoLike(videoId, btn) {
  const videoIdKey = String(videoId ?? "");
  if (!videoIdKey) return;
  const on = !likedVideoIds.has(videoIdKey);

  if (btn) btn.disabled = true;
  try {
    await api("setLike", { videoId: videoIdKey, on });
    await loadEngagement();
    renderAllEngagementUI();
  } catch (error) {
    console.error("高評価の更新に失敗しました:", error);
    showToast(`高評価を更新できませんでした: ${error.message || error}`, true);
  } finally {
    if (btn && btn.isConnected) btn.disabled = false;
  }
}

function toggleLike() {
  if (!currentPlayerVideo) return;
  return toggleVideoLike(currentPlayerVideo.id, playerLikeBtn);
}

async function toggleSubscribe(channelId, btn) {
  const channelIdKey = String(channelId ?? "");
  if (!channelIdKey) return;
  const on = !subscribedChannelIds.has(channelIdKey);

  if (btn) btn.disabled = true;
  try {
    await api("setSub", { channelId: channelIdKey, on });
    showToast(on ? "チャンネル登録しました。" : "チャンネル登録を解除しました。");
    await loadEngagement();
    renderAllEngagementUI();
  } catch (error) {
    console.error("チャンネル登録の更新に失敗しました:", error);
    showToast(`チャンネル登録を更新できませんでした: ${error.message || error}`, true);
  } finally {
    if (btn && btn.isConnected) btn.disabled = false;
  }
}

playerLikeBtn?.addEventListener("click", toggleLike);
playerSubBtn?.addEventListener("click", () => {
  if (currentPlayerVideo) toggleSubscribe(currentPlayerVideo.channel_id, playerSubBtn);
});
playerCopyBtn?.addEventListener("click", () => {
  if (currentPlayerVideo) copyText(getVideoUrl(currentPlayerVideo.id));
});
playerChannel?.addEventListener("click", () => {
  const id = currentPlayerVideo?.channel_id;
  if (id !== null && id !== undefined && id !== "") navigate(`/channel/${id}`);
});
playerPlPrev?.addEventListener("click", () => goPlaylistStep(-1));
playerPlNext?.addEventListener("click", () => goPlaylistStep(1));
playerPlAddBtn?.addEventListener("click", () => {
  if (currentPlayerVideo && playerPlSelect?.value) {
    addVideoToPlaylist(playerPlSelect.value, currentPlayerVideo.id, playerPlAddBtn);
  }
});
playerVideo?.addEventListener("ended", () => {
  if (currentPlaylistCtx && currentPlayerVideo) goPlaylistStep(1);
});

function goPlaylistStep(delta) {
  if (!currentPlaylistCtx || !currentPlayerVideo) return;
  const { playlist, ids } = currentPlaylistCtx;
  const idx = ids.indexOf(String(currentPlayerVideo.id));
  const next = ids[idx + delta];
  if (next === undefined) return;
  location.hash = `/watch/${next}?list=${playlist.id}`;
}

/* ===================== ライブラリ / 登録チャンネル ===================== */
function renderLibraryPage() {
  if (!libLikedGrid || !libEmpty) return;
  libLikedGrid.innerHTML = "";
  const likedVideos = allPublicVideos.filter((v) => likedVideoIds.has(String(v.id)));
  libEmpty.classList.toggle("hidden", likedVideos.length > 0);
  likedVideos.forEach((video) => {
    libLikedGrid.appendChild(createVideoCard(video));
  });
}

function renderSubscriptionsPage() {
  if (!subEmpty || !subChannelsList || !subVideosHeading || !subVideosEmpty || !subVideosGrid) return;
  subChannelsList.innerHTML = "";
  subVideosGrid.innerHTML = "";

  const subChannels = allChannels.filter((ch) => subscribedChannelIds.has(String(ch.id)));
  subEmpty.classList.toggle("hidden", subChannels.length > 0);

  subChannels.forEach((ch) => {
    const card = document.createElement("div");
    card.className = "sub-ch-card";

    const info = document.createElement("div");
    info.className = "sub-ch-info link-ch";
    info.addEventListener("click", () => navigate(`/channel/${ch.id}`));
    info.appendChild(createChannelAvatar(ch.icon_url, ch.name, 42));

    const texts = document.createElement("div");
    texts.className = "studio-row-texts";

    const nameRow = document.createElement("div");
    nameRow.className = "sub-ch-name link-text";
    nameRow.textContent = ch.name;

    if (isChannelBanned(ch)) {
      const badge = document.createElement("span");
      badge.className = "status-badge banned";
      badge.textContent = "BAN中";
      nameRow.appendChild(badge);
    }
    texts.appendChild(nameRow);

    const countEl = document.createElement("div");
    countEl.className = "sub-ch-count";
    countEl.textContent = `登録者 ${getSubCount(ch.id)}人`;
    texts.appendChild(countEl);

    info.appendChild(texts);
    card.appendChild(info);

    const unsubBtn = document.createElement("button");
    unsubBtn.type = "button";
    unsubBtn.className = "sub-btn subscribed";
    unsubBtn.textContent = "登録済み";
    unsubBtn.addEventListener("click", () => toggleSubscribe(ch.id, unsubBtn));
    card.appendChild(unsubBtn);

    subChannelsList.appendChild(card);
  });

  if (subChannels.length === 0) {
    subVideosHeading.classList.add("hidden");
    subVideosEmpty.classList.add("hidden");
    return;
  }

  subVideosHeading.classList.remove("hidden");
  const subVideos = allPublicVideos.filter((v) => subscribedChannelIds.has(String(v.channel_id)));
  subVideosEmpty.classList.toggle("hidden", subVideos.length > 0);
  subVideos.forEach((video) => {
    subVideosGrid.appendChild(createVideoCard(video));
  });
}

/* ===================== チャンネルのホームページ ===================== */
function renderChannelPage() {
  if (!chPage) return;
  const user = getCurrentUser();
  const ch = findChannel(currentChannelId);

  if (!ch) {
    chContent?.classList.add("hidden");
    if (chNotice) {
      chNotice.textContent = "チャンネルが見つかりません。";
      chNotice.classList.remove("hidden");
    }
    return;
  }

  chContent?.classList.remove("hidden");
  const banned = isChannelBanned(ch);
  const canEdit = canEditChannel(ch.id);

  if (chNotice) {
    if (banned) {
      chNotice.textContent = `このチャンネルは ${formatBanUntil(ch.banned_until)} までBANされています。`;
      chNotice.classList.remove("hidden");
    } else {
      chNotice.classList.add("hidden");
    }
  }

  /* バナー */
  chBanner.innerHTML = "";
  const bannerUrl = (ch.banner_url || "").trim();
  if (bannerUrl) {
    const img = document.createElement("img");
    img.className = "ch-banner-img";
    img.src = bannerUrl;
    img.alt = "";
    img.addEventListener("error", () => {
      img.remove();
      chBanner.classList.add("empty");
    });
    chBanner.appendChild(img);
    chBanner.classList.remove("empty");
  } else {
    chBanner.classList.add("empty");
  }

  /* アイコン・名前・情報 */
  chAvatarWrap.innerHTML = "";
  chAvatarWrap.appendChild(createChannelAvatar(ch.icon_url, ch.name, 88));

  chNameEl.textContent = ch.name;
  if (banned) {
    const badge = document.createElement("span");
    badge.className = "status-badge banned";
    badge.textContent = "BAN中";
    chNameEl.appendChild(badge);
  }

  const channelVideos = banned ? [] : allPublicVideos.filter((v) => String(v.channel_id) === String(ch.id));
  const normalVideos = channelVideos.filter((v) => !v.is_short);
  const shortVideos = channelVideos.filter((v) => v.is_short);
  chMetaEl.textContent = `登録者 ${getSubCount(ch.id)}人 ・ 動画 ${channelVideos.length}本`;

  const desc = (ch.description || "").trim();
  chDescEl.textContent = desc || (canEdit ? "（説明はまだありません。「ホームを編集」から追加できます）" : "");
  chDescEl.classList.toggle("hidden", !desc && !canEdit);

  /* ボタン */
  const showSub = !isOwnChannel(ch.id) && !banned;
  chSubBtn.classList.toggle("hidden", !showSub);
  if (showSub) {
    const subscribed = subscribedChannelIds.has(String(ch.id));
    chSubBtn.classList.toggle("subscribed", subscribed);
    chSubBtn.textContent = subscribed ? "登録済み" : "チャンネル登録";
  }
  chEditBtn.classList.toggle("hidden", !canEdit);

  /* タブ */
  chTabBtns.forEach((b) => b.classList.toggle("active", b.dataset.tab === currentChTab));
  chPanelVideos.classList.toggle("hidden", currentChTab !== "videos");
  chPanelShorts.classList.toggle("hidden", currentChTab !== "shorts");
  chPanelPlaylists.classList.toggle("hidden", currentChTab !== "playlists");

  /* 動画 */
  chVideosGrid.innerHTML = "";
  normalVideos.forEach((v) => chVideosGrid.appendChild(createVideoCard(v)));
  chVideosEmpty.classList.toggle("hidden", normalVideos.length > 0);

  /* ショート */
  chShortsGrid.innerHTML = "";
  shortVideos.forEach((v) => chShortsGrid.appendChild(createVideoCard(v)));
  chShortsEmpty.classList.toggle("hidden", shortVideos.length > 0);

  /* 再生リスト */
  const pls = banned ? [] : allPlaylists.filter((p) => String(p.channel_id) === String(ch.id));
  chPlToolbar.classList.toggle("hidden", !canEdit || banned);
  chPlGrid.innerHTML = "";
  pls.forEach((pl) => chPlGrid.appendChild(createPlaylistCard(pl)));
  chPlEmpty.classList.toggle("hidden", pls.length > 0);
}

chTabBtns.forEach((b) => {
  b.addEventListener("click", () => {
    if (!currentChannelId) return;
    const t = b.dataset.tab;
    navigate(`/channel/${currentChannelId}${t === "videos" ? "" : `/${t}`}`);
  });
});
chSubBtn?.addEventListener("click", () => {
  if (currentChannelId) toggleSubscribe(currentChannelId, chSubBtn);
});
chCopyBtn?.addEventListener("click", () => {
  if (currentChannelId) copyText(getChannelUrl(currentChannelId));
});
chEditBtn?.addEventListener("click", () => {
  const ch = findChannel(currentChannelId);
  if (ch) openChannelEdit(ch);
});
chPlCreate?.addEventListener("click", () => {
  if (currentChannelId) openPlModal("create", { channelId: currentChannelId });
});

/* ===================== チャンネル編集 ===================== */
function showChEditError(message) {
  if (!chEditError) return;
  chEditError.textContent = message;
  chEditError.classList.remove("hidden");
  chEditError.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function clearChEditError() {
  if (!chEditError) return;
  chEditError.textContent = "";
  chEditError.classList.add("hidden");
}

function refreshEditPreview(kind) {
  const st = editState[kind];
  const ui = editUI[kind];
  const src = st.obj || st.url;
  if (src) {
    ui.img.src = src;
    ui.img.classList.remove("hidden");
    ui.empty.classList.add("hidden");
  } else {
    ui.img.removeAttribute("src");
    ui.img.classList.add("hidden");
    ui.empty.classList.remove("hidden");
  }
  ui.clear.classList.toggle("hidden", !src);
}

function revokeEditObject(kind) {
  const st = editState[kind];
  if (st.obj) URL.revokeObjectURL(st.obj);
  st.obj = null;
  st.file = null;
}

function setEditFile(kind, file) {
  if (!isImageFile(file)) {
    showChEditError("画像ファイル（PNG / JPG / WebP など）を選んでください。");
    editUI[kind].input.value = "";
    return;
  }
  clearChEditError();
  revokeEditObject(kind);
  editState[kind].file = file;
  editState[kind].obj = URL.createObjectURL(file);
  refreshEditPreview(kind);
}

function clearEditImage(kind) {
  revokeEditObject(kind);
  editState[kind].url = "";
  editUI[kind].input.value = "";
  refreshEditPreview(kind);
}

["banner", "icon"].forEach((kind) => {
  editUI[kind].input?.addEventListener("change", () => {
    const file = editUI[kind].input.files?.[0];
    if (file) setEditFile(kind, file);
  });
  editUI[kind].clear?.addEventListener("click", () => clearEditImage(kind));
});

function openChannelEdit(ch) {
  if (!chEditModal || !canEditChannel(ch.id)) return;
  editState.id = ch.id;
  ["banner", "icon"].forEach((kind) => {
    revokeEditObject(kind);
    editUI[kind].input.value = "";
  });
  editState.banner.url = (ch.banner_url || "").trim();
  editState.icon.url = (ch.icon_url || "").trim();
  refreshEditPreview("banner");
  refreshEditPreview("icon");

  chEditName.value = ch.name || "";
  chEditDesc.value = ch.description || "";
  chEditPass.value = "";
  chEditProgress?.classList.add("hidden");
  clearChEditError();
  chEditModal.classList.add("open");
}

function closeChannelEdit() {
  if (!chEditModal) return;
  chEditModal.classList.remove("open");
  ["banner", "icon"].forEach(revokeEditObject);
  clearChEditError();
}

chEditClose?.addEventListener("click", closeChannelEdit);
chEditModal?.addEventListener("click", (e) => {
  if (e.target === chEditModal) closeChannelEdit();
});

formChEdit?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const user = getCurrentUser();
  const channelId = editState.id;
  if (!user || channelId === null || !canEditChannel(channelId)) return;

  const name = (chEditName.value || "").trim();
  const description = (chEditDesc.value || "").trim();
  const newPassword = chEditPass.value || "";
  if (!name) {
    showChEditError("チャンネル名を入力してください。");
    return;
  }

  clearChEditError();
  btnSubmitChEdit.disabled = true;

  const setProgress = (text) => {
    chEditProgress.textContent = text;
    chEditProgress.classList.remove("hidden");
  };

  try {
    let iconUrl = editState.icon.url;
    let bannerUrl = editState.banner.url;

    if (editState.icon.file) {
      setProgress("アイコン画像をアップロード中... 0%");
      iconUrl = await uploadToCloudinary(editState.icon.file, "image", (p) => {
        setProgress(`アイコン画像をアップロード中... ${p}%`);
      });
    }
    if (editState.banner.file) {
      setProgress("バナー画像をアップロード中... 0%");
      bannerUrl = await uploadToCloudinary(editState.banner.file, "image", (p) => {
        setProgress(`バナー画像をアップロード中... ${p}%`);
      });
    }

    setProgress("保存中...");
    await api("updateChannel", {
      id: String(channelId),
      name,
      description,
      iconUrl,
      bannerUrl,
      newPassword
    });

    closeChannelEdit();
    showToast("チャンネルのホームを更新しました。");

    if (isOwnChannel(channelId)) {
      setCurrentUser({ ...user, name, icon_url: iconUrl });
    } else {
      await loadVideos();
    }
  } catch (error) {
    console.error("チャンネル編集に失敗しました:", error);
    showChEditError(error.message || "保存に失敗しました。");
  } finally {
    btnSubmitChEdit.disabled = false;
    chEditProgress?.classList.add("hidden");
  }
});

/* ===================== 再生リスト ===================== */
function renderPlaylistPage() {
  if (!plPage) return;
  const pl = findPlaylist(currentPlaylistId);

  if (!pl) {
    plpBody.classList.add("hidden");
    plpNotice.textContent = "再生リストが見つかりません。";
    plpNotice.classList.remove("hidden");
    return;
  }

  const ch = findChannel(pl.channel_id);
  if (ch && isChannelBanned(ch)) {
    plpBody.classList.add("hidden");
    plpNotice.textContent = "このチャンネルは現在BANされているため、再生リストを表示できません。";
    plpNotice.classList.remove("hidden");
    return;
  }

  plpNotice.classList.add("hidden");
  plpBody.classList.remove("hidden");

  const canEdit = canEditChannel(pl.channel_id);
  const vids = getPlaylistVideos(pl);

  plpTitle.textContent = pl.title;

  plpMeta.innerHTML = "";
  const chLink = document.createElement("span");
  chLink.className = "link-text";
  chLink.textContent = ch?.name || `チャンネルID: ${pl.channel_id}`;
  makeChannelLink(chLink, pl.channel_id);
  plpMeta.appendChild(chLink);
  plpMeta.appendChild(document.createTextNode(` ・ 動画 ${vids.length}本`));

  const desc = (pl.description || "").trim();
  plpDesc.textContent = desc;
  plpDesc.classList.toggle("hidden", !desc);

  plpPlayBtn.disabled = vids.length === 0;
  plpEditBtn.classList.toggle("hidden", !canEdit);
  plpDelBtn.classList.toggle("hidden", !canEdit);
  plpAddBar.classList.toggle("hidden", !canEdit);

  if (canEdit) {
    const inList = new Set(vids.map((v) => String(v.id)));
    const candidates = allPublicVideos.filter(
      (v) => String(v.channel_id) === String(pl.channel_id) && !inList.has(String(v.id))
    );
    const prev = plpAddSelect.value;
    plpAddSelect.innerHTML = "";
    if (candidates.length === 0) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "追加できる動画がありません";
      plpAddSelect.appendChild(opt);
      plpAddSelect.disabled = true;
      plpAddBtn.disabled = true;
    } else {
      candidates.forEach((v) => {
        const opt = document.createElement("option");
        opt.value = String(v.id);
        opt.textContent = `${v.is_short ? "[ショート] " : ""}${v.title}`;
        plpAddSelect.appendChild(opt);
      });
      if (prev && candidates.some((v) => String(v.id) === prev)) plpAddSelect.value = prev;
      plpAddSelect.disabled = false;
      plpAddBtn.disabled = false;
    }
  }

  plpGrid.innerHTML = "";
  vids.forEach((v) => {
    plpGrid.appendChild(createVideoCard(v, {
      listId: pl.id,
      onRemove: canEdit ? (btn) => removeVideoFromPlaylist(pl.id, v.id, btn) : undefined
    }));
  });
  plpEmpty.classList.toggle("hidden", vids.length > 0);
}

plpPlayBtn?.addEventListener("click", () => {
  const pl = findPlaylist(currentPlaylistId);
  if (!pl) return;
  const vids = getPlaylistVideos(pl);
  if (vids.length === 0) return;
  location.hash = `/watch/${vids[0].id}?list=${pl.id}`;
});
plpCopyBtn?.addEventListener("click", () => {
  if (currentPlaylistId) copyText(getPlaylistUrl(currentPlaylistId));
});
plpEditBtn?.addEventListener("click", () => {
  const pl = findPlaylist(currentPlaylistId);
  if (pl) openPlModal("edit", { playlist: pl });
});
plpDelBtn?.addEventListener("click", () => {
  const pl = findPlaylist(currentPlaylistId);
  if (pl) deletePlaylist(pl, plpDelBtn);
});
plpAddBtn?.addEventListener("click", () => {
  const pl = findPlaylist(currentPlaylistId);
  if (pl && plpAddSelect.value) addVideoToPlaylist(pl.id, plpAddSelect.value, plpAddBtn);
});

function showPlError(message) {
  if (!plError) return;
  plError.textContent = message;
  plError.classList.remove("hidden");
}

function clearPlError() {
  if (!plError) return;
  plError.textContent = "";
  plError.classList.add("hidden");
}

function openPlModal(mode, data) {
  if (!plModal) return;
  plModalMode = mode;
  clearPlError();

  if (mode === "edit") {
    const pl = data.playlist;
    if (!canEditChannel(pl.channel_id)) return;
    plModalEditId = pl.id;
    plModalChannelId = pl.channel_id;
    plModalHeading.textContent = "再生リストを編集";
    plTitleInput.value = pl.title || "";
    plDescInput.value = pl.description || "";
  } else {
    if (!canEditChannel(data.channelId)) return;
    plModalEditId = null;
    plModalChannelId = data.channelId;
    plModalHeading.textContent = "再生リストを作成";
    plTitleInput.value = "";
    plDescInput.value = "";
  }
  plModal.classList.add("open");
  plTitleInput.focus();
}

function closePlModal() {
  if (!plModal) return;
  plModal.classList.remove("open");
  clearPlError();
}

plModalClose?.addEventListener("click", closePlModal);
plModal?.addEventListener("click", (e) => {
  if (e.target === plModal) closePlModal();
});

formPl?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (plModalChannelId === null || !canEditChannel(plModalChannelId)) return;

  const title = (plTitleInput.value || "").trim();
  const description = (plDescInput.value || "").trim();
  if (!title) {
    showPlError("タイトルを入力してください。");
    return;
  }

  clearPlError();
  btnSubmitPl.disabled = true;
  try {
    if (plModalMode === "edit" && plModalEditId !== null) {
      await api("updatePlaylist", { id: String(plModalEditId), title, description });
      showToast("再生リストを更新しました。");
    } else {
      await api("createPlaylist", { channelId: String(plModalChannelId), title, description });
      showToast("再生リストを作成しました。");
    }
    closePlModal();
    await loadPlaylists();
    renderAllEngagementUI();
  } catch (error) {
    console.error("再生リストの保存に失敗しました:", error);
    showPlError(`保存に失敗しました: ${error.message || error}`);
  } finally {
    btnSubmitPl.disabled = false;
  }
});

async function deletePlaylist(pl, btn) {
  if (!canEditChannel(pl.channel_id)) return;
  if (!confirmTwoClick(btn)) return;

  try {
    await api("deletePlaylist", { id: String(pl.id) });
    showToast("再生リストを削除しました。");
    await loadPlaylists();
    navigate(`/channel/${pl.channel_id}/playlists`);
  } catch (error) {
    console.error("再生リストの削除に失敗しました:", error);
    showToast(`削除に失敗しました: ${error.message || error}`, true);
    resetConfirmButton(btn);
  }
}

async function addVideoToPlaylist(playlistId, videoId, btn) {
  const pl = findPlaylist(playlistId);
  if (!pl || !canEditChannel(pl.channel_id)) return;

  if ((playlistItems.get(String(pl.id)) || []).includes(String(videoId))) {
    showToast("すでにこの再生リストに入っています。");
    return;
  }

  if (btn) btn.disabled = true;
  try {
    await api("addToPlaylist", { playlistId: String(pl.id), videoId: String(videoId) });
    showToast(`「${pl.title}」に追加しました。`);
    await loadPlaylists();
    renderAllEngagementUI();
  } catch (error) {
    console.error("再生リストへの追加に失敗しました:", error);
    showToast(`追加に失敗しました: ${error.message || error}`, true);
  } finally {
    if (btn && btn.isConnected) btn.disabled = false;
  }
}

async function removeVideoFromPlaylist(playlistId, videoId, btn) {
  const pl = findPlaylist(playlistId);
  if (!pl || !canEditChannel(pl.channel_id)) return;

  if (btn) btn.disabled = true;
  try {
    await api("removeFromPlaylist", { playlistId: String(pl.id), videoId: String(videoId) });
    showToast("再生リストから外しました。");
    await loadPlaylists();
    renderAllEngagementUI();
  } catch (error) {
    console.error("再生リストからの削除に失敗しました:", error);
    showToast(`削除に失敗しました: ${error.message || error}`, true);
    if (btn && btn.isConnected) btn.disabled = false;
  }
}

/* ===================== スタジオ ===================== */
function switchStudioTab(tab) {
  const user = getCurrentUser();
  if (tab === "channels" && user?.role !== "admin") tab = "post";
  currentStudioTab = tab;
  clearStudioMessage();

  studioTabPost?.classList.toggle("active", tab === "post");
  studioTabVideos?.classList.toggle("active", tab === "videos");
  studioTabChannels?.classList.toggle("active", tab === "channels");
  studioPanelPost?.classList.toggle("hidden", tab !== "post");
  studioPanelVideos?.classList.toggle("hidden", tab !== "videos");
  studioPanelChannels?.classList.toggle("hidden", tab !== "channels");
}

function updateAccountUI() {
  const user = getCurrentUser();
  if (!btnLogin || !accountBox || !accountAvatar || !accountName || !accountRole) return;

  accountAvatar.innerHTML = "";
  if (!user) {
    btnLogin.classList.remove("hidden");
    accountBox.classList.add("hidden");
    btnStudio?.classList.add("hidden");
    btnMyCh?.classList.add("hidden");
    if (currentPage === "studio") navigate("/");
    return;
  }

  const isAdmin = user.role === "admin";
  btnLogin.classList.add("hidden");
  accountBox.classList.remove("hidden");
  accountName.textContent = user.name;

  btnMyCh?.classList.toggle("hidden", isAdmin);

  if (btnStudio) {
    btnStudio.classList.remove("hidden");
    btnStudio.textContent = isAdmin ? "管理ダッシュボード" : "動画投稿・管理";
  }
  if (studioHeading) studioHeading.textContent = isAdmin ? "管理ダッシュボード" : "動画投稿・管理";
  if (studioTabVideos) studioTabVideos.textContent = isAdmin ? "全動画管理" : "自分の動画";
  studioTabChannels?.classList.toggle("hidden", !isAdmin);
  postChannelWrap?.classList.toggle("hidden", !isAdmin);
  filterVideoChannel?.classList.toggle("hidden", !isAdmin);

  if (isAdmin) {
    const badge = document.createElement("div");
    badge.className = "ch-avatar-fallback admin-badge";
    badge.style.width = "32px";
    badge.style.height = "32px";
    badge.style.fontSize = "14px";
    badge.textContent = "管";
    accountAvatar.appendChild(badge);
    accountRole.textContent = "管理者";
  } else {
    accountAvatar.appendChild(createChannelAvatar(user.icon_url, user.name, 32));
    accountRole.textContent = "チャンネル";
    if (currentStudioTab === "channels") switchStudioTab("post");
  }
}


async function syncSession() {
  try {
    const { user } = await api("me");
    writeUserCache(user || null);
    updateAccountUI();
  } catch (error) {
    console.error("セッション確認に失敗しました:", error);
  }
}

function showLoginError(message) {
  if (!loginError) return;
  loginError.textContent = message;
  loginError.classList.remove("hidden");
}

function clearLoginError() {
  if (!loginError) return;
  loginError.textContent = "";
  loginError.classList.add("hidden");
}

function switchLoginTab(mode) {
  clearLoginError();
  const isAdmin = mode === "admin";
  tabChannel?.classList.toggle("active", !isAdmin);
  tabAdmin?.classList.toggle("active", isAdmin);
  formChannelLogin?.classList.toggle("hidden", isAdmin);
  formAdminLogin?.classList.toggle("hidden", !isAdmin);
}

function updateChannelPasswordUI() {
  if (!loginChannelSelect || !loginChannelPassWrap || !loginChannelPass || !loginChannelNote) return;
  const selected = loginChannelSelect.options[loginChannelSelect.selectedIndex];
  const hasPassword = selected?.dataset.hasPassword === "true";

  loginChannelPassWrap.classList.toggle("hidden", !hasPassword);
  loginChannelNote.classList.toggle("hidden", hasPassword || !selected || selected.disabled);
  if (!hasPassword) loginChannelPass.value = "";
}

async function loadChannelsForLogin() {
  if (!loginChannelSelect || !btnSubmitChannel) return;
  loginChannelSelect.innerHTML = "";
  btnSubmitChannel.disabled = true;
  clearLoginError();

  try {
    const { channels } = await api("loginChannelList");

    if (channels.length === 0) {
      const emptyOpt = document.createElement("option");
      emptyOpt.textContent = "チャンネルがまだありません";
      emptyOpt.disabled = true;
      emptyOpt.selected = true;
      loginChannelSelect.appendChild(emptyOpt);
      updateChannelPasswordUI();
      return;
    }

    channels.forEach((ch) => {
      const opt = document.createElement("option");
      opt.value = String(ch.id);
      opt.textContent = isChannelBanned(ch) ? `${ch.name}（BAN中）` : ch.name;
      opt.dataset.hasPassword = ch.has_password ? "true" : "false";
      loginChannelSelect.appendChild(opt);
    });

    btnSubmitChannel.disabled = false;
    updateChannelPasswordUI();
  } catch (error) {
    console.error("チャンネル一覧の取得に失敗しました:", error);
    showLoginError("チャンネル一覧を読み込めませんでした。");
  }
}

function openLoginModal() {
  if (!loginModal) return;
  if (loginChannelPass) loginChannelPass.value = "";
  if (loginAdminPass) loginAdminPass.value = "";
  switchLoginTab("channel");
  loginModal.classList.add("open");
  loadChannelsForLogin();
}

function closeLoginModal() {
  if (!loginModal) return;
  loginModal.classList.remove("open");
  clearLoginError();
}

btnLogin?.addEventListener("click", openLoginModal);
btnLogout?.addEventListener("click", async () => {
  try {
    await api("logout");
  } catch { /* ignore */ }
  setCurrentUser(null);
});
loginClose?.addEventListener("click", closeLoginModal);
loginModal?.addEventListener("click", (e) => {
  if (e.target === loginModal) closeLoginModal();
});
tabChannel?.addEventListener("click", () => switchLoginTab("channel"));
tabAdmin?.addEventListener("click", () => switchLoginTab("admin"));
loginChannelSelect?.addEventListener("change", () => {
  clearLoginError();
  updateChannelPasswordUI();
});

formChannelLogin?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!loginChannelSelect || !btnSubmitChannel) return;

  const rawId = loginChannelSelect.value;
  if (!rawId) return;

  const inputPassword = loginChannelPass?.value || "";
  clearLoginError();
  btnSubmitChannel.disabled = true;

  try {
    const { user } = await api("loginChannel", { id: String(rawId), password: inputPassword });
    setCurrentUser(user);
    closeLoginModal();
  } catch (error) {
    console.error("チャンネルログインに失敗しました:", error);
    if (error.data?.banned_until) {
      showLoginError(banMessage(error.data));
    } else {
      showLoginError(error.message || "ログイン処理でエラーが発生しました。");
    }
  } finally {
    btnSubmitChannel.disabled = false;
  }
});

formAdminLogin?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!loginAdminPass || !btnSubmitAdmin) return;

  const inputPassword = loginAdminPass.value;
  if (!inputPassword) {
    showLoginError("管理者パスワードを入力してください。");
    return;
  }

  clearLoginError();
  btnSubmitAdmin.disabled = true;

  try {
    const { user } = await api("loginAdmin", { password: inputPassword });
    setCurrentUser(user);
    closeLoginModal();
  } catch (error) {
    console.error("管理者ログインに失敗しました:", error);
    showLoginError(error.message || "ログイン処理でエラーが発生しました。");
  } finally {
    btnSubmitAdmin.disabled = false;
  }
});

function populateAdminChannelSelects() {
  if (postChannelSelect) {
    const prev = postChannelSelect.value;
    postChannelSelect.innerHTML = "";
    if (cachedStudioChannels.length === 0) {
      const opt = document.createElement("option");
      opt.textContent = "先にチャンネルを追加してください";
      opt.value = "";
      opt.disabled = true;
      opt.selected = true;
      postChannelSelect.appendChild(opt);
    } else {
      cachedStudioChannels.forEach((ch) => {
        const opt = document.createElement("option");
        opt.value = String(ch.id);
        opt.textContent = isChannelBanned(ch) ? `${ch.name}（BAN中）` : ch.name;
        postChannelSelect.appendChild(opt);
      });
      if (prev && Array.from(postChannelSelect.options).some((o) => o.value === prev)) {
        postChannelSelect.value = prev;
      }
    }
  }

  if (filterVideoChannel) {
    const prev = filterVideoChannel.value;
    filterVideoChannel.innerHTML = "";
    const allOpt = document.createElement("option");
    allOpt.value = "";
    allOpt.textContent = "すべてのチャンネル";
    filterVideoChannel.appendChild(allOpt);
    cachedStudioChannels.forEach((ch) => {
      const opt = document.createElement("option");
      opt.value = String(ch.id);
      opt.textContent = isChannelBanned(ch) ? `${ch.name}（BAN中）` : ch.name;
      filterVideoChannel.appendChild(opt);
    });
    if (prev && Array.from(filterVideoChannel.options).some((o) => o.value === prev)) {
      filterVideoChannel.value = prev;
    }
  }
}

async function loadStudioChannels() {
  const user = getCurrentUser();
  if (!user || user.role !== "admin") return;

  try {
    const { channels } = await api("studioChannels");
    cachedStudioChannels = channels;
    populateAdminChannelSelects();
    renderStudioChannels();
  } catch (error) {
    console.error("チャンネル管理一覧の取得に失敗しました:", error);
    showStudioMessage("チャンネル一覧の読み込みに失敗しました。", true);
  }
}

function renderStudioChannels() {
  if (!studioChannelsList) return;
  studioChannelsList.innerHTML = "";

  if (cachedStudioChannels.length === 0) {
    const empty = document.createElement("p");
    empty.className = "studio-empty";
    empty.textContent = "チャンネルがまだありません。";
    studioChannelsList.appendChild(empty);
    return;
  }

  cachedStudioChannels.forEach((ch) => {
    const row = document.createElement("div");
    row.className = "studio-row";

    const banned = isChannelBanned(ch);
    const info = document.createElement("div");
    info.className = "studio-row-main";
    info.appendChild(createChannelAvatar(ch.icon_url, ch.name, 40));

    const texts = document.createElement("div");
    texts.className = "studio-row-texts";

    const nameRow = document.createElement("div");
    nameRow.className = "studio-row-title";
    nameRow.textContent = ch.name;

    const badge = document.createElement("span");
    badge.className = banned ? "status-badge banned" : "status-badge ok";
    badge.textContent = banned ? `BAN中（${formatBanUntil(ch.banned_until)}まで）` : "通常";
    nameRow.appendChild(badge);
    texts.appendChild(nameRow);

    const meta = document.createElement("div");
    meta.className = "studio-row-meta";
    meta.textContent = `ID: ${ch.id} / 動画 ${ch.video_count}件 / 登録者 ${getSubCount(ch.id)}人 / ${ch.has_password ? "パスワードあり" : "パスワードなし"}`;
    texts.appendChild(meta);

    if (banned && ch.ban_reason) {
      const reason = document.createElement("div");
      reason.className = "studio-row-meta ban-reason-text";
      reason.textContent = `理由: ${ch.ban_reason}`;
      texts.appendChild(reason);
    }

    info.appendChild(texts);
    row.appendChild(info);

    const actions = document.createElement("div");
    actions.className = "studio-row-actions";

    const pageBtn = document.createElement("button");
    pageBtn.type = "button";
    pageBtn.className = "studio-btn";
    pageBtn.textContent = "ページ";
    pageBtn.addEventListener("click", () => navigate(`/channel/${ch.id}`));
    actions.appendChild(pageBtn);

    if (banned) {
      const unbanBtn = document.createElement("button");
      unbanBtn.type = "button";
      unbanBtn.className = "studio-btn";
      unbanBtn.textContent = "BAN解除";
      unbanBtn.addEventListener("click", () => unbanChannel(ch));
      actions.appendChild(unbanBtn);
    }

    const banBtn = document.createElement("button");
    banBtn.type = "button";
    banBtn.className = "studio-btn warn";
    banBtn.textContent = banned ? "期間変更" : "BAN";
    banBtn.addEventListener("click", () => openBanModal(ch));
    actions.appendChild(banBtn);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "studio-btn danger";
    delBtn.textContent = "削除";
    delBtn.addEventListener("click", () => deleteChannel(ch, delBtn));
    actions.appendChild(delBtn);

    row.appendChild(actions);
    studioChannelsList.appendChild(row);
  });
}

async function loadStudioVideos() {
  const user = getCurrentUser();
  if (!user) return;

  try {
    const { videos } = await api("studioVideos");
    cachedStudioVideos = videos;
    renderStudioVideos();
  } catch (error) {
    console.error("管理用動画一覧の取得に失敗しました:", error);
    showStudioMessage("動画一覧の読み込みに失敗しました。", true);
  }
}

function renderStudioVideos() {
  if (!studioVideosList) return;
  const user = getCurrentUser();
  const isAdmin = user?.role === "admin";
  const keyword = (filterVideoKeyword?.value || "").trim().toLowerCase();
  const chFilter = isAdmin ? (filterVideoChannel?.value || "") : "";

  const filtered = cachedStudioVideos.filter((video) => {
    if (chFilter && String(video.channel_id) !== chFilter) return false;
    if (!keyword) return true;
    const titleText = (video.title || "").toLowerCase();
    const chText = (video.channel_name || "").toLowerCase();
    return titleText.includes(keyword) || chText.includes(keyword);
  });

  studioVideosList.innerHTML = "";
  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "studio-empty";
    empty.textContent = "該当する動画がありません。";
    studioVideosList.appendChild(empty);
    return;
  }

  filtered.forEach((video) => {
    const row = document.createElement("div");
    row.className = "studio-row";

    const info = document.createElement("div");
    info.className = "studio-row-main";

    const thumb = createThumbElement(video);
    thumb.className = "studio-thumb";
    info.appendChild(thumb);

    const texts = document.createElement("div");
    texts.className = "studio-row-texts";

    const titleRow = document.createElement("div");
    titleRow.className = "studio-row-title";
    titleRow.textContent = video.title || "(無題)";

    const typeBadge = document.createElement("span");
    typeBadge.className = "status-badge ok";
    typeBadge.textContent = video.is_short ? "ショート" : "通常";
    titleRow.appendChild(typeBadge);

    if (isChannelBanned({ banned_until: video.channel_banned_until })) {
      const banBadge = document.createElement("span");
      banBadge.className = "status-badge banned";
      banBadge.textContent = "BAN中チャンネル";
      titleRow.appendChild(banBadge);
    }
    texts.appendChild(titleRow);

    const meta = document.createElement("div");
    meta.className = "studio-row-meta";
    meta.textContent = `ID: ${video.id} / ${video.channel_name || `チャンネルID: ${video.channel_id}`} / 高評価 ${getLikeCount(video.id)}件`;
    texts.appendChild(meta);

    info.appendChild(texts);
    row.appendChild(info);

    const actions = document.createElement("div");
    actions.className = "studio-row-actions";

    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "studio-btn";
    playBtn.textContent = "再生";
    playBtn.addEventListener("click", () => openPlayer(video));
    actions.appendChild(playBtn);

    const urlBtn = document.createElement("button");
    urlBtn.type = "button";
    urlBtn.className = "studio-btn";
    urlBtn.textContent = "URL";
    urlBtn.addEventListener("click", () => copyText(getVideoUrl(video.id)));
    actions.appendChild(urlBtn);

    const tagBtn = document.createElement("button");
    tagBtn.type = "button";
    tagBtn.className = "studio-btn";
    tagBtn.textContent = "タグ編集";
    tagBtn.addEventListener("click", () => editVideoTags(video));
    actions.appendChild(tagBtn);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "studio-btn danger";
    delBtn.textContent = "削除";
    delBtn.addEventListener("click", () => deleteVideo(video, delBtn));
    actions.appendChild(delBtn);

    row.appendChild(actions);
    studioVideosList.appendChild(row);
  });
}

async function editVideoTags(video) {
  const input = window.prompt(
    "検索タグを # から始めて空白で区切って入力してください（空欄で全削除）\n例: #ゲーム #実況",
    getVideoTags(video).join(" ")
  );
  if (input === null) return;
  try {
    await api("updateVideoTags", { id: String(video.id), tags: input });
    showStudioMessage("タグを更新しました。");
    await Promise.all([loadVideos(), loadStudioVideos()]);
  } catch (error) {
    console.error("タグの更新に失敗しました:", error);
    showStudioMessage(`タグを更新できませんでした: ${error.message || error}`, true);
  }
}

async function deleteVideo(video, btn) {
  const user = getCurrentUser();
  if (!user) return;
  if (!confirmTwoClick(btn)) return;

  try {
    await api("deleteVideo", { id: String(video.id) });
    showStudioMessage("動画を削除しました。");
    await Promise.all([
      loadVideos(),
      loadStudioVideos(),
      user.role === "admin" ? loadStudioChannels() : Promise.resolve()
    ]);
  } catch (error) {
    console.error("動画の削除に失敗しました:", error);
    showStudioMessage(`動画の削除に失敗しました: ${error.message || error}`, true);
    resetConfirmButton(btn);
  }
}

async function deleteChannel(ch, btn) {
  const user = getCurrentUser();
  if (!user || user.role !== "admin") return;
  if (!confirmTwoClick(btn)) return;

  try {
    await api("deleteChannel", { id: String(ch.id) });
    showStudioMessage(`チャンネル「${ch.name}」と所属動画を削除しました。`);
    await Promise.all([loadVideos(), loadStudioChannels(), loadStudioVideos()]);
  } catch (error) {
    console.error("チャンネルの削除に失敗しました:", error);
    showStudioMessage(`チャンネルの削除に失敗しました: ${error.message || error}`, true);
    resetConfirmButton(btn);
  }
}

async function unbanChannel(ch) {
  const user = getCurrentUser();
  if (!user || user.role !== "admin") return;

  try {
    await api("unbanChannel", { id: String(ch.id) });
    showStudioMessage(`「${ch.name}」のBANを解除しました。`);
    await Promise.all([loadVideos(), loadStudioChannels(), loadStudioVideos()]);
  } catch (error) {
    console.error("BAN解除に失敗しました:", error);
    showStudioMessage(`BAN解除に失敗しました: ${error.message || error}`, true);
  }
}

function showBanError(message) {
  if (!banError) return;
  banError.textContent = message;
  banError.classList.remove("hidden");
}

function clearBanError() {
  if (!banError) return;
  banError.textContent = "";
  banError.classList.add("hidden");
}

function openBanModal(ch) {
  if (!banModal) return;
  banTargetId = ch.id;
  if (banTargetName) banTargetName.textContent = `対象チャンネル: ${ch.name}`;
  if (banDuration) banDuration.value = "24h";
  banCustomWrap?.classList.add("hidden");
  if (banCustomUntil) {
    const defaultDate = new Date(Date.now() + 24 * 60 * 60 * 1000);
    banCustomUntil.value = toDatetimeLocalValue(defaultDate);
  }
  if (banReason) banReason.value = ch.ban_reason || "";
  clearBanError();
  banModal.classList.add("open");
}

function closeBanModal() {
  if (!banModal) return;
  banTargetId = null;
  banModal.classList.remove("open");
  clearBanError();
}

banClose?.addEventListener("click", closeBanModal);
banModal?.addEventListener("click", (e) => {
  if (e.target === banModal) closeBanModal();
});
banDuration?.addEventListener("change", () => {
  banCustomWrap?.classList.toggle("hidden", banDuration.value !== "custom");
  clearBanError();
});

formBan?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const user = getCurrentUser();
  if (!user || user.role !== "admin" || banTargetId === null) return;

  const duration = banDuration?.value || "24h";
  let bannedUntilIso = "";
  const now = Date.now();

  if (duration === "1h") bannedUntilIso = new Date(now + 3600 * 1000).toISOString();
  else if (duration === "24h") bannedUntilIso = new Date(now + 24 * 3600 * 1000).toISOString();
  else if (duration === "3d") bannedUntilIso = new Date(now + 3 * 24 * 3600 * 1000).toISOString();
  else if (duration === "7d") bannedUntilIso = new Date(now + 7 * 24 * 3600 * 1000).toISOString();
  else if (duration === "30d") bannedUntilIso = new Date(now + 30 * 24 * 3600 * 1000).toISOString();
  else if (duration === "permanent") bannedUntilIso = "2099-12-31T23:59:59.000Z";
  else if (duration === "custom") {
    const raw = banCustomUntil?.value || "";
    const parsed = new Date(raw);
    if (!raw || Number.isNaN(parsed.getTime()) || parsed.getTime() <= now) {
      showBanError("現在より未来の日時を指定してください。");
      return;
    }
    bannedUntilIso = parsed.toISOString();
  }

  const reason = (banReason?.value || "").trim();
  clearBanError();
  if (btnSubmitBan) btnSubmitBan.disabled = true;

  try {
    await api("banChannel", { id: String(banTargetId), until: bannedUntilIso, reason });
    const label = formatBanUntil(bannedUntilIso);
    closeBanModal();
    showStudioMessage(`チャンネルを ${label} までBANしました。`);
    await Promise.all([loadVideos(), loadStudioChannels(), loadStudioVideos()]);
  } catch (error) {
    console.error("BAN処理に失敗しました:", error);
    showBanError(`BAN処理でエラーが発生しました: ${error.message || error}`);
  } finally {
    if (btnSubmitBan) btnSubmitBan.disabled = false;
  }
});

async function openStudio() {
  const user = getCurrentUser();
  if (!user) {
    navigate("/");
    return;
  }

  showPage("studio");
  switchStudioTab(currentStudioTab);
  await Promise.all([
    loadEngagement(),
    loadStudioVideos(),
    user.role === "admin" ? loadStudioChannels() : Promise.resolve()
  ]);
  renderAllEngagementUI();
}

studioTabPost?.addEventListener("click", () => switchStudioTab("post"));
studioTabVideos?.addEventListener("click", async () => {
  switchStudioTab("videos");
  await Promise.all([loadEngagement(), loadStudioVideos()]);
  renderStudioVideos();
});
studioTabChannels?.addEventListener("click", async () => {
  switchStudioTab("channels");
  await Promise.all([loadEngagement(), loadStudioChannels()]);
  renderStudioChannels();
});
filterVideoKeyword?.addEventListener("input", renderStudioVideos);
filterVideoChannel?.addEventListener("change", renderStudioVideos);

formVideoPost?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const user = getCurrentUser();
  if (!user) return;

  const title = (postTitle?.value || "").trim();
  const isShort = Boolean(postIsShort?.checked);

  if (!title) {
    showStudioMessage("タイトルを入力してください。", true);
    return;
  }
  if (!selectedVideoFile) {
    showStudioMessage("動画ファイルを選択してください。", true);
    return;
  }

  let targetChannelId = "";
  if (user.role === "admin") {
    targetChannelId = postChannelSelect?.value || "";
    if (!targetChannelId) {
      showStudioMessage("先に「チャンネル管理」からチャンネルを追加してください。", true);
      return;
    }
  }

  clearStudioMessage();
  if (btnSubmitPost) {
    btnSubmitPost.disabled = true;
    btnSubmitPost.textContent = "アップロード中...";
  }

  try {
    let thumbUrl = "";
    if (selectedThumbFile) {
      setUploadProgress("サムネイルをアップロード中... 0%", 0);
      thumbUrl = await uploadToCloudinary(selectedThumbFile, "image", (percent) => {
        setUploadProgress(`サムネイルをアップロード中... ${percent}%`, percent);
      });
    }

    setUploadProgress("動画をアップロード中... 0%", 0);
    const videoUrl = await uploadToCloudinary(selectedVideoFile, "video", (percent) => {
      setUploadProgress(`動画をアップロード中... ${percent}%`, percent);
    });

    setUploadProgress("データベースに保存中...", 100);
    await api("postVideo", {
      channelId: targetChannelId,
      title,
      videoUrl,
      thumbnailUrl: thumbUrl,
      isShort,
      tags: postTags?.value || ""
    });

    resetPostForm();
    showStudioMessage("動画をアップロードして投稿しました。");
    await Promise.all([
      loadVideos(),
      loadStudioVideos(),
      user.role === "admin" ? loadStudioChannels() : Promise.resolve()
    ]);
  } catch (error) {
    console.error("動画投稿に失敗しました:", error);
    hideUploadProgress();
    showStudioMessage(error.message || "動画の投稿に失敗しました。", true);
  } finally {
    if (btnSubmitPost) {
      btnSubmitPost.disabled = false;
      btnSubmitPost.textContent = "アップロードして投稿";
    }
  }
});

formChannelAdd?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const user = getCurrentUser();
  if (!user || user.role !== "admin") return;

  const name = (addChName?.value || "").trim();
  const password = addChPassword?.value || "";
  const iconUrl = (addChIcon?.value || "").trim();

  if (!name) {
    showStudioMessage("チャンネル名を入力してください。", true);
    return;
  }

  clearStudioMessage();
  if (btnSubmitAddCh) btnSubmitAddCh.disabled = true;

  try {
    await api("addChannel", { name, password, iconUrl });
    formChannelAdd.reset();
    showStudioMessage(`チャンネル「${name}」を追加しました。`);
    await Promise.all([loadVideos(), loadStudioChannels()]);
  } catch (error) {
    console.error("チャンネル追加に失敗しました:", error);
    showStudioMessage(`チャンネルの追加に失敗しました: ${error.message || error}`, true);
  } finally {
    if (btnSubmitAddCh) btnSubmitAddCh.disabled = false;
  }
});

/* ===================== データ読み込み ===================== */

async function loadVideos() {
  try {
    const data = await api("bootstrap");
    allPublicVideos = data.videos || [];
    allChannels = data.channels || [];
    applyPlaylists(data);
    applyEngagement(data.engagement);
    if (data.schemaMissing && !schemaWarned) {
      schemaWarned = true;
      showToast("DBの更新が未実行です。schema.sql を実行すると再生リスト等が使えます。", true);
    }
    renderAllEngagementUI();
  } catch (error) {
    console.error("動画の読み込みに失敗しました:", error);
  }
}

/* ===================== プレイヤー ===================== */
function buildPlaylistCtx(video, listId) {
  if (!listId) return null;
  const pl = findPlaylist(listId);
  if (!pl) return null;
  const ids = (playlistItems.get(String(pl.id)) || []).filter((id) => findVideo(id));
  if (!ids.includes(String(video.id))) return null;
  return { playlist: pl, ids };
}

function openPlayerModal(video, listId) {
  if (!playerModal || !playerVideo) return;

  const sameVideoOpen =
    playerModal.classList.contains("open") &&
    currentPlayerVideo &&
    String(currentPlayerVideo.id) === String(video.id);

  currentPlaylistCtx = buildPlaylistCtx(video, listId);

  if (sameVideoOpen) {
    updatePlayerEngagementUI();
    return;
  }

  pauseAllShortVideos();

  const videoUrl = typeof video.video_url === "string" ? video.video_url.trim() : "";
  if (!videoUrl) {
    showToast("この動画には再生URLが設定されていません。", true);
    location.hash = (lastBaseHash || "#/").replace(/^#/, "") || "/";
    return;
  }

  currentPlayerVideo = video;
  playerVideo.src = videoUrl;
  if (playerTitle) playerTitle.textContent = video.title;
  updatePlayerEngagementUI();

  playerContent?.classList.toggle("is-short", Boolean(video.is_short));
  playerModal.classList.add("open");
  playerVideo.play().catch(() => { });

  loadEngagement().then(updatePlayerEngagementUI);
}

/* 動画を開く（URLが #/watch/動画ID に変わる） */
function openPlayer(video, listId) {
  if (!video) return;
  location.hash = `/watch/${video.id}${listId ? `?list=${listId}` : ""}`;
}

function hidePlayerModal() {
  if (!playerModal || !playerVideo) return;
  currentPlayerVideo = null;
  currentPlaylistCtx = null;
  playerModal.classList.remove("open");
  playerVideo.pause();
  playerVideo.removeAttribute("src");
  playerVideo.load();
}

function closePlayer() {
  if (!playerModal?.classList.contains("open")) return;
  hidePlayerModal();
  const { parts } = parseHash();
  if (parts[0] === "watch") {
    location.hash = (lastBaseHash || "#/").replace(/^#/, "") || "/";
  }
}

playerClose?.addEventListener("click", closePlayer);
playerModal?.addEventListener("click", (e) => {
  if (e.target === playerModal) closePlayer();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePlayer();
    closeLoginModal();
    closeBanModal();
    closePlModal();
    closeChannelEdit();
  }
});

/* ===================== ショート ===================== */
function pauseAllShortVideos() {
  if (!shortsGrid) return;
  shortsGrid.querySelectorAll(".short-video").forEach((v) => v.pause());
}

function syncShortsMuteUI() {
  if (!shortsGrid) return;
  shortsGrid.querySelectorAll(".short-video").forEach((v) => {
    v.muted = shortMuted;
  });
  shortsGrid.querySelectorAll(".short-mute-btn").forEach((btn) => {
    btn.textContent = shortMuted ? "🔇" : "🔊";
    btn.setAttribute("aria-label", shortMuted ? "ミュート解除" : "ミュート");
  });
}

function playSlide(slide) {
  if (!slide || !shortsGrid || !shorts || shorts.classList.contains("hidden")) return;
  activeShortSlide = slide;

  shortsGrid.querySelectorAll(".short-slide").forEach((el) => {
    if (el !== slide) {
      el.querySelector(".short-video")?.pause();
      el.querySelector(".short-play-indicator")?.classList.add("hidden");
    }
  });

  const videoEl = slide.querySelector(".short-video");
  if (!videoEl || !videoEl.src) return;
  videoEl.muted = shortMuted;
  videoEl.play().catch(() => {
    if (!videoEl.muted) {
      shortMuted = true;
      syncShortsMuteUI();
      videoEl.play().catch(() => { });
    }
  });
}

function playVisibleShort() {
  if (!shortsGrid || !shorts || shorts.classList.contains("hidden")) return;
  const slides = Array.from(shortsGrid.querySelectorAll(".short-slide"));
  if (slides.length === 0) return;

  const containerRect = shortsGrid.getBoundingClientRect();
  let bestSlide = null;
  let bestOverlap = 0;

  slides.forEach((slide) => {
    const rect = slide.getBoundingClientRect();
    const overlap = Math.min(rect.bottom, containerRect.bottom) - Math.max(rect.top, containerRect.top);
    if (overlap > bestOverlap) {
      bestOverlap = overlap;
      bestSlide = slide;
    }
  });

  if (bestSlide) playSlide(bestSlide);
}

function updateShortsEngagementUI() {
  if (!shortsGrid) return;
  shortsGrid.querySelectorAll(".short-slide").forEach((slide) => {
    const videoId = slide.dataset.videoId || "";
    const channelId = slide.dataset.channelId || "";

    const likeBtn = slide.querySelector(".short-like-btn");
    const likeCountEl = slide.querySelector(".short-action-count");
    if (likeBtn && likeCountEl) {
      const liked = likedVideoIds.has(videoId);
      likeBtn.classList.toggle("liked", liked);
      likeBtn.setAttribute("aria-pressed", liked ? "true" : "false");
      likeCountEl.textContent = String(getLikeCount(videoId));
    }

    const subCountEl = slide.querySelector(".short-ch-subs");
    if (subCountEl) subCountEl.textContent = `登録者 ${getSubCount(channelId)}人`;

    const subBtn = slide.querySelector(".short-sub-btn");
    if (subBtn) {
      const hasChannel = channelId !== "";
      subBtn.classList.toggle("hidden", !hasChannel);
      if (hasChannel) {
        const subscribed = subscribedChannelIds.has(channelId);
        subBtn.classList.toggle("subscribed", subscribed);
        subBtn.textContent = subscribed ? "登録済み" : "チャンネル登録";
      }
    }
  });
}

function renderShortsFeed(shortVideos) {
  const targetShorts = shortsGrid || shorts;
  if (!targetShorts) return;

  const nextKey = shortVideos
    .map((v) => `${v.id}:${v.video_url || ""}:${v.thumbnail_url || ""}:${v.title || ""}`)
    .join("|");

  // 高評価や登録の更新だけで再生中の動画・スクロール位置がリセットされないようにする
  if (renderedShortIdsKey === nextKey) {
    updateShortsEngagementUI();
    return;
  }
  renderedShortIdsKey = nextKey;

  if (shortsObserver) {
    shortsObserver.disconnect();
    shortsObserver = null;
  }
  activeShortSlide = null;
  targetShorts.innerHTML = "";

  if (shortVideos.length === 0) {
    const empty = document.createElement("p");
    empty.className = "page-empty shorts-empty";
    empty.textContent = "ショート動画はまだありません。";
    targetShorts.appendChild(empty);
    return;
  }

  shortVideos.forEach((video, index) => {
    const slide = document.createElement("section");
    slide.className = "short-slide";
    slide.dataset.videoId = String(video.id);
    slide.dataset.channelId = String(video.channel_id ?? "");

    const row = document.createElement("div");
    row.className = "short-player-row";

    const stage = document.createElement("div");
    stage.className = "short-stage";

    const videoUrl = typeof video.video_url === "string" ? video.video_url.trim() : "";
    const thumbUrl = typeof video.thumbnail_url === "string" ? video.thumbnail_url.trim() : "";

    const videoEl = document.createElement("video");
    videoEl.className = "short-video";
    videoEl.loop = true;
    videoEl.playsInline = true;
    videoEl.muted = shortMuted;
    videoEl.preload = "metadata";
    if (thumbUrl) videoEl.poster = thumbUrl;
    if (videoUrl) videoEl.src = videoUrl;
    stage.appendChild(videoEl);

    const indicator = document.createElement("div");
    indicator.className = "short-play-indicator hidden";
    indicator.setAttribute("aria-hidden", "true");
    stage.appendChild(indicator);

    videoEl.addEventListener("play", () => {
      indicator.classList.add("hidden");
    });

    stage.addEventListener("click", () => {
      if (!videoEl.src) return;
      if (videoEl.paused) {
        videoEl.muted = shortMuted;
        videoEl.play().catch(() => { });
        indicator.classList.add("hidden");
      } else {
        videoEl.pause();
        indicator.textContent = "❚❚";
        indicator.classList.remove("hidden");
      }
    });

    const overlay = document.createElement("div");
    overlay.className = "short-overlay";
    overlay.addEventListener("click", (e) => e.stopPropagation());

    const chRow = document.createElement("div");
    chRow.className = "short-channel-row";

    const channelName = video.channel_name || `チャンネルID: ${video.channel_id}`;
    const shortAvatar = createChannelAvatar(video.channel_icon, channelName, 36);
    makeChannelLink(shortAvatar, video.channel_id);
    chRow.appendChild(shortAvatar);

    const chInfo = document.createElement("div");
    chInfo.className = "short-ch-info";

    const chNameEl2 = document.createElement("div");
    chNameEl2.className = "short-ch-name link-text";
    chNameEl2.textContent = channelName;
    makeChannelLink(chNameEl2, video.channel_id);
    chInfo.appendChild(chNameEl2);

    const chSubsEl = document.createElement("div");
    chSubsEl.className = "short-ch-subs";
    chInfo.appendChild(chSubsEl);

    chRow.appendChild(chInfo);

    const subBtn = document.createElement("button");
    subBtn.type = "button";
    subBtn.className = "sub-btn short-sub-btn";
    subBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleSubscribe(video.channel_id, subBtn);
    });
    chRow.appendChild(subBtn);

    overlay.appendChild(chRow);

    const titleEl = document.createElement("h3");
    titleEl.className = "short-title";
    titleEl.textContent = video.title || "";
    overlay.appendChild(titleEl);

    stage.appendChild(overlay);
    row.appendChild(stage);

    const actions = document.createElement("div");
    actions.className = "short-side-actions";

    const likeWrap = document.createElement("div");
    likeWrap.className = "short-action-item";

    const likeBtn = document.createElement("button");
    likeBtn.type = "button";
    likeBtn.className = "short-action-btn short-like-btn";
    likeBtn.setAttribute("aria-label", "高評価");
    likeBtn.innerHTML = `<span aria-hidden="true">👍</span>`;
    likeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleVideoLike(video.id, likeBtn);
    });
    likeWrap.appendChild(likeBtn);

    const likeCountEl = document.createElement("span");
    likeCountEl.className = "short-action-count";
    likeCountEl.textContent = "0";
    likeWrap.appendChild(likeCountEl);

    actions.appendChild(likeWrap);

    const shareBtn = document.createElement("button");
    shareBtn.type = "button";
    shareBtn.className = "short-action-btn";
    shareBtn.textContent = "🔗";
    shareBtn.setAttribute("aria-label", "この動画のURLをコピー");
    shareBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      copyText(getVideoUrl(video.id));
    });
    actions.appendChild(shareBtn);

    const muteBtn = document.createElement("button");
    muteBtn.type = "button";
    muteBtn.className = "short-action-btn short-mute-btn";
    muteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      shortMuted = !shortMuted;
      syncShortsMuteUI();
    });
    actions.appendChild(muteBtn);

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "short-action-btn short-nav-btn";
    prevBtn.textContent = "↑";
    prevBtn.setAttribute("aria-label", "前のショート");
    prevBtn.disabled = index === 0;
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const target = targetShorts.querySelectorAll(".short-slide")[index - 1];
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    actions.appendChild(prevBtn);

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "short-action-btn short-nav-btn";
    nextBtn.textContent = "↓";
    nextBtn.setAttribute("aria-label", "次のショート");
    nextBtn.disabled = index === shortVideos.length - 1;
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const target = targetShorts.querySelectorAll(".short-slide")[index + 1];
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    actions.appendChild(nextBtn);

    row.appendChild(actions);
    slide.appendChild(row);
    targetShorts.appendChild(slide);
  });

  syncShortsMuteUI();
  updateShortsEngagementUI();

  if (typeof IntersectionObserver !== "undefined") {
    shortsObserver = new IntersectionObserver((entries) => {
      if (!shorts || shorts.classList.contains("hidden")) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
          playSlide(entry.target);
        } else {
          entry.target.querySelector(".short-video")?.pause();
          entry.target.querySelector(".short-play-indicator")?.classList.add("hidden");
        }
      });
    }, { root: targetShorts, threshold: [0, 0.6, 1] });

    targetShorts.querySelectorAll(".short-slide").forEach((slide) => {
      shortsObserver.observe(slide);
    });
  }

  if (shorts && !shorts.classList.contains("hidden")) {
    requestAnimationFrame(() => playVisibleShort());
  }
}

function renderVideos(videos) {
  const targetHome = homeGrid || home;
  if (targetHome) {
    targetHome.querySelectorAll(".video-card").forEach((el) => el.remove());
    videos.filter((v) => !v.is_short).forEach((video) => {
      targetHome.appendChild(createVideoCard(video));
    });
  }

  renderShortsFeed(videos.filter((v) => v.is_short));
}

document.addEventListener("keydown", (e) => {
  if (!shorts || shorts.classList.contains("hidden")) return;
  if (
    playerModal?.classList.contains("open") ||
    loginModal?.classList.contains("open") ||
    banModal?.classList.contains("open") ||
    plModal?.classList.contains("open") ||
    chEditModal?.classList.contains("open")
  ) return;
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;

  const slides = Array.from(shortsGrid?.querySelectorAll(".short-slide") || []);
  if (slides.length === 0) return;

  const currentIndex = Math.max(0, slides.indexOf(activeShortSlide));
  const nextIndex = e.key === "ArrowDown"
    ? Math.min(slides.length - 1, currentIndex + 1)
    : Math.max(0, currentIndex - 1);

  if (nextIndex !== currentIndex) {
    e.preventDefault();
    slides[nextIndex].scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

/* ===================== ナビゲーション / 起動 ===================== */
btnHome?.addEventListener("click", () => {
  navigate("/");
  loadVideos();
});
btnShorts?.addEventListener("click", () => {
  navigate("/shorts");
  loadVideos();
});
btnLib?.addEventListener("click", () => {
  navigate("/lib");
  loadVideos();
});
btnSub?.addEventListener("click", () => {
  navigate("/sub");
  loadVideos();
});
btnMyCh?.addEventListener("click", () => {
  const user = getCurrentUser();
  if (user?.role === "channel") {
    navigate(`/channel/${user.id}`);
    loadVideos();
  }
});
btnStudio?.addEventListener("click", () => navigate("/studio"));
logoEl?.addEventListener("click", () => {
  navigate("/");
  loadVideos();
});

window.addEventListener("hashchange", handleRoute);

updateAccountUI();
dataReadyPromise = (async () => {
  await syncSession();
  await loadVideos();
})();
handleRoute();