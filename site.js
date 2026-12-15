// Shared helpers for the hub, PYQ and Test pages
const SUBJECT_COLORS = {
  "History": "#e8590c", "Geography": "#2f9e44", "Society": "#d6336c", "Polity": "#1c7ed6",
  "International Relations": "#5f3dc4", "Economy": "#d4a017", "Ecology": "#0ca678",
  "Science": "#15aabf", "Internal Security": "#e03131",
  // CSAT topics
  "Reading comprehension": "#1c7ed6", "Logical & quantitative reasoning": "#2f9e44", "Number theory": "#e8590c",
  "Arithmetic & numeracy": "#d4a017", "Data sufficiency": "#5f3dc4", "Counting & combinatorics": "#d6336c",
  "Critical reasoning": "#15aabf", "Data interpretation": "#e03131", "Statement validity": "#0ca678",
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

const qid = q => `${q.c ? "c" : ""}${q.y}-${q.n}`;   // CSAT ids start with "c"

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
  const csat = typeof PAPER !== "undefined" && PAPER.id === "csat";
  const lines = Object.keys(all).filter(k => k.startsWith("c") === csat).sort((a, b) => {
    const [ya, na] = a.replace("c", "").split("-").map(Number), [yb, nb] = b.replace("c", "").split("-").map(Number);
    return ya - yb || na - nb;
  }).map(k => `  "${k}": "${all[k]}",`);
  return "const PYQ_ANSWERS = {\n" + lines.join("\n") + "\n};\n";
}

const colorOf = q => SUBJECT_COLORS[q.s] || "#3a4358";
const esc = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

// PW book data for a GS question: sub-topic, explanation, hint (1995-2015 questions carry theirs inline)
const pwFor = q => (typeof PYQ_PW !== "undefined" && PYQ_PW[qid(q)]) || (q.e ? { s: q.t[0], e: q.e, h: q.h } : {});
const subOf = q => pwFor(q).s || "";
// The question's own topic chips, then the sub-topic chip (old questions have only the sub-topic)
const chipsFor = q => {
  const p = pwFor(q), sub = p.s ? `<span class="chip sub"${p.i ? ' title="Matched to the closest book topic"' : ""}>${esc(p.s)}${p.i ? " ~" : ""}</span>` : "";
  return (q.e ? "" : q.t.map((t, i) => `<span class="chip${i ? "" : " main"}">${esc(t)}</span>`).join("")) + sub;
};
// Explanation from the PW book, with its hint and extra-edge notes; the site key stays authoritative, so say when the book differs
function explainHtml(q, ans) {
  const p = pwFor(q);
  if (!p.e && !p.h) return "";
  const diff = p.k && ans && ans !== "x" && !ans.includes(p.k) ? `<p class="warn">The PW book gives (${p.k}) for this question; the site key says ${keyText(ans)}.</p>` : "";
  const part = (label, t) => t ? `<p><b>${label}</b> ${esc(t)}</p>` : "";
  return `<div class="expl">${diff}${part("Explanation:", p.e)}${part("Super hint:", p.h)}${part("Extra edge:", p.x)}<span class="muted">Source: PW OnlyIAS 32 Years PYQs</span></div>`;
}

// "cd" in a key means UPSC accepted either
const keyText = ans => `(${ans.split("").join(" or ")})`;

// Question body: text, any "| a | b |" tables in it, and the figure cropped from the paper
function body(q) {
  const html = esc(q.q).replace(/(?:^\|.*\|[ \t]*(?:\n|$))+/gm, block => {
    const rows = block.trim().split("\n").filter(r => !/^\|[\s:|-]+\|\s*$/.test(r))
      .map(r => r.trim().slice(1, -1).split("|").map(c => c.trim()));
    return `<div class="qt"><table>` + rows.map((r, i) =>
      "<tr>" + r.map(c => i ? `<td>${c}</td>` : `<th>${c}</th>`).join("") + "</tr>").join("") + "</table></div>";
  });
  return `<div class="text">${html}</div>` + (q.img ? `<img class="fig" src="${q.img}" alt="Figure from the question paper" loading="lazy">` : "");
}
