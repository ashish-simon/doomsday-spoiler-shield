let shieldActive = false;
let useBlurMode = true;
let activeKeywords = [];

function normalizeText(str) {
  return (str || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getCardText(card) {
  const visibleText = card.innerText || card.textContent || "";
  const titleEl = card.querySelector("#video-title, a#video-title-link, h3, [aria-label]");
  const ariaLabel = titleEl ? (titleEl.getAttribute("aria-label") || titleEl.getAttribute("title") || "") : "";
  return normalizeText(`${visibleText} ${ariaLabel}`);
}

function clearProtection(wrapper) {
  wrapper.style.display = "";
  wrapper.classList.remove("spoiler-shield-wrapper", "spoiler-shield-blurred");
  const overlay = wrapper.querySelector(".spoiler-shield-overlay");
  if (overlay) overlay.remove();
}

function applyBlur(wrapper, matchedWord) {
  if (wrapper.dataset.userRevealed === "true") return;

  wrapper.style.display = "";
  wrapper.classList.add("spoiler-shield-wrapper", "spoiler-shield-blurred");

  if (!wrapper.querySelector(".spoiler-shield-overlay")) {
    const overlay = document.createElement("div");
    overlay.className = "spoiler-shield-overlay";

    const badge = document.createElement("div");
    badge.className = "spoiler-shield-badge";
    badge.textContent = `Spoiler Shield (${matchedWord})`;

    const btn = document.createElement("button");
    btn.className = "spoiler-shield-reveal-btn";
    btn.textContent = "Reveal Video";
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      wrapper.dataset.userRevealed = "true";
      clearProtection(wrapper);
    });

    overlay.appendChild(badge);
    overlay.appendChild(btn);
    wrapper.appendChild(overlay);
  }
}

function filterVideos() {
  const selectors = [
    "ytd-rich-item-renderer",
    "ytd-video-renderer",
    "ytd-compact-video-renderer",
    "ytd-grid-video-renderer",
    "ytd-reel-item-renderer",
    "ytm-shorts-lockup-view-model",
    "ytm-shorts-lockup-view-model-v2",
    "yt-lockup-view-model"
  ].join(", ");

  const videoCards = document.querySelectorAll(selectors);
  const seenWrappers = new Set();
  let blockedCount = 0;

  videoCards.forEach((card) => {
    const wrapper = card.closest("ytd-rich-item-renderer, ytd-video-renderer, ytd-compact-video-renderer") || card;
    if (seenWrappers.has(wrapper)) return;
    seenWrappers.add(wrapper);

    if (!shieldActive) {
      delete wrapper.dataset.userRevealed;
      clearProtection(wrapper);
      return;
    }

    const combinedText = getCardText(wrapper);
    if (!combinedText) return;

    const matchedWord = activeKeywords.find((kw) =>
      combinedText.includes(normalizeText(kw))
    );

    if (matchedWord) {
      blockedCount++;
      if (useBlurMode) {
        applyBlur(wrapper, matchedWord);
      } else {
        clearProtection(wrapper);
        wrapper.style.display = "none";
      }
    } else {
      clearProtection(wrapper);
    }
  });

  // Update toolbar badge count
  chrome.runtime.sendMessage({ type: "UPDATE_BADGE", count: shieldActive ? blockedCount : 0 });
}

// Initial load
chrome.storage.local.get(["shieldEnabled", "blurMode", "keywords"], (res) => {
  shieldActive = Boolean(res.shieldEnabled);
  useBlurMode = res.blurMode !== undefined ? Boolean(res.blurMode) : true;
  activeKeywords = Array.isArray(res.keywords) ? res.keywords : [];
  filterVideos();
});

// Listen for setting updates in real time
chrome.storage.onChanged.addListener((changes) => {
  if (changes.shieldEnabled) shieldActive = changes.shieldEnabled.newValue;
  if (changes.blurMode) useBlurMode = changes.blurMode.newValue;
  if (changes.keywords) activeKeywords = changes.keywords.newValue || [];
  filterVideos();
});

const observer = new MutationObserver(() => {
  if (shieldActive) filterVideos();
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
  characterData: true
});

window.addEventListener("yt-navigate-finish", () => {
  if (shieldActive) filterVideos();
});