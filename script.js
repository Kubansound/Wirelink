const SUPABASE_URL = "https://caiknjejophbyvtctckk.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_xya0SafVGsKZUom8j_YB9Q_nvg8_NtS";
const PUBLIC_SITE_URL = new URL("./", window.location.href).href;
const MEDIA_BUCKET = "artist-media";
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const publicSiteBase = new URL(PUBLIC_SITE_URL);

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
const byId = id => document.getElementById(id);
byId("shareUrlPrefix").textContent = `${publicSiteBase.host}${publicSiteBase.pathname}?artist=`;

const authView = byId("authView");
const landingView = byId("landingView");
const dashboardView = byId("dashboardView");
const publicView = byId("publicView");
const siteHeader = byId("siteHeader");
const siteFooter = byId("siteFooter");
const marketingNav = byId("marketingNav");
const accountBar = byId("accountBar");
const accountEmail = byId("accountEmail");
const authForm = byId("authForm");
const authEmail = byId("authEmail");
const authPassword = byId("authPassword");
const passwordGroup = byId("passwordGroup");
const authSubmitBtn = byId("authSubmitBtn");
const authStatus = byId("authStatus");
const googleSignInBtn = byId("googleSignInBtn");
const forgotPasswordBtn = byId("forgotPasswordBtn");
const signOutBtn = byId("signOutBtn");
const pageStatus = byId("pageStatus");
const savePageBtn = byId("savePageBtn");
const publishPageBtn = byId("publishPageBtn");
const copyShareUrlBtn = byId("copyShareUrlBtn");
const shareUrlText = byId("shareUrlText");
const analyticsUpdated = byId("analyticsUpdated");
const imageUploads = {
  avatar: {
    input: byId("avatarUpload"),
    url: byId("avatarUrl"),
    status: byId("avatarUploadStatus")
  },
  cover: {
    input: byId("coverUpload"),
    url: byId("coverUrl"),
    status: byId("coverUploadStatus")
  }
};

const fields = {
  name: byId("displayName"),
  bio: byId("bioText"),
  slug: byId("slugInput"),
  avatar: byId("avatarUrl"),
  cover: byId("coverUrl"),
  spotifyLabel: byId("spotifyLabel"),
  spotify: byId("spotifyUrl"),
  appleLabel: byId("appleLabel"),
  apple: byId("appleUrl"),
  audiomackLabel: byId("audiomackLabel"),
  audiomack: byId("audiomackUrl"),
  youtubeLabel: byId("youtubeLabel"),
  youtube: byId("youtubeUrl"),
  websiteLabel: byId("websiteLabel"),
  website: byId("websiteUrl"),
  instagramLabel: byId("instagramLabel"),
  instagram: byId("instagramUrl"),
  tiktokLabel: byId("tiktokLabel"),
  tiktok: byId("tiktokUrl")
};

const previewName = byId("previewName");
const previewBio = byId("previewBio");
const avatarBox = byId("avatarBox");
const coverBox = byId("coverBox");
const linksContainer = byId("linksContainer");
const customLinksEditor = byId("customLinksEditor");
const addCustomLinkBtn = byId("addCustomLinkBtn");
const selectedImages = { avatar: null, cover: null };
const imagePreviewUrls = { avatar: "", cover: "" };

