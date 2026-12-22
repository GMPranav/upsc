// Shared helpers for the hub, PYQ and Test pages
const SUBJECT_COLORS = {
  "History": "#e8590c", "Geography": "#2f9e44", "Society": "#d6336c", "Polity": "#1c7ed6",
  "International Relations": "#5f3dc4", "Economy": "#d4a017", "Ecology": "#0ca678",
  "Science": "#15aabf", "Internal Security": "#e03131",
  // CSAT units
  "Quant": "#e8590c", "Logical Reasoning": "#2f9e44", "Reading Comprehension": "#1c7ed6", "General Knowledge": "#868e96",
  // CSAT topics (old)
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

// Imported data for a GS question: sub-topic, explanation, hint (1995-2015 questions carry theirs inline)
const pwFor = q => (typeof PYQ_PW !== "undefined" && PYQ_PW[qid(q)]) || (q.e ? { s: q.b || q.t[0], e: q.e, h: q.h } : {});
const subOf = q => pwFor(q).s || "";
const subsOf = q => [subOf(q), ...(q.bx || [])].filter(Boolean);      // a few book questions sit under two sub-topics
// The question's own topic chips, then the sub-topic chip (old questions have only the sub-topic)
const chipsFor = q => {
  const p = pwFor(q), sub = p.s ? `<span class="chip sub"${p.i ? ' title="Matched to the closest book topic"' : ""}>${esc(p.s)}${p.i ? " ~" : ""}</span>` : "";
  return (q.t.map((t, i) => `<span class="chip${i ? "" : " main"}">${esc(t)}</span>`).join("")) + sub;
};
// Imported explanation, with its hint and extra-edge notes; the site key stays authoritative, so say when the book differs
// Break an explanation into readable pieces: per-statement points with a tick/cross, paragraphs, an answer line
function fmtExpl(t) {
  let text = esc(t).trim(), ans = "";
  const am = text.match(/\s*\b(Answer:\s.*)$/s);
  if (am) { ans = am[1]; text = text.slice(0, am.index).trim(); }
  const pts = text.split(/(?<=[.;:)])\s+(?=(?:Statements?|Assumptions?|Inferences?|Conclusions?|Arguments?|Courses? of action|Option|Options)\s+(?:\d|[IVX]+\b|\([a-d1-4]\)))/);
  let html = "";
  const mark = s => s.replace(/^((?:Statements?|Assumptions?|Inferences?|Conclusions?|Arguments?|Courses? of action|Options?)\s+(?:\d[\d, and&-]*|[IVX]+\b|\([a-d1-4]\)))/, "<b>$1</b>");
  // the verdict is the opening clause only ("Statement 1 is incorrect: ..."), never the reasoning that follows it
  const tone = s => {
    const head = s.split(/[:.;]/)[0].slice(0, 110);
    if (/\b(is|are|was|were)\s+(not\s+(correct|true|valid|right|implied)|incorrect|false|wrong|invalid|incorrectly)|\b(does|do|cannot|can't)\s*(not)?\s+(hold|follow)|\btoo (strong|extreme)|\bis out\b|\bcontradict|\bnot (a )?(valid|correct|implied|true)/i.test(head)) return "no";
    if (/\b(is|are|was|were)\s+(correct|true|valid|right|implied|accurate)|\bholds\b|\bfollows\b|\bis (the )?(answer|best|right)/i.test(head)) return "yes";
    return "";
  };
  if (pts.length > 1) {
    html += pts.map((s, i) => {
      if (i === 0 && !/^(Statements?|Assumptions?|Inferences?|Conclusions?|Arguments?|Courses? of action|Options?)\s/.test(s)) return `<p>${s}</p>`;
      const k = tone(s);
      return `<div class="pt ${k}"><span class="mk">${k === "yes" ? "✓" : k === "no" ? "✗" : "•"}</span><span>${mark(s)}</span></div>`;
    }).join("");
  } else {
    const sents = text.split(/(?<=[.!?])\s+(?=[A-Z(])/);
    if (sents.length > 3) for (let i = 0; i < sents.length; i += 2) html += `<p>${sents.slice(i, i + 2).join(" ")}</p>`;
    else html += `<p>${text}</p>`;
  }
  if (ans) html += `<div class="ans">${ans.replace(/^Answer:/, "<b>Answer:</b>")}</div>`;
  return html;
}

function explainHtml(q, ans) {
  const p = pwFor(q);
  if (!p.e && !p.h) return "";
  const diff = p.k && ans && ans !== "x" && !ans.includes(p.k) ? `<p class="warn">A second source gives (${p.k}) for this question; the site key says ${keyText(ans)}.</p>` : "";
  const sect = (cls, label, t) => t ? `<div class="sec ${cls}"><div class="lbl">${label}</div>${fmtExpl(t)}</div>` : "";
  return `<div class="expl">${diff}${sect("e", "Explanation", p.e)}${sect("h", "💡 Super hint", p.h)}${sect("x", "⚡ Extra edge", p.x)}${p.w ? `<span class="muted">Explanation written for this site</span>` : ""}</div>`;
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
