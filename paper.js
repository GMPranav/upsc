// Which Prelims paper the PYQ and Test pages are showing (?paper=csat), and its rules.
// Loads that paper's questions and answer key, so include this before site.js.
const PAPER = new URLSearchParams(location.search).get("paper") === "csat" ? {
  id: "csat", name: "CSAT (Paper II)", short: "CSAT",
  data: "csat-pyq-data.js", key: "csat-answers.js", extra: "csat-pw.js", keyFile: "csat-answers.js",
  marks: 2.5, negative: 2.5 / 3, minutes: 1.5, sizes: [80, 40, 20, 10], full: 80,
  qualify: 0.33, testStore: "upsc_test_csat", seenStore: "upsc_seen_csat",
} : {
  id: "gs", name: "GS Paper I", short: "GS Paper I",
  data: "pyq-data.js", key: "pyq-answers.js", extra: "pyq-pw.js", more: "pyq-old.js", moreVar: "PYQ_OLD", moreLabel: "Include 1995–2015", keyFile: "pyq-answers.js",
  marks: 2, negative: 0.66, minutes: 1.2, sizes: [100, 50, 25, 10], full: 100,
  qualify: 0, testStore: "upsc_test", seenStore: "upsc_seen",
};
document.write(`<script src="${PAPER.data}"><\/script><script src="${PAPER.key}"><\/script>` + (PAPER.extra ? `<script src="${PAPER.extra}"><\/script>` : ""));

// "GS Paper I | CSAT" switch shown at the top of a page
const paperSwitch = page => `<nav class="tabs papers">` +
  [["gs", "GS Paper I", page], ["csat", "CSAT", page + "?paper=csat"]]
    .map(([id, label, href]) => `<a href="${href}"${id === PAPER.id ? ' class="current"' : ""}>${label}</a>`).join("") + "</nav>";
