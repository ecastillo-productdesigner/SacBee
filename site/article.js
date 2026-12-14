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