const platformIcons = {
  website: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#f1a94e" stroke-width="1.7"/><path d="M3.5 12h17M12 3c2.4 2.5 3.5 5.5 3.5 9s-1.1 6.5-3.5 9c-2.4-2.5-3.5-5.5-3.5-9S9.6 5.5 12 3Z" fill="none" stroke="#f1a94e" stroke-width="1.5"/></svg>',
  link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 14.5 5-5M8 16H6a4 4 0 0 1 0-8h4m4 0h4a4 4 0 0 1 0 8h-4" fill="none" stroke="#f1a94e" stroke-width="2" stroke-linecap="round"/></svg>',
  music: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 18V5l7-1v13M14 8l7-1" fill="none" stroke="#f1a94e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="10" cy="18" rx="4" ry="3" fill="#f1a94e"/><ellipse cx="17" cy="16" rx="4" ry="3" fill="#f1a94e"/></svg>',
  video: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="14" height="14" rx="3" fill="none" stroke="#f1a94e" stroke-width="1.8"/><path d="m16 10 6-3v10l-6-3" fill="none" stroke="#f1a94e" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l1.5-2h7L17 7h3a2 2 0 0 1 2 2v10H2V9a2 2 0 0 1 2-2Z" fill="none" stroke="#f1a94e" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.5" fill="none" stroke="#f1a94e" stroke-width="1.8"/></svg>',
  shop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16l-1 12H5L4 9Z" fill="none" stroke="#f1a94e" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 9V6a4 4 0 0 1 8 0v3" fill="none" stroke="#f1a94e" stroke-width="1.8" stroke-linecap="round"/></svg>',
  spotify: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1ED760"/><path d="M5.5 9.2c4.4-1.2 8.8-.8 13 1.2M6.6 12.2c3.5-.9 7.1-.5 10.4 1M7.5 15.1c2.8-.6 5.4-.3 7.9.7" fill="none" stroke="#101112" stroke-width="1.7" stroke-linecap="round"/></svg>',
  apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="apple-music-gradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FC5C7D"/><stop offset="1" stop-color="#E63367"/></linearGradient></defs><rect x="1" y="1" width="22" height="22" rx="7" fill="url(#apple-music-gradient)"/><path d="M10 16V7.2l8.4-2v8.7M10 7.2l8.4-2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="7.5" cy="17.5" rx="2.5" ry="1.8" fill="#fff" transform="rotate(-25 7.5 17.5)"/><ellipse cx="15.9" cy="15.4" rx="2.5" ry="1.8" fill="#fff" transform="rotate(-25 15.9 15.4)"/></svg>',
  audiomack: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20V9h4v11H3Zm7 0V4h4v16h-4Zm7 0V7h4v13h-4Z" fill="#F6A34A"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="4" width="22" height="16" rx="5" fill="#FF0033"/><path d="m10 8.5 6 3.5-6 3.5v-7Z" fill="#fff"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="6.5" fill="#D94F91"/><rect x="5.2" y="5.2" width="13.6" height="13.6" rx="4" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="3.2" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="17.1" cy="6.9" r="1.1" fill="#fff"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="6" fill="#111"/><path d="M14.4 4h2.7c.2 1.8 1.2 2.9 3.1 3.2V10a8.1 8.1 0 0 1-3.1-1v5.1a5.1 5.1 0 1 1-5.1-5.1c.4 0 .8 0 1.2.1V12a2.2 2.2 0 1 0 1.2 2V4Z" fill="#25F4EE" transform="translate(-.5 .2)"/><path d="M14.4 4h2.7c.2 1.8 1.2 2.9 3.1 3.2V10a8.1 8.1 0 0 1-3.1-1v5.1a5.1 5.1 0 1 1-5.1-5.1c.4 0 .8 0 1.2.1V12a2.2 2.2 0 1 0 1.2 2V4Z" fill="#FE2C55" transform="translate(.5 -.2)"/><path d="M14.4 4h2.7c.2 1.8 1.2 2.9 3.1 3.2V10a8.1 8.1 0 0 1-3.1-1v5.1a5.1 5.1 0 1 1-5.1-5.1c.4 0 .8 0 1.2.1V12a2.2 2.2 0 1 0 1.2 2V4Z" fill="#fff"/></svg>'
};

const platformDefinitions = [
  { key: "spotify", labelKey: "spotifyLabel", icon: "spotify", waveform: true },
  { key: "apple", labelKey: "appleLabel", icon: "apple", waveform: true },
  { key: "audiomack", labelKey: "audiomackLabel", icon: "audiomack", waveform: true },
  { key: "youtube", labelKey: "youtubeLabel", icon: "youtube", waveform: true },
  { key: "website", labelKey: "websiteLabel", icon: "website", waveform: false },
  { key: "instagram", labelKey: "instagramLabel", icon: "instagram", waveform: false },
  { key: "tiktok", labelKey: "tiktokLabel", icon: "tiktok", waveform: false }
];
const builtInKeys = new Set(platformDefinitions.map(item => item.key));
const customIconOptions = [
  ["website", "Website"],
  ["link", "Link"],
  ["music", "Music"],
  ["video", "Video"],
  ["camera", "Camera"],
  ["shop", "Shop"]
];

let authMode = "signin";
let authMethod = "password";
let currentUser = null;
let artistPage = null;
let customLinks = [];
let customLinkCounter = 0;
let dashboardLoadFor = "";

function isHttpsUrl(value) {
  if (!value) return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

const platformDomains = {
  spotify: ["spotify.com", "open.spotify.com"],
  apple: ["music.apple.com"],
  audiomack: ["audiomack.com"],
  youtube: ["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"],
  instagram: ["instagram.com", "www.instagram.com"],
  tiktok: ["tiktok.com", "www.tiktok.com"]
};

function isPlatformUrl(platform, value) {
  if (!isHttpsUrl(value)) return false;
  const allowedDomains = platformDomains[platform];
  if (!allowedDomains) return true;

  try {
    const hostname = new URL(value).hostname.toLowerCase();
    return allowedDomains.some(domain =>
      hostname === domain || hostname.endsWith(`.${domain}`)
    );
  } catch {
    return false;
  }
}

function safeImageURL(value) {
  if (!value) return "";
  if (value.startsWith("blob:")) return value;
  return isHttpsUrl(value) ? value : "";
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 38);
}

function makeId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  customLinkCounter += 1;
  return `custom-${Date.now()}-${customLinkCounter}`;
}

function getPlatforms() {
  const builtInLinks = platformDefinitions.map(definition => ({
    id: definition.key,
    label: fields[definition.labelKey].value.trim() || "Visit link",
    url: fields[definition.key].value.trim(),
    icon: definition.icon,
    waveform: definition.waveform
  }));
  const additionalLinks = customLinks.map(link => ({
    id: link.id,
    label: link.label.trim() || "Visit link",
    url: link.url.trim(),
    icon: link.icon,
    waveform: false
  }));
  return [...builtInLinks, ...additionalLinks].filter(item => item.url !== "");
}

function createWaveform() {
  const waveform = document.createElement("span");
  waveform.className = "waveform";
  waveform.setAttribute("aria-hidden", "true");
  for (let index = 0; index < 5; index += 1) {
    waveform.appendChild(document.createElement("i"));
  }
  return waveform;
}

