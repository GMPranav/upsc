// Shared helpers for the hub, PYQ and Test pages
const SUBJECT_COLORS = {
  "History": "#e8590c", "Geography": "#2f9e44", "Society": "#d6336c", "Polity": "#1c7ed6",
  "International Relations": "#5f3dc4", "Economy": "#d4a017", "Ecology": "#0ca678",
  "Science": "#15aabf", "Internal Security": "#e03131",
};
const LETTERS = ["a", "b", "c", "d"];

function topbar(current, title) {
  const items = [["index.html", "Home"], ["mains.html", "Mains map"], ["prelims.html", "Prelims map"],
    ["csat.html", "CSAT map"], ["pyq.html", "PYQ"], ["test.html", "Test"]];
  const h = document.createElement("header");
  h.className = "top";
  h.innerHTML = `<h1>${title}</h1><nav class="tabs">` +
    items.map(([href, label]) => `<a href="${href}"${href === current ? ' class="current"' : ""}>${label}</a>`).join("") +
    "</nav>";
  document.body.prepend(h);
}

const store = {
  get(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key)); return v === null ? fallback : v; }
    catch { return fallback; }
  },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage full or blocked */ } },
};

const qid = q => `${q.y}-${q.n}`;

// Correct answers: pyq-answers.js, plus any you set on these pages (kept in this browser only)
function answerFor(q) {
  const mine = store.get("upsc_key", {});
  return mine[qid(q)] || (typeof PYQ_ANSWERS !== "undefined" && PYQ_ANSWERS[qid(q)]) || "";
}
function setAnswer(q, letter) {
  const mine = store.get("upsc_key", {});
  if (letter) mine[qid(q)] = letter; else delete mine[qid(q)];
  store.set("upsc_key", mine);
}
function keyAsText() {
  const all = { ...(typeof PYQ_ANSWERS !== "undefined" ? PYQ_ANSWERS : {}), ...store.get("upsc_key", {}) };
  const lines = Object.keys(all).sort((a, b) => {
    const [ya, na] = a.split("-").map(Number), [yb, nb] = b.split("-").map(Number);
    return ya - yb || na - nb;
  }).map(k => `  "${k}": "${all[k]}",`);
  return "const PYQ_ANSWERS = {\n" + lines.join("\n") + "\n};\n";
}

const colorOf = q => SUBJECT_COLORS[q.s] || "#3a4358";
const esc = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
