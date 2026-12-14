const conversationKey = "sacbee:conversation:318465131";
const state = { feedback: "", following: false, notifications: false, signedIn: true, comments: [] };

try {
  const saved = JSON.parse(localStorage.getItem(conversationKey));
  if (saved) {
    state.feedback = ["more", "less"].includes(saved.feedback) ? saved.feedback : "";
    state.following = saved.following === true;
    state.notifications = saved.notifications === true;
    state.signedIn = saved.signedIn !== false;
    state.comments = Array.isArray(saved.comments) ? saved.comments.filter(comment => typeof comment === "string") : [];
  }
} catch {
  // Start with the default preview when storage is unavailable.
}

function saveConversation() {
  try {
    localStorage.setItem(conversationKey, JSON.stringify(state));
  } catch {
    // Controls still work for the current page.
  }
}

const feedbackButtons = document.querySelectorAll("[data-feedback]");
const feedbackStatus = document.querySelector("#feedback-status");

function renderFeedback() {
  for (const button of feedbackButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.feedback === state.feedback));
  }
}

for (const button of feedbackButtons) {
  button.addEventListener("click", () => {
    state.feedback = state.feedback === button.dataset.feedback ? "" : button.dataset.feedback;
    saveConversation();
    renderFeedback();
    feedbackStatus.textContent = state.feedback ? "Feedback saved locally." : "Feedback cleared.";
  });
}
renderFeedback();

const follow = document.querySelector("#conversation-follow");
const account = document.querySelector("#conversation-account");
const composer = document.querySelector("#comment-composer");
const signedOut = document.querySelector("#conversation-signed-out");
const commentInput = document.querySelector("#comment-input");
const submit = document.querySelector("#comment-submit");
const comments = document.querySelector("#local-comments");
const empty = document.querySelector("#comments-empty");
const sort = document.querySelector("#comment-sort");
const notifications = document.querySelector("#conversation-notifications");
const status = document.querySelector("#conversation-status");

function renderFollow() {
  follow.setAttribute("aria-pressed", String(state.following));
  follow.textContent = state.following ? "Following" : "Follow";
}

function renderAccount() {
  account.textContent = state.signedIn ? "Sign out" : "Sign in";
  composer.hidden = !state.signedIn;
  signedOut.hidden = state.signedIn;
}

function showComment(text) {
  const item = document.createElement("li");
  const name = document.createElement("strong");
  const body = document.createElement("p");
  name.textContent = "EfrenCast";
  body.textContent = text;
  item.append(name, body);
  comments.append(item);
}

function renderComments() {
  const ordered = sort.value === "oldest" ? state.comments : state.comments.slice().reverse();
  comments.replaceChildren();
  for (const comment of ordered) showComment(comment);
  comments.hidden = ordered.length === 0;
  empty.hidden = !comments.hidden;
  commentInput.placeholder = comments.hidden
    ? "Start the conversation, EfrenCast"
    : "Join the conversation, EfrenCast";
}

function renderNotifications() {
  notifications.setAttribute("aria-pressed", String(state.notifications));
}

follow.addEventListener("click", () => {
  state.following = !state.following;
  saveConversation();
  renderFollow();
});
account.addEventListener("click", () => {
  state.signedIn = !state.signedIn;
  saveConversation();
  renderAccount();
});
document.querySelector("#start-conversation").addEventListener("click", () => {
  if (state.signedIn) {
    commentInput.focus();
  } else {
    account.focus();
  }
});
sort.addEventListener("change", renderComments);
notifications.addEventListener("click", () => {
  state.notifications = !state.notifications;
  saveConversation();
  renderNotifications();
  status.textContent = state.notifications ? "Conversation notifications on in this preview." : "Conversation notifications off in this preview.";
});
commentInput.addEventListener("input", () => {
  submit.hidden = !commentInput.value.trim();
});
composer.addEventListener("submit", event => {
  event.preventDefault();
  const message = commentInput.value.trim();
  if (!state.signedIn || !message) return;

  state.comments.push(message);
  saveConversation();
  renderComments();
  commentInput.value = "";
  submit.hidden = true;
  status.textContent = "Comment added to this local preview.";
  commentInput.focus();
});

renderFollow();
renderAccount();
renderNotifications();
renderComments();
