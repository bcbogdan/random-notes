const entry = document.querySelector("#entry");
const ready = document.querySelector("#ready");
const result = document.querySelector("#result");
const action = document.querySelector("#action");
const inbox = document.querySelector("#inbox");
const toggle = document.querySelector("#toggle");
const notes = document.querySelector("#notes");

function showFocus() {
  const active = document.hasFocus() && document.activeElement === entry;
  ready.classList.toggle("active", active);
  ready.textContent = active ? "Ready to type" : "Click the editor to type";
}

for (const event of ["focus", "blur"]) {
  window.addEventListener(event, showFocus, true);
}
entry.focus();
showFocus();

function webAddress(text) {
  const value = text.trim();
  if (/\s/.test(value) || !/^https?:\/\//i.test(value) || !URL.canParse(value)) return null;
  return new URL(value).href;
}

entry.addEventListener("input", () => {
  action.textContent = webAddress(entry.value) ? "open link" : "save note";
  result.textContent = "";
});

async function save() {
  const text = entry.value;
  if (!text.trim() || entry.readOnly) return;
  entry.readOnly = true;
  try {
    await chrome.storage.local.set({ [crypto.randomUUID()]: { text, created: Date.now() } });
    entry.value = "";
    action.textContent = "save note";
    result.textContent = "Saved in this profile.";
  } catch {
    result.textContent = "Couldn’t save. Copy your note before closing this tab.";
  } finally {
    entry.readOnly = false;
    entry.focus();
  }
}

entry.addEventListener("keydown", async (event) => {
  if (event.key !== "Enter" || event.isComposing || event.keyCode === 229) return;
  event.preventDefault();
  if (event.repeat || entry.readOnly || !entry.value.trim()) return;
  const url = webAddress(entry.value);
  if (event.shiftKey) {
    try {
      await chrome.search.query({ text: entry.value, disposition: "CURRENT_TAB" });
    } catch {
      result.textContent = "Couldn’t start a web search.";
    }
  } else if (url) {
    location.assign(url);
  } else {
    await save();
  }
});
document.querySelector("#save").addEventListener("click", save);

async function renderNotes() {
  if (inbox.hidden) return;
  const saved = Object.values(await chrome.storage.local.get(null));
  const rows = saved.sort((a, b) => b.created - a.created).map(({ text }) => {
    const row = document.createElement("li");
    row.textContent = text;
    return row;
  });
  notes.replaceChildren(...rows);
  if (!rows.length) notes.textContent = "No notes yet.";
}

chrome.storage.local.onChanged.addListener(renderNotes);
toggle.addEventListener("click", () => {
  inbox.hidden = !inbox.hidden;
  toggle.setAttribute("aria-expanded", String(!inbox.hidden));
  toggle.textContent = inbox.hidden ? "Open notes" : "Hide notes";
  if (inbox.hidden) entry.focus();
  else renderNotes();
});