function createLinkElement(link) {
  const anchor = document.createElement("a");
  anchor.className = "link-btn";
  anchor.href = link.url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.dataset.linkId = link.id;

  const icon = document.createElement("span");
  icon.className = "platform-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.innerHTML = platformIcons[link.icon] || platformIcons.link;

  const label = document.createElement("span");
  label.className = "btn-label";
  label.textContent = link.label;

  const content = document.createElement("span");
  content.className = "btn-content";
  if (link.waveform) content.appendChild(createWaveform());
  content.appendChild(label);
  anchor.append(icon, content);
  return anchor;
}

function currentAvatarValue() {
  return imagePreviewUrls.avatar || fields.avatar.value.trim();
}

function currentCoverValue() {
  return imagePreviewUrls.cover || fields.cover.value.trim();
}

function renderPreview() {
  const name = fields.name.value.trim() || "Artist Name";
  previewName.textContent = name;
  previewBio.textContent = fields.bio.value.trim();

  const avatarURL = safeImageURL(currentAvatarValue());
  if (avatarURL) {
    const image = document.createElement("img");
    image.src = avatarURL;
    image.alt = name;
    avatarBox.replaceChildren(image);
  } else {
    const initials = name
      .split(/\s+/)
      .map(word => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    avatarBox.textContent = initials || "WL";
  }

  coverBox.replaceChildren();
  const coverURL = safeImageURL(currentCoverValue());
  if (coverURL) {
    const image = document.createElement("img");
    image.src = coverURL;
    image.alt = "";
    coverBox.appendChild(image);
  }

  const links = getPlatforms().filter(link => isPlatformUrl(link.id, link.url));
  linksContainer.replaceChildren();
  if (links.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "empty-state";
    emptyState.textContent = "Add at least one secure link to preview your page.";
    linksContainer.appendChild(emptyState);
    return;
  }
  links.forEach(link => linksContainer.appendChild(createLinkElement(link)));
}

function renderCustomLinkInputs() {
  customLinksEditor.replaceChildren();
  customLinks.forEach((customLink, index) => {
    const row = document.createElement("div");
    row.className = "custom-link-row";
    const rowHeading = document.createElement("div");
    rowHeading.className = "custom-link-row-heading";

    const title = document.createElement("span");
    title.className = "custom-link-row-title";
    title.textContent = `Custom link ${index + 1}`;

    const removeButton = document.createElement("button");
    removeButton.className = "remove-link-button";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove custom link ${index + 1}`);
    removeButton.addEventListener("click", () => {
      customLinks = customLinks.filter(link => link.id !== customLink.id);
      renderCustomLinkInputs();
      renderPreview();
    });
    rowHeading.append(title, removeButton);

    const label = document.createElement("label");
    label.htmlFor = `customLinkLabel${index}`;
    label.textContent = "Button text";
    const labelInput = document.createElement("input");
    labelInput.id = label.htmlFor;
    labelInput.type = "text";
    labelInput.maxLength = 48;
    labelInput.value = customLink.label;
    labelInput.placeholder = "e.g. Book me";
    labelInput.addEventListener("input", () => {
      customLink.label = labelInput.value;
      renderPreview();
    });

    const urlLabel = document.createElement("label");
    urlLabel.htmlFor = `customLinkUrl${index}`;
    urlLabel.textContent = "Destination URL";
    const urlInput = document.createElement("input");
    urlInput.id = urlLabel.htmlFor;
    urlInput.type = "url";
    urlInput.placeholder = "https://example.com";
    urlInput.autocomplete = "url";
    urlInput.value = customLink.url;
    urlInput.addEventListener("input", () => {
      customLink.url = urlInput.value;
      renderPreview();
    });

    const iconLabel = document.createElement("label");
    iconLabel.htmlFor = `customLinkIcon${index}`;
    iconLabel.textContent = "Link icon";
    const iconSelect = document.createElement("select");
    iconSelect.id = iconLabel.htmlFor;
    iconSelect.setAttribute("aria-label", `Icon for custom link ${index + 1}`);
    customIconOptions.forEach(([icon, iconName]) => {
      const option = document.createElement("option");
      option.value = icon;
      option.textContent = iconName;
      option.selected = customLink.icon === icon;
      iconSelect.appendChild(option);
    });
    iconSelect.addEventListener("change", () => {
      customLink.icon = iconSelect.value;
      renderPreview();
    });

    row.append(rowHeading, label, labelInput, urlLabel, urlInput, iconLabel, iconSelect);
    customLinksEditor.appendChild(row);
  });
  addCustomLinkBtn.disabled = customLinks.length >= 12;
}

function setAuthStatus(message, isError = false) {
  authStatus.textContent = message;
  authStatus.classList.toggle("error", isError);
}

function configureAuthForm() {
  const isRecovery = authMode === "recovery";
  document.querySelectorAll("[data-auth-mode]").forEach(button => {
    const active = button.dataset.authMode === authMode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll("[data-auth-method]").forEach(button => {
    const active = button.dataset.authMethod === authMethod;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });

  const isMagicLink = authMethod === "magic";
  const isSignup = authMode === "signup";
  byId("authModeSwitch").hidden = isRecovery;
  byId("authMethodSwitch").hidden = isRecovery;
  byId("authDivider").hidden = isRecovery;
  googleSignInBtn.hidden = isRecovery;
  byId("authEmailLabel").hidden = isRecovery;
  authEmail.hidden = isRecovery;
  authEmail.required = !isRecovery;
  passwordGroup.hidden = isMagicLink;
  authPassword.required = !isMagicLink;
  authPassword.autocomplete = isSignup ? "new-password" : "current-password";
  authPassword.placeholder = isRecovery ? "Choose a new password" : "At least 8 characters";
  authSubmitBtn.textContent = isRecovery
    ? "Update password"
    : isMagicLink
    ? (isSignup ? "Email me a sign-up link" : "Email me a sign-in link")
    : (isSignup ? "Create account" : "Sign in");
  forgotPasswordBtn.hidden = isRecovery || isSignup || isMagicLink;
}

function showAuth(message = "") {
  siteHeader.hidden = false;
  siteFooter.hidden = false;
  marketingNav.hidden = true;
  landingView.hidden = true;
  authView.hidden = false;
  dashboardView.hidden = true;
  publicView.hidden = true;
  accountBar.hidden = true;
  setAuthStatus(message);
  dashboardLoadFor = "";
}

function shareURLForSlug(slug) {
  return `${PUBLIC_SITE_URL}?artist=${encodeURIComponent(slug)}`;
}

function showLanding() {
  siteHeader.hidden = false;
  siteFooter.hidden = false;
  marketingNav.hidden = false;
  landingView.hidden = false;
  authView.hidden = true;
  dashboardView.hidden = true;
  publicView.hidden = true;
  accountBar.hidden = true;
  dashboardLoadFor = "";
}

function updateDashboardHeader() {
  const isPublished = Boolean(artistPage && artistPage.is_published);
  const shareURL = artistPage ? shareURLForSlug(artistPage.slug) : "";
  shareUrlText.textContent = isPublished ? shareURL : "Publish your page to make it public";
  copyShareUrlBtn.disabled = !isPublished;
  byId("publishStatus").textContent = isPublished ? "Published" : "Not published";
  byId("publishStatus").classList.toggle("published", isPublished);
  publishPageBtn.textContent = isPublished ? "Unpublish page" : "Publish page";
  publishPageBtn.classList.toggle("secondary-button", isPublished);
}

function populateEditor(page) {
  fields.name.value = page.display_name || "";
  fields.bio.value = page.bio || "";
  fields.slug.value = page.slug || "";
  fields.avatar.value = page.avatar_url || "";
  fields.cover.value = page.cover_url || "";

  Object.keys(selectedImages).forEach(key => {
    selectedImages[key] = null;
    if (imagePreviewUrls[key].startsWith("blob:")) URL.revokeObjectURL(imagePreviewUrls[key]);
    imagePreviewUrls[key] = "";
    imageUploads[key].input.value = "";
    imageUploads[key].status.textContent = page[`${key}_url`]
      ? "Using saved image."
      : (key === "avatar" ? "Upload an image or paste a direct image URL above." : "Use a wide image for the best fit.");
  });

  const savedLinks = Array.isArray(page.links) ? page.links : [];
  platformDefinitions.forEach(definition => {
    const saved = savedLinks.find(link => link && link.id === definition.key);
    fields[definition.labelKey].value = saved && typeof saved.label === "string"
      ? saved.label
      : fields[definition.labelKey].defaultValue;
    fields[definition.key].value = saved && typeof saved.url === "string" ? saved.url : "";
  });

  customLinks = savedLinks
    .filter(link => link && typeof link.id === "string" && !builtInKeys.has(link.id))
    .slice(0, 12)
    .map(link => ({
      id: link.id,
      label: typeof link.label === "string" ? link.label : "",
      url: typeof link.url === "string" ? link.url : "",
      icon: customIconOptions.some(([icon]) => icon === link.icon) ? link.icon : "link"
    }));

  renderCustomLinkInputs();
  renderPreview();
  updateDashboardHeader();
}

async function ensureArtistPage(user) {
  const { data: existingPage, error: loadError } = await supabaseClient
    .from("artist_pages")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();
  if (loadError) throw loadError;
  if (existingPage) return existingPage;

  const identity = user.user_metadata && typeof user.user_metadata.full_name === "string"
    ? user.user_metadata.full_name
    : (user.email ? user.email.split("@")[0] : "artist");
  const base = slugify(identity) || "artist";
  const slug = `${base.slice(0, 38)}-${user.id.slice(0, 8)}`;
  const { data: newPage, error: createError } = await supabaseClient
    .from("artist_pages")
    .insert({
      user_id: user.id,
      slug,
      display_name: identity
    })
    .select("*")
    .single();
  if (createError) throw createError;
  return newPage;
}

async function openDashboard(user) {
  if (new URLSearchParams(window.location.search).has("artist")) return;
  if (dashboardLoadFor === user.id && !dashboardView.hidden) return;
  dashboardLoadFor = user.id;
  currentUser = user;
  siteHeader.hidden = false;
  siteFooter.hidden = false;
  marketingNav.hidden = true;
  landingView.hidden = true;
  authView.hidden = true;
  publicView.hidden = true;
  dashboardView.hidden = false;
  accountBar.hidden = false;
  accountEmail.textContent = user.email || "Your account";
  pageStatus.textContent = "Loading your page...";

  try {
    artistPage = await ensureArtistPage(user);
    populateEditor(artistPage);
    pageStatus.textContent = "Your account page is ready.";
    await loadClickStats();
  } catch (error) {
    console.error("Could not load the artist dashboard.", error);
    pageStatus.textContent = `Could not load your dashboard: ${error.message || "check the Supabase database setup."}`;
    byId("analyticsUpdated").textContent = "Could not load click statistics.";
  }
}

function imageExtension(file) {
  const extensions = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp"
  };
  return extensions[file.type] || "";
}

async function uploadImage(kind, pageId) {
  const file = selectedImages[kind];
  if (!file) return null;
  const extension = imageExtension(file);
  if (!extension) throw new Error("Choose a JPG, PNG, or WebP image.");
  if (file.size > MAX_IMAGE_SIZE) throw new Error("Images must be 5 MB or smaller.");

  const path = `${pageId}/${kind}-${Date.now()}.${extension}`;
  const { error } = await supabaseClient.storage
    .from(MEDIA_BUCKET)
    .upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw error;
  const { data } = supabaseClient.storage.from(MEDIA_BUCKET).getPublicUrl(path);
  if (!data || !data.publicUrl) {
    const { error: removeError } = await supabaseClient.storage.from(MEDIA_BUCKET).remove([path]);
    if (removeError) console.error("Could not remove an image after URL generation failed.", removeError);
    throw new Error("Could not get the uploaded image URL.");
  }
  return { path, url: data.publicUrl };
}

function validatePage() {
  if (!fields.name.value.trim()) throw new Error("Enter an artist or brand name.");

  const slug = fields.slug.value.trim().toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 48) {
    throw new Error("The page address must use lowercase letters, numbers, and single hyphens.");
  }

  const links = getPlatforms();
  for (const link of links) {
    if (!isHttpsUrl(link.url)) {
      throw new Error(`"${link.label}" needs a valid https:// destination URL.`);
    }
    if (!isPlatformUrl(link.id, link.url)) {
      const platformName = {
        spotify: "Spotify",
        apple: "Apple Music",
        audiomack: "Audiomack",
        youtube: "YouTube",
        instagram: "Instagram",
        tiktok: "TikTok"
      }[link.id] || "This platform";
      throw new Error(`Enter a valid ${platformName} link for "${link.label}".`);
    }
  }
  for (const key of ["avatar", "cover"]) {
    const imageURL = fields[key].value.trim();
    if (!selectedImages[key] && imageURL && !isHttpsUrl(imageURL)) {
      throw new Error("Image URLs must start with https://.");
    }
  }
  return { slug, links };
}

async function savePage(publishState = null) {
  if (!artistPage || !currentUser) throw new Error("Your artist page is not loaded. Sign in again.");
  const { slug, links } = validatePage();
  const nextIsPublished = publishState === null ? artistPage.is_published : publishState;
  if (nextIsPublished && links.length === 0) {
    throw new Error("Add at least one destination link before publishing.");
  }

  const newlyUploadedPaths = [];
  const replacedPaths = [];
  const patch = {
    slug,
    display_name: fields.name.value.trim(),
    bio: fields.bio.value.trim(),
    links,
    is_published: nextIsPublished
  };

  try {
    for (const key of ["avatar", "cover"]) {
      const storagePathKey = `${key}_storage_path`;
      const urlKey = `${key}_url`;
      const uploaded = await uploadImage(key, artistPage.id);
      if (uploaded) {
        newlyUploadedPaths.push(uploaded.path);
        patch[urlKey] = uploaded.url;
        patch[storagePathKey] = uploaded.path;
        if (artistPage[storagePathKey]) replacedPaths.push(artistPage[storagePathKey]);
      } else {
        const nextURL = fields[key].value.trim() || null;
        patch[urlKey] = nextURL;
        patch[storagePathKey] = nextURL === artistPage[urlKey] ? artistPage[storagePathKey] : null;
        if (artistPage[storagePathKey] && patch[storagePathKey] === null) {
          replacedPaths.push(artistPage[storagePathKey]);
        }
      }
    }

    const { data: updatedPage, error } = await supabaseClient
      .from("artist_pages")
      .update(patch)
      .eq("id", artistPage.id)
      .select("*")
      .single();
    if (error) throw error;
    artistPage = updatedPage;

    for (const key of ["avatar", "cover"]) {
      if (selectedImages[key]) {
        selectedImages[key] = null;
        if (imagePreviewUrls[key].startsWith("blob:")) URL.revokeObjectURL(imagePreviewUrls[key]);
        imagePreviewUrls[key] = "";
        imageUploads[key].input.value = "";
      }
    }
    populateEditor(artistPage);
    updateDashboardHeader();
    pageStatus.textContent = nextIsPublished ? "Your page is published and saved." : "Your changes are saved.";
    await loadClickStats();

    if (replacedPaths.length) {
      const { error: removeError } = await supabaseClient.storage.from(MEDIA_BUCKET).remove(replacedPaths);
      if (removeError) {
        console.error("The old artist image could not be removed from storage.", removeError);
        pageStatus.textContent += " The previous image could not be removed.";
      }
    }
  } catch (error) {
    if (newlyUploadedPaths.length) {
      const { error: cleanupError } = await supabaseClient.storage.from(MEDIA_BUCKET).remove(newlyUploadedPaths);
      if (cleanupError) console.error("Could not clean up an image after saving failed.", cleanupError);
    }
    throw error;
  }
}

async function loadClickStats() {
  if (!artistPage) return;
  const { data, error } = await supabaseClient.rpc("get_my_click_stats", {
    p_page_id: artistPage.id
  });
  if (error) {
    console.error("Could not load click statistics.", error);
    byId("totalClicks").textContent = "â€”";
    byId("recentClicks").textContent = "â€”";
    byId("analyticsUpdated").textContent = "Statistics unavailable. Check that the Supabase setup SQL ran successfully.";
    byId("clickChart").replaceChildren();
    byId("linkStats").replaceChildren();
    return;
  }
  renderClickStats(data || {});
}

function renderClickStats(stats) {
  const total = Number(stats.total || 0);
  const byLink = Array.isArray(stats.by_link) ? stats.by_link : [];
  const byDay = Array.isArray(stats.by_day) ? stats.by_day : [];
  const dayCounts = new Map(byDay.map(item => [String(item.day).slice(0, 10), Number(item.count || 0)]));
  const recentTotal = [...dayCounts.values()].reduce((sum, count) => sum + count, 0);
  byId("totalClicks").textContent = String(total);
  byId("recentClicks").textContent = String(recentTotal);
  analyticsUpdated.textContent = "No fan identities are collected.";

  const chart = byId("clickChart");
  chart.replaceChildren();
  const today = new Date();
  const days = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - offset);
    const dateKey = date.toISOString().slice(0, 10);
    days.push({ date, dateKey, count: dayCounts.get(dateKey) || 0 });
  }
  const peak = Math.max(1, ...days.map(day => day.count));
  days.forEach(day => {
    const column = document.createElement("div");
    column.className = "chart-column";
    const value = document.createElement("span");
    value.className = "chart-value";
    value.textContent = String(day.count);
    const barTrack = document.createElement("div");
    barTrack.className = "chart-bar-track";
    const bar = document.createElement("div");
    bar.className = "chart-bar";
    bar.style.height = `${Math.max(4, (day.count / peak) * 100)}%`;
    barTrack.appendChild(bar);
    const label = document.createElement("span");
    label.className = "chart-day";
    label.textContent = day.date.toLocaleDateString(undefined, { weekday: "short" });
    column.title = `${day.date.toLocaleDateString()}: ${day.count} clicks`;
    column.append(value, barTrack, label);
    chart.appendChild(column);
  });

  const statsById = new Map(byLink.map(item => [item.link_id, Number(item.count || 0)]));
  const list = byId("linkStats");
  list.replaceChildren();
  const links = artistPage && Array.isArray(artistPage.links) ? artistPage.links : [];
  if (links.length === 0) {
    const empty = document.createElement("li");
    empty.className = "stats-empty";
    empty.textContent = "Save a link to see its click count.";
    list.appendChild(empty);
    return;
  }
  links.forEach(link => {
    const item = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = link.label || "Untitled link";
    const count = document.createElement("strong");
    count.textContent = String(statsById.get(link.id) || 0);
    item.append(label, count);
    list.appendChild(item);
  });
}

