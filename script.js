const fields = {
  name: document.getElementById("displayName"),
  bio: document.getElementById("bioText"),
  avatar: document.getElementById("avatarUrl"),
  cover: document.getElementById("coverUrl"),
  spotifyLabel: document.getElementById("spotifyLabel"),
  spotify: document.getElementById("spotifyUrl"),
  appleLabel: document.getElementById("appleLabel"),
  apple: document.getElementById("appleUrl"),
  audiomackLabel: document.getElementById("audiomackLabel"),
  audiomack: document.getElementById("audiomackUrl"),
  youtubeLabel: document.getElementById("youtubeLabel"),
  youtube: document.getElementById("youtubeUrl"),
  websiteLabel: document.getElementById("websiteLabel"),
  website: document.getElementById("websiteUrl"),
  instagramLabel: document.getElementById("instagramLabel"),
  instagram: document.getElementById("instagramUrl"),
  tiktokLabel: document.getElementById("tiktokLabel"),
  tiktok: document.getElementById("tiktokUrl")
};

const previewName = document.getElementById("previewName");
const previewBio = document.getElementById("previewBio");
const avatarBox = document.getElementById("avatarBox");
const coverBox = document.getElementById("coverBox");
const linksContainer = document.getElementById("linksContainer");
const copyCodeBtn = document.getElementById("copyCodeBtn");
const saveDraftBtn = document.getElementById("saveDraftBtn");
const downloadPageBtn = document.getElementById("downloadPageBtn");
const addCustomLinkBtn = document.getElementById("addCustomLinkBtn");
const customLinksEditor = document.getElementById("customLinksEditor");
const draftStatus = document.getElementById("draftStatus");
const copyStatus = document.getElementById("copyStatus");
const imageUploads = {
  avatar: {
    input: document.getElementById("avatarUpload"),
    url: fields.avatar,
    status: document.getElementById("avatarUploadStatus")
  },
  cover: {
    input: document.getElementById("coverUpload"),
    url: fields.cover,
    status: document.getElementById("coverUploadStatus")
  }
};
const uploadedImages = { avatar: "", cover: "" };
const pendingImageReads = { avatar: null, cover: null };
const imageSelectionVersions = { avatar: 0, cover: 0 };
const waveformHTML = '<span class="waveform" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';
const DRAFT_STORAGE_KEY = "wirelink.artist-page.draft.v1";
let draftSaveTimer = null;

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
const customIconOptions = [
  ["website", "Website"],
  ["link", "Link"],
  ["music", "Music"],
  ["video", "Video"],
  ["camera", "Camera"],
  ["shop", "Shop"]
];
let customLinks = [];
let customLinkCounter = 0;
const MAX_CUSTOM_LINKS = 12;

