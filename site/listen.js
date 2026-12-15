const player = document.querySelector("#listen-player");
const articleBodyForAudio = document.querySelector("#article-body");
const narration = document.querySelectorAll("[data-narration], [data-preview-narration]");

if ("speechSynthesis" in window && narration.length) {
  const speech = window.speechSynthesis;
  const toggle = player.querySelector("[data-listen-toggle]");
  const label = toggle.querySelector("[data-listen-label]");
  const stop = player.querySelector("[data-listen-stop]");
  const status = player.querySelector("[role=status]");
  let paragraphs = [];
  let playingPreview = false;
  let current = null;

  function reset(message = "") {
    current = null;
    label.textContent = "Listen to this article";
    stop.hidden = true;
    status.textContent = message;
  }

  function speakParagraph(index) {
    const utterance = new SpeechSynthesisUtterance(paragraphs[index]);
    utterance.lang = document.documentElement.lang || "en";
    current = utterance;
    utterance.onend = () => {
      if (current !== utterance) return;
      if (index + 1 < paragraphs.length) {
        speakParagraph(index + 1);
      } else {
        reset(playingPreview ? "Preview finished." : "Article finished.");
      }
    };
    utterance.onerror = () => {
      if (current === utterance) reset("Audio is unavailable in this browser.");
    };
    speech.speak(utterance);
  }

  player.hidden = false;
  toggle.addEventListener("click", () => {
    if (!current) {
      playingPreview = articleBodyForAudio.hidden;
      paragraphs = Array.from(narration)
        .filter((element) => playingPreview ? !element.closest("[hidden]") : element.hasAttribute("data-narration"))
        .map((element) => element.textContent.trim());
      label.textContent = "Pause article";
      stop.hidden = false;
      status.textContent = "";
      speakParagraph(0);
    } else if (speech.paused) {
      speech.resume();
      label.textContent = "Pause article";
    } else {
      speech.pause();
      label.textContent = "Resume article";
    }
  });
  function stopListening() {
    if (!current) return;
    reset("Playback stopped.");
    speech.cancel();
  }

  player.addEventListener("stop-listening", stopListening);
  stop.addEventListener("click", () => {
    stopListening();
    toggle.focus();
  });
  window.addEventListener("pagehide", () => {
    if (current) speech.cancel();
  });
} else {
  const toggle = player.querySelector("[data-listen-toggle]");
  toggle.disabled = true;
  player.querySelector("[role=status]").textContent = "Audio is unavailable in this browser.";
}