function showPublicUnavailable(message) {
  siteHeader.hidden = true;
  siteFooter.hidden = false;
  marketingNav.hidden = true;
  landingView.hidden = true;
  authView.hidden = true;
  dashboardView.hidden = true;
  publicView.hidden = false;
  accountBar.hidden = true;
  byId("publicPageCard").hidden = true;
  byId("publicStatus").textContent = message;
}

async function loadPublicPage(slug) {
  siteHeader.hidden = true;
  siteFooter.hidden = true;
  marketingNav.hidden = true;
  landingView.hidden = true;
  authView.hidden = true;
  dashboardView.hidden = true;
  publicView.hidden = false;
  accountBar.hidden = true;
  byId("publicStatus").textContent = "Loading artist page...";
  byId("publicPageCard").hidden = true;

  const { data: page, error } = await supabaseClient
    .from("artist_pages")
    .select("slug, display_name, bio, avatar_url, cover_url, links")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) {
    console.error("Could not load the public artist page.", error);
    showPublicUnavailable("This page could not be loaded. Please try again later.");
    return;
  }
  if (!page) {
    showPublicUnavailable("This artist page is not available.");
    return;
  }

  byId("publicPageCard").hidden = false;
  byId("publicStatus").textContent = "";
  byId("publicName").textContent = page.display_name || "Artist";
  byId("publicBio").textContent = page.bio || "";
  byId("publicCover").replaceChildren();
  const coverURL = safeImageURL(page.cover_url);
  if (coverURL) {
    const image = document.createElement("img");
    image.src = coverURL;
    image.alt = "";
    byId("publicCover").appendChild(image);
  }

  const avatar = byId("publicAvatar");
  avatar.replaceChildren();
  const avatarURL = safeImageURL(page.avatar_url);
  if (avatarURL) {
    const image = document.createElement("img");
    image.src = avatarURL;
    image.alt = page.display_name || "Artist";
    avatar.appendChild(image);
  } else {
    avatar.textContent = (page.display_name || "WL")
      .split(/\s+/)
      .map(word => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }

  const publicLinks = byId("publicLinks");
  publicLinks.replaceChildren();
  const links = Array.isArray(page.links)
    ? page.links.filter(link =>
        link &&
        typeof link.id === "string" &&
        typeof link.label === "string" &&
        isPlatformUrl(link.id, link.url)
      )
    : [];
  if (links.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No links have been added yet.";
    publicLinks.appendChild(empty);
  } else {
    links.forEach(link => {
      publicLinks.appendChild(createLinkElement({
        ...link,
        icon: platformIcons[link.icon] ? link.icon : "link",
        waveform: Boolean(link.waveform)
      }));
    });
  }

  publicLinks.onclick = event => {
    const anchor = event.target.closest("a[data-link-id]");
    if (!anchor) return;
    void supabaseClient.rpc("record_link_click", {
      p_slug: page.slug,
      p_link_id: anchor.dataset.linkId
    }).then(({ error: clickError }) => {
      if (!clickError) return;
      console.error("Could not record this link click.", clickError);
      byId("publicStatus").textContent = "This link opened, but its click could not be recorded.";
    }).catch(error => {
      console.error("Could not record this link click.", error);
      byId("publicStatus").textContent = "This link opened, but its click could not be recorded.";
    });
  };
}