function getPlatforms() {
  const builtInLinks = platformDefinitions.map(definition => ({
    label: fields[definition.labelKey].value.trim() || "Visit link",
    url: fields[definition.key].value.trim(),
    icon: platformIcons[definition.icon],
    waveform: definition.waveform
  }));
  const additionalLinks = customLinks.map(link => ({
    label: link.label.trim() || "Visit link",
    url: link.url.trim(),
    icon: platformIcons[link.icon],
    waveform: false
  }));
  return [...builtInLinks, ...additionalLinks].filter(item => item.url !== "");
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
    rowHeading.appendChild(title);

    const removeButton = document.createElement("button");
    removeButton.className = "remove-link-button";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove custom link ${index + 1}`);
    removeButton.addEventListener("click", () => {
      customLinks = customLinks.filter(link => link.id !== customLink.id);
      renderCustomLinkInputs();
      renderPreview();
      scheduleDraftSave();
    });
    rowHeading.appendChild(removeButton);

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
      scheduleDraftSave();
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
      scheduleDraftSave();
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
      scheduleDraftSave();
    });

    row.append(rowHeading, label, labelInput, urlLabel, urlInput, iconLabel, iconSelect);
    customLinksEditor.appendChild(row);
  });

  addCustomLinkBtn.disabled = customLinks.length >= MAX_CUSTOM_LINKS;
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

function renderPreview() {
  const nameVal = fields.name.value.trim() || "Artist Name";
  const bioVal = fields.bio.value.trim();
  const avatarVal = uploadedImages.avatar || fields.avatar.value.trim();
  const coverVal = uploadedImages.cover || fields.cover.value.trim();

  previewName.textContent = nameVal;
  previewBio.textContent = bioVal;

  if (avatarVal) {
    const image = document.createElement("img");
    image.src = avatarVal;
    image.alt = nameVal;
    avatarBox.replaceChildren(image);
  } else {
    const initials = nameVal
      .split(" ")
      .map(word => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    avatarBox.textContent = initials || "KB";
  }

  coverBox.replaceChildren();
  if (coverVal) {
    const image = document.createElement("img");
    image.src = coverVal;
    image.alt = "";
    coverBox.appendChild(image);
  }

  const activeLinks = getPlatforms();
  linksContainer.replaceChildren();

  if (activeLinks.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "empty-state";
    emptyState.textContent = "Add at least one destination to see your links here.";
    linksContainer.appendChild(emptyState);
    return;
  }

  activeLinks.forEach(link => {
    const anchor = document.createElement("a");
    anchor.className = "link-btn";
    anchor.href = link.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    const icon = document.createElement("span");
    icon.className = "platform-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = link.icon;
    const label = document.createElement("span");
    label.className = "btn-label";
    label.textContent = link.label;
    const content = document.createElement("span");
    content.className = "btn-content";
    if (link.waveform) {
      content.appendChild(createWaveform());
    }
    content.appendChild(label);
    anchor.append(icon, content);
    linksContainer.appendChild(anchor);
  });
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, character => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return entities[character];
  });
}

function readImageAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("The selected image could not be read."));
      }
    };
    reader.onerror = () => reject(reader.error || new Error("The selected image could not be read."));
    reader.readAsDataURL(file);
  });
}

async function handleImageUpload(key) {
  const imageUpload = imageUploads[key];
  const file = imageUpload.input.files[0];
  if (!file) return;

  const version = ++imageSelectionVersions[key];
  uploadedImages[key] = "";
  pendingImageReads[key] = null;

  if (!file.type.startsWith("image/")) {
    imageUpload.status.textContent = "Choose a valid image file.";
    imageUpload.input.value = "";
    renderPreview();
    scheduleDraftSave();
    return;
  }

  imageUpload.url.value = "";
  imageUpload.status.textContent = "Preparing image...";
  const readPromise = readImageAsDataURL(file);
  pendingImageReads[key] = readPromise;
  renderPreview();

  try {
    const dataURL = await readPromise;
    if (version !== imageSelectionVersions[key]) return;
    uploadedImages[key] = dataURL;
    imageUpload.status.textContent = `${file.name} is ready.`;
  } catch (error) {
    if (version === imageSelectionVersions[key]) {
      console.error(`Could not read the ${key} image.`, error);
      imageUpload.status.textContent = "Could not read this image. Try another file.";
      scheduleDraftSave();
    }
  } finally {
    if (version === imageSelectionVersions[key]) {
      pendingImageReads[key] = null;
      renderPreview();
      if (uploadedImages[key]) {
        scheduleDraftSave();
      }
    }
  }
}

function useImageURL(key) {
  const imageUpload = imageUploads[key];
  imageSelectionVersions[key] += 1;
  uploadedImages[key] = "";
  pendingImageReads[key] = null;
  imageUpload.input.value = "";
  imageUpload.status.textContent = imageUpload.url.value.trim()
    ? "Using this image URL."
    : "Upload an image or paste a direct image URL above.";
}

async function buildStandaloneHTML() {
  await Promise.all(
    Object.values(pendingImageReads)
      .filter(read => read !== null)
      .map(read => read.catch(() => null))
  );

  const nameVal = escapeHTML(fields.name.value.trim() || "Artist Name");
  const bioVal = escapeHTML(fields.bio.value.trim());
  const avatarVal = uploadedImages.avatar || fields.avatar.value.trim();
  const coverVal = uploadedImages.cover || fields.cover.value.trim();
  const initials = nameVal
    .split(" ")
    .map(word => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "KB";
  const avatarHTML = avatarVal
    ? `<img src="${escapeHTML(avatarVal)}" alt="${nameVal}" />`
    : initials;
  const coverHTML = coverVal
    ? `<img src="${escapeHTML(coverVal)}" alt="" />`
    : "";
  const linksHTML = getPlatforms()
    .map(
      link =>
        `      <a class="btn" href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer"><span class="platform-icon" aria-hidden="true">${link.icon}</span><span class="btn-content">${link.waveform ? waveformHTML : ""}<span class="btn-label">${escapeHTML(link.label)}</span></span></a>`
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${nameVal} — Official Links</title>
  <style>
    * { box-sizing: border-box; }
    body { min-height: 100vh; display: grid; place-items: center; margin: 0; padding: 32px 18px; background: radial-gradient(ellipse at 50% 12%, rgba(195,126,54,.2), transparent 36%), #101112; color: #f7f3ed; font-family: Arial, sans-serif; }
    .card { width: 100%; max-width: 420px; overflow: hidden; padding: 30px 26px 24px; border: 1px solid #39332c; border-radius: 24px; background: linear-gradient(160deg, #1d1b19, #111214 68%); box-shadow: 0 30px 80px rgba(0,0,0,.4); text-align: center; }
    .cover { position: relative; height: 130px; overflow: hidden; margin: -30px -26px 0; background: radial-gradient(ellipse at 50% 8%, rgba(195,126,54,.3), transparent 65%), #171513; }
    .cover::after { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.02), rgba(17,18,20,.78)); content: ""; }
    .cover img { display: block; width: 100%; height: 100%; object-fit: cover; }
    .avatar { position: relative; z-index: 1; width: 84px; height: 84px; display: grid; place-items: center; overflow: hidden; margin: -40px auto 17px; border: 1px solid #ffc16d; border-radius: 50%; background: linear-gradient(145deg, #f8c57d, #bb7937); color: #20170d; font-size: 25px; font-weight: bold; }
    .avatar img { width: 100%; height: 100%; object-fit: cover; }
    .eyebrow { margin: 0 0 8px; color: #f1a94e; font-size: 9px; font-weight: bold; letter-spacing: 2px; }
    h1 { margin: 0 0 8px; font-size: 25px; }
    .bio { margin: 0 auto 25px; color: #aaa7a1; font-size: 13px; line-height: 1.65; }
    .links { display: grid; gap: 11px; }
    .btn { position: relative; display: flex; align-items: center; justify-content: center; min-height: 49px; padding: 15px 40px; border: 1px solid rgba(238,230,219,.15); border-radius: 9px; background: rgba(255,255,255,.055); color: #f2eee8; text-decoration: none; font-size: 13px; font-weight: bold; transition: .16s ease; }
    .platform-icon { position: absolute; left: 15px; display: grid; width: 20px; height: 20px; place-items: center; }
    .platform-icon svg { display: block; width: 20px; height: 20px; }
    .btn-content { display: inline-flex; align-items: center; gap: 8px; }
    .waveform { display: inline-flex; align-items: center; justify-content: center; gap: 2px; width: 17px; height: 14px; color: #f1a94e; }
    .waveform i { display: block; width: 2px; border-radius: 2px; background: currentColor; animation: waveform-bounce .72s ease-in-out infinite; }
    .waveform i:nth-child(1) { height: 5px; animation-delay: -.55s; }
    .waveform i:nth-child(2) { height: 10px; animation-delay: -.35s; }
    .waveform i:nth-child(3) { height: 7px; animation-delay: -.15s; }
    .waveform i:nth-child(4) { height: 13px; animation-delay: -.45s; }
    .waveform i:nth-child(5) { height: 6px; animation-delay: -.25s; }
    @keyframes waveform-bounce { 0%, 100% { transform: scaleY(.55); opacity: .7; } 50% { transform: scaleY(1); opacity: 1; } }
    @media (prefers-reduced-motion: reduce) { .waveform i { animation: none; } }
    .btn:hover { transform: translateY(-2px); border-color: #f1a94e; background: rgba(241,169,78,.12); }
    footer { display: grid; gap: 6px; margin-top: 30px; color: #777672; }
    footer span { font-size: 8px; letter-spacing: 1.8px; }
    footer strong { color: #bbb5ac; font-size: 10px; letter-spacing: 1.6px; }
    footer i { color: #f1a94e; font-style: normal; }
  </style>
</head>
<body>
  <div class="card">
    <div class="cover">${coverHTML}</div>
    <div class="avatar">${avatarHTML}</div>
    <p class="eyebrow">OFFICIAL LINKS</p>
    <h1>${nameVal}</h1>
    <p class="bio">${bioVal}</p>
    <div class="links">
${linksHTML}
    </div>
    <footer><span>MADE FOR THE MUSIC</span><strong>KUBANSOUND <i>MEDIA</i></strong></footer>
  </div>
</body>
</html>`;
}

function restoreDraft() {
  let serializedDraft;
  try {
    serializedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
  } catch (error) {
    console.error("Could not access saved Wirelink drafts.", error);
    draftStatus.textContent = "Draft saving is unavailable in this browser.";
    return;
  }

  if (!serializedDraft) {
    draftStatus.textContent = "Edits autosave on this device.";
    return;
  }

  let draft;
  try {
    draft = JSON.parse(serializedDraft);
  } catch (error) {
    console.error("The saved Wirelink draft is not valid JSON.", error);
    draftStatus.textContent = "Saved draft could not be restored.";
    return;
  }

  if (!draft || draft.version !== 1 || !draft.values || typeof draft.values !== "object") {
    draftStatus.textContent = "Saved draft could not be restored.";
    return;
  }

  Object.entries(fields).forEach(([key, input]) => {
    if (typeof draft.values[key] === "string") {
      input.value = draft.values[key];
    }
  });

  if (Array.isArray(draft.customLinks)) {
    customLinks = draft.customLinks
      .filter(link => link && typeof link.label === "string" && typeof link.url === "string")
      .slice(0, MAX_CUSTOM_LINKS)
      .map(link => ({
        id: `draft-${++customLinkCounter}`,
        label: link.label,
        url: link.url,
        icon: customIconOptions.some(([icon]) => icon === link.icon) ? link.icon : "link"
      }));
  }

  if (draft.images && typeof draft.images.avatar === "string") {
    uploadedImages.avatar = draft.images.avatar;
  }
  if (draft.images && typeof draft.images.cover === "string") {
    uploadedImages.cover = draft.images.cover;
  }

  if (uploadedImages.avatar) {
    imageUploads.avatar.status.textContent = "Saved profile picture restored.";
  } else if (fields.avatar.value.trim()) {
    imageUploads.avatar.status.textContent = "Using this image URL.";
  }
  if (uploadedImages.cover) {
    imageUploads.cover.status.textContent = "Saved cover image restored.";
  } else if (fields.cover.value.trim()) {
    imageUploads.cover.status.textContent = "Using this image URL.";
  }
  draftStatus.textContent = "Saved draft restored from this browser.";
}

async function saveDraft() {
  clearTimeout(draftSaveTimer);
  try {
    await Promise.all(
      Object.values(pendingImageReads)
        .filter(read => read !== null)
        .map(read => read.catch(() => null))
    );

    const values = {};
    Object.entries(fields).forEach(([key, input]) => {
      values[key] = input.value;
    });

    const draft = {
      version: 1,
      values,
      images: uploadedImages,
      customLinks: customLinks.map(({ label, url, icon }) => ({ label, url, icon })),
      savedAt: new Date().toISOString()
    };
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    draftStatus.textContent = "Draft saved on this device.";
  } catch (error) {
    console.error("Could not save the Wirelink draft.", error);
    if (error && (error.name === "QuotaExceededError" || error.name === "NS_ERROR_DOM_QUOTA_REACHED")) {
      draftStatus.textContent = "Draft not saved: browser storage is full. Download your page to keep it.";
    } else {
      draftStatus.textContent = "Could not save this draft in the browser.";
    }
  }
}

function scheduleDraftSave() {
  clearTimeout(draftSaveTimer);
  draftStatus.textContent = "Saving draft...";
  draftSaveTimer = setTimeout(saveDraft, 500);
}

async function downloadStandaloneHTML() {
  const htmlOutput = await buildStandaloneHTML();
  const name = fields.name.value.trim().toLowerCase();
  const filename = name.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "artist-page";
  const pageBlob = new Blob([htmlOutput], { type: "text/html;charset=utf-8" });
  const pageURL = URL.createObjectURL(pageBlob);
  const downloadLink = document.createElement("a");
  downloadLink.href = pageURL;
  downloadLink.download = `wirelink-${filename}.html`;
  document.body.appendChild(downloadLink);
  downloadLink.click();
  downloadLink.remove();
  setTimeout(() => URL.revokeObjectURL(pageURL), 1000);
}

Object.entries(fields).forEach(([key, input]) => {
  input.addEventListener("input", () => {
    if (key === "avatar" || key === "cover") {
      useImageURL(key);
    }
    renderPreview();
    scheduleDraftSave();
  });
});

Object.keys(imageUploads).forEach(key => {
  imageUploads[key].input.addEventListener("change", () => handleImageUpload(key));
});

addCustomLinkBtn.addEventListener("click", () => {
  customLinks.push({
    id: `custom-${++customLinkCounter}`,
    label: "",
    url: "",
    icon: "link"
  });
  renderCustomLinkInputs();
  renderPreview();
  scheduleDraftSave();
});

saveDraftBtn.addEventListener("click", saveDraft);

copyCodeBtn.addEventListener("click", async () => {
  let htmlOutput;
  try {
    htmlOutput = await buildStandaloneHTML();
  } catch (error) {
    console.error("Could not prepare the Wirelink page HTML.", error);
    copyStatus.textContent = "Could not prepare the page HTML.";
    return;
  }

  try {
    await navigator.clipboard.writeText(htmlOutput);
    copyStatus.textContent = "Copied! Paste into any HTML file or Blogger/cPanel page.";
    setTimeout(() => {
      copyStatus.textContent = "";
    }, 4000);
  } catch (error) {
    console.error("Could not copy the Wirelink page HTML.", error);
    copyStatus.textContent = "Could not auto-copy. Check browser clipboard permissions.";
  }
});

downloadPageBtn.addEventListener("click", async () => {
  try {
    await downloadStandaloneHTML();
    copyStatus.textContent = "Downloaded. Upload the HTML to a host to publish it online.";
  } catch (error) {
    console.error("Could not create the Wirelink page download.", error);
    copyStatus.textContent = "Could not create the download. Try copying the HTML instead.";
  }
});

restoreDraft();
renderCustomLinkInputs();
renderPreview();