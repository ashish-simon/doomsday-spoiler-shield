# doomsday-spoiler-shield

# 🛡️ Spoiler Shield for YouTube

A lightweight Manifest V3 browser extension that automatically **blurs** or **hides** spoiler videos from your YouTube feed with a single toggle—built to keep your feed clean ahead of major releases like *Avengers: Doomsday*.

![Platform](https://img.shields.io/badge/Platform-Chrome%20%7C%20Edge%20%7C%20Brave%20%7C%20Kiwi-blue)
![Manifest](https://img.shields.io/badge/Manifest-V3-green)
![Privacy](https://img.shields.io/badge/Privacy-100%25%20Local-success)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

<!-- Optional: Replace with a real screenshot or GIF of the blur overlay in action -->
<!-- ![Spoiler Shield Demo](assets/demo.gif) -->

---

## ✨ Features

* **One-Click Master Toggle:** Turn protection ON or OFF anytime from the extension popup.
* **Blur + Click-to-Reveal Mode:** Non-destructively blurs matching thumbnails and titles with a **"Reveal Video"** button so you can peek at a specific video without turning off your shield.
* **Hide Completely Mode:** Switch off Blur Mode to remove matching video cards from your feed entirely.
* **Custom Keyword & Channel Manager:** Add or remove keywords, phrases, or channel names directly in the popup—no code edits required.
* **Live Blocked Counter Badge:** Displays the number of filtered videos on the extension toolbar icon in real time.
* **Full YouTube SPA Support:** Works across Home, Search, Subscriptions, Sidebar, and Shorts using `MutationObserver` and YouTube navigation events (`yt-navigate-finish`).
* **Local-Only & Private:** All settings and keywords are stored locally in `chrome.storage.local`. Zero external servers, tracking, or analytics.

---

## 🚀 Installation (Unpacked / Developer Mode)

1. Download **`spoiler-shield.zip`** from the [Releases](../../releases) page (or clone this repository).
2. Unzip the folder to a permanent location on your computer.
3. Open your browser's extensions page:
   * **Chrome:** `chrome://extensions`
   * **Edge:** `edge://extensions`
   * **Brave:** `brave://extensions`
4. Enable **Developer mode** (toggle in the top-right corner).
5. Click **Load unpacked** and select the unzipped `spoiler-shield` folder.
6. Pin the extension icon to your toolbar, open YouTube, and flip **Spoiler Shield ON**.

### 📱 Android Mobile Browser Support
You can run the exact same extension on **`m.youtube.com`** using an extension-capable Android browser (such as **Kiwi Browser** or **Lemur Browser**):
1. Add `"https://m.youtube.com/*"` to `content_scripts.matches` in `manifest.json` (if not already included).
2. Open **Menu → Extensions → Developer mode → `+ (from .zip/.crx/.user.js)`**.
3. Select `spoiler-shield.zip`.

---

## 🛠️ Project Structure

```text
spoiler-shield/
├── manifest.json     # Extension configuration (Manifest V3)
├── background.js     # Service worker for toolbar badge counter
├── content.js        # Real-time DOM scanner, blur overlay & SPA listeners
├── styles.css        # Blur filter and reveal button styling
├── popup.html        # Toggle UI and keyword manager interface
└── popup.js          # Storage sync and dynamic tag list logic