function authRedirectURL() {
  return `${window.location.origin}${window.location.pathname}`;
}

document.querySelectorAll("[data-open-auth]").forEach(button => {
  button.addEventListener("click", () => {
    authMode = button.dataset.openAuth;
    authMethod = "password";
    configureAuthForm();
    showAuth();
  });
});

byId("backToHomeBtn").addEventListener("click", showLanding);
document.querySelector(".brand").addEventListener("click", event => {
  if (!currentUser && !new URLSearchParams(window.location.search).has("artist")) {
    event.preventDefault();
    showLanding();
  }
});

document.querySelectorAll("[data-auth-mode]").forEach(button => {
  button.addEventListener("click", () => {
    authMode = button.dataset.authMode;
    configureAuthForm();
    setAuthStatus("");
  });
});

document.querySelectorAll("[data-auth-method]").forEach(button => {
  button.addEventListener("click", () => {
    authMethod = button.dataset.authMethod;
    configureAuthForm();
    setAuthStatus("");
  });
});

authForm.addEventListener("submit", async event => {
  event.preventDefault();
  setAuthStatus("");
  authSubmitBtn.disabled = true;
  try {
    const email = authEmail.value.trim();
    if (authMode === "recovery") {
      const { error } = await supabaseClient.auth.updateUser({ password: authPassword.value });
      if (error) throw error;
      authMode = "signin";
      authMethod = "password";
      configureAuthForm();
      authPassword.value = "";
      setAuthStatus("Password updated. Opening your dashboard...");
      const { data, error: sessionError } = await supabaseClient.auth.getSession();
      if (sessionError) throw sessionError;
      if (data.session && data.session.user) await openDashboard(data.session.user);
      return;
    }

    if (authMethod === "magic") {
      const { error } = await supabaseClient.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: authMode === "signup",
          emailRedirectTo: authRedirectURL()
        }
      });
      if (error) throw error;
      setAuthStatus(authMode === "signup"
        ? "Check your email to finish creating your account."
        : "Check your email for your sign-in link.");
      return;
    }

    if (authMode === "signup") {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password: authPassword.value,
        options: { emailRedirectTo: authRedirectURL() }
      });
      if (error) throw error;
      if (!data.session) {
        setAuthStatus("Account created. Check your email to confirm your address, then sign in.");
      } else {
        setAuthStatus("Account created. Opening your dashboard...");
      }
      return;
    }

    const { error } = await supabaseClient.auth.signInWithPassword({
      email,
      password: authPassword.value
    });
    if (error) throw error;
    setAuthStatus("Signed in. Opening your dashboard...");
  } catch (error) {
    console.error("Authentication request failed.", error);
    setAuthStatus(error.message || "Could not complete sign-in. Please try again.", true);
  } finally {
    authSubmitBtn.disabled = false;
  }
});

googleSignInBtn.addEventListener("click", async () => {
  setAuthStatus("");
  googleSignInBtn.disabled = true;
  try {
    const { error } = await supabaseClient.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: authRedirectURL() }
    });
    if (error) throw error;
  } catch (error) {
    console.error("Google sign-in could not be started.", error);
    setAuthStatus(error.message || "Google sign-in could not be started.", true);
    googleSignInBtn.disabled = false;
  }
});

forgotPasswordBtn.addEventListener("click", async () => {
  const email = authEmail.value.trim();
  if (!email) {
    setAuthStatus("Enter your email address first.", true);
    authEmail.focus();
    return;
  }
  forgotPasswordBtn.disabled = true;
  try {
    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
      redirectTo: authRedirectURL()
    });
    if (error) throw error;
    setAuthStatus("If an account exists for that email, a password reset link is on its way.");
  } catch (error) {
    console.error("Password reset request failed.", error);
    setAuthStatus(error.message || "Could not send a password reset email.", true);
  } finally {
    forgotPasswordBtn.disabled = false;
  }
});

signOutBtn.addEventListener("click", async () => {
  signOutBtn.disabled = true;
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
  } catch (error) {
    console.error("Could not sign out.", error);
    pageStatus.textContent = error.message || "Could not sign out. Please try again.";
  } finally {
    signOutBtn.disabled = false;
  }
});

addCustomLinkBtn.addEventListener("click", () => {
  if (customLinks.length >= 12) return;
  customLinks.push({ id: makeId(), label: "", url: "", icon: "link" });
  renderCustomLinkInputs();
  renderPreview();
});

Object.values(fields).forEach(input => {
  input.addEventListener("input", () => {
    renderPreview();
    pageStatus.textContent = "Unsaved changes";
  });
});

["avatar", "cover"].forEach(key => {
  const imageUpload = imageUploads[key];
  imageUpload.input.addEventListener("change", () => {
    const file = imageUpload.input.files && imageUpload.input.files[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      imageUpload.status.textContent = "Choose a JPG, PNG, or WebP image.";
      imageUpload.input.value = "";
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      imageUpload.status.textContent = "Images must be 5 MB or smaller.";
      imageUpload.input.value = "";
      return;
    }

    selectedImages[key] = file;
    if (imagePreviewUrls[key].startsWith("blob:")) URL.revokeObjectURL(imagePreviewUrls[key]);
    imagePreviewUrls[key] = URL.createObjectURL(file);
    imageUpload.url.value = "";
    imageUpload.status.textContent = `${file.name} is ready to upload when you save.`;
    renderPreview();
    pageStatus.textContent = "Unsaved changes";
  });

  imageUpload.url.addEventListener("input", () => {
    if (selectedImages[key]) {
      selectedImages[key] = null;
      imageUpload.input.value = "";
      if (imagePreviewUrls[key].startsWith("blob:")) URL.revokeObjectURL(imagePreviewUrls[key]);
      imagePreviewUrls[key] = "";
    }
    imageUpload.status.textContent = imageUpload.url.value.trim()
      ? "Using this image URL."
      : (key === "avatar" ? "Upload an image or paste a direct image URL above." : "Use a wide image for the best fit.");
    renderPreview();
  });
});

