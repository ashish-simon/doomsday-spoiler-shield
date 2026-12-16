const DEFAULT_KEYWORDS = [
  "avengers doomsday",
  "doomsday",
  "doctor doom",
  "dr doom",
  "robert downey",
  "rdj doom",
  "secret wars",
  "russo brothers",
  "post credit",
  "leaked trailer"
];

const toggleShield = document.getElementById("toggleShield");
const blurMode = document.getElementById("blurMode");
const keywordInput = document.getElementById("keywordInput");
const addBtn = document.getElementById("addBtn");
const tagList = document.getElementById("tagList");

let keywords = [];

function renderTags() {
  tagList.innerHTML = "";
  keywords.forEach((word, index) => {
    const tag = document.createElement("div");
    tag.className = "tag";
    tag.innerHTML = `${word} <span data-index="${index}">&times;</span>`;
    tagList.appendChild(tag);
  });
}

// Initialize saved settings
chrome.storage.local.get(["shieldEnabled", "blurMode", "keywords"], (res) => {
  toggleShield.checked = Boolean(res.shieldEnabled);
  blurMode.checked = res.blurMode !== undefined ? Boolean(res.blurMode) : true;
  keywords = Array.isArray(res.keywords) && res.keywords.length > 0 ? res.keywords : DEFAULT_KEYWORDS;

  if (!res.keywords) {
    chrome.storage.local.set({ keywords });
  }
  renderTags();
});

toggleShield.addEventListener("change", () => {
  chrome.storage.local.set({ shieldEnabled: toggleShield.checked });
});

blurMode.addEventListener("change", () => {
  chrome.storage.local.set({ blurMode: blurMode.checked });
});

function addKeyword() {
  const val = keywordInput.value.trim().toLowerCase();
  if (val && !keywords.includes(val)) {
    keywords.push(val);
    chrome.storage.local.set({ keywords }, renderTags);
  }
  keywordInput.value = "";
}

addBtn.addEventListener("click", addKeyword);
keywordInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addKeyword();
});

tagList.addEventListener("click", (e) => {
  if (e.target.tagName === "SPAN") {
    const idx = Number(e.target.dataset.index);
    keywords.splice(idx, 1);
    chrome.storage.local.set({ keywords }, renderTags);
  }
});