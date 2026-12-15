const saveButton = document.querySelector("#save-story");
const saveLabel = document.querySelector("#save-label");
const saveStatus = document.querySelector("#save-status");
const storageKey = "sacbee:saved:318465131";

let saved = false;

try {
  saved = localStorage.getItem(storageKey) === "true";
} catch {
  // The save control still works for this tab when browser storage is unavailable.
}

function showSavedState() {
  saveButton.setAttribute("aria-pressed", String(saved));
  saveLabel.textContent = saved ? "Saved" : "Save";
}

showSavedState();

saveButton.addEventListener("click", () => {
  saved = !saved;
  try {
    localStorage.setItem(storageKey, String(saved));
  } catch {
    // Keep the current state in memory.
  }
  showSavedState();
  saveStatus.textContent = saved ? "Story saved." : "Story removed from saved stories.";
});

const shareButton = document.querySelector("#share-story");
const dialog = document.querySelector("#share-dialog");
const shareUrl = document.querySelector("#share-url");
const copyButton = document.querySelector("#copy-link");
const copyStatus = document.querySelector("#copy-status");

shareUrl.value = document.querySelector("#original-story").href;

shareButton.addEventListener("click", () => {
  copyStatus.textContent = "";
  copyButton.textContent = "Copy link";
  dialog.showModal();
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(shareUrl.value);
    copyButton.textContent = "Copied";
    copyStatus.textContent = "Article link copied.";
  } catch {
    shareUrl.focus();
    shareUrl.select();
    copyStatus.textContent = "Link selected. Use your device’s copy command.";
  }
});

dialog.addEventListener("close", () => shareButton.focus());

const articleVersionMenu = document.querySelector("#article-version-menu");
const leadPhoto = document.querySelector("#lead-photo");
const listenPlayer = document.querySelector("#listen-player");
const readFullArticle = document.querySelector("#read-full-article");
const quickTake = document.querySelector("#quick-take");
const quickTakeHeader = quickTake.querySelector(".quick-take-header");
const subscriptionOffer = document.querySelector("#subscription-offer");
const subscriptionTeaser = document.querySelector("#subscription-teaser");
const unlockButton = document.querySelector("#subscription-unlock");
const articleBody = document.querySelector("#article-body");
const articleEnding = document.querySelector("#article-ending");
const articleStart = document.querySelector("#story-paragraph-1");

const secondParagraph = document.querySelector("#story-paragraph-2").textContent;
const teaserContinuation = document.querySelector("#story-paragraph-3").textContent.trim().split(/\s+/).slice(0, 16).join(" ");
for (const text of [articleStart.textContent, `${secondParagraph} ${teaserContinuation}…`]) {
  const excerpt = document.createElement("p");
  excerpt.textContent = text;
  subscriptionTeaser.append(excerpt);
}

articleVersionMenu.addEventListener("change", (event) => {
  const version = event.target.value;
  const showReadLink = version === "3" || version === "4";
  const readLinkContainer = version === "4" ? quickTake : quickTakeHeader;
  readLinkContainer.append(readFullArticle);
  leadPhoto.hidden = version !== "1";
  listenPlayer.hidden = showReadLink;
  readFullArticle.hidden = !showReadLink;
  if (showReadLink) {
    listenPlayer.dispatchEvent(new Event("stop-listening"));
  } else {
    subscriptionTeaser.hidden = true;
  }
});

readFullArticle.addEventListener("click", () => {
  if (!subscriptionOffer.hidden) subscriptionTeaser.hidden = false;
});

unlockButton.addEventListener("click", () => {
  articleBody.hidden = false;
  articleEnding.hidden = false;
  subscriptionOffer.hidden = true;
  readFullArticle.href = "#story-paragraph-1";
  articleStart.focus({ preventScroll: true });
  articleStart.scrollIntoView({ block: "start" });
}, { once: true });

for (const closeButton of document.querySelectorAll(".close-ad")) {
  closeButton.addEventListener("click", () => {
    closeButton.closest(".ad-band").hidden = true;
  });
}

const cookieButton = document.querySelector("#footer-cookies");
const cookiePreferences = document.querySelector("#cookie-preferences");
cookieButton.addEventListener("click", () => cookiePreferences.showModal());
cookiePreferences.addEventListener("close", () => cookieButton.focus());