savePageBtn.addEventListener("click", async () => {
  savePageBtn.disabled = true;
  publishPageBtn.disabled = true;
  pageStatus.textContent = "Saving your page...";
  try {
    await savePage();
  } catch (error) {
    console.error("Could not save the artist page.", error);
    pageStatus.textContent = error.message || "Could not save your page. Please try again.";
  } finally {
    savePageBtn.disabled = false;
    publishPageBtn.disabled = false;
  }
});

publishPageBtn.addEventListener("click", async () => {
  const nextState = !artistPage || !artistPage.is_published;
  if (!nextState && !window.confirm("Unpublish your artist page? Fans will no longer be able to open its public link.")) {
    return;
  }
  publishPageBtn.disabled = true;
  savePageBtn.disabled = true;
  pageStatus.textContent = nextState ? "Publishing your page..." : "Unpublishing your page...";
  try {
    await savePage(nextState);
  } catch (error) {
    console.error("Could not update the page publishing status.", error);
    pageStatus.textContent = error.message || "Could not update publishing status.";
  } finally {
    publishPageBtn.disabled = false;
    savePageBtn.disabled = false;
  }
});

copyShareUrlBtn.addEventListener("click", async () => {
  if (!artistPage || !artistPage.is_published) return;
  try {
    await navigator.clipboard.writeText(shareURLForSlug(artistPage.slug));
    pageStatus.textContent = "Public link copied.";
  } catch (error) {
    console.error("Could not copy the public page link.", error);
    pageStatus.textContent = "Could not copy the link. Copy it from the public-link field.";
  }
});

async function startApplication() {
  configureAuthForm();
  renderCustomLinkInputs();
  renderPreview();

  const requestedSlug = new URLSearchParams(window.location.search).get("artist");
  if (requestedSlug) {
    await loadPublicPage(requestedSlug);
    return;
  }

  supabaseClient.auth.onAuthStateChange((event, session) => {
    window.setTimeout(() => {
      if (event === "PASSWORD_RECOVERY") {
        authMode = "recovery";
        authMethod = "password";
        configureAuthForm();
        showAuth("Enter a new password for your account.");
      } else if (session && session.user) {
        void openDashboard(session.user);
      } else if (event === "SIGNED_OUT") {
        currentUser = null;
        artistPage = null;
        showLanding();
      }
    }, 0);
  });

  const { data, error } = await supabaseClient.auth.getSession();
  if (error) {
    console.error("Could not check the sign-in session.", error);
    showAuth("Could not check your sign-in status. Please refresh and try again.");
    return;
  }
  if (data.session && data.session.user) {
    await openDashboard(data.session.user);
  } else {
    showLanding();
  }
}

startApplication().catch(error => {
  console.error("Wirelink could not start.", error);
  if (new URLSearchParams(window.location.search).has("artist")) {
    showPublicUnavailable("Wirelink could not load this page. Please try again later.");
  } else {
    showAuth("Wirelink could not start. Check your connection and reload the page.");
  }
});
