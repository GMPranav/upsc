// Radial mind-map of SYLLABUS (data.js). No external libraries.
const svg = document.getElementById("map");
const viewport = document.getElementById("viewport");

// Rings, from the centre outwards. A page can leave out "Paper" (see SYLLABUS.levels).
const LEVELS = SYLLABUS.levels || ["Paper", "Subject", "Topic", "Sub-Topic"];
const HAS_PAPER = LEVELS[0] === "Paper";
const SUBJECT = LEVELS.indexOf("Subject") + 1; // depth of the subjects
const TOPIC = LEVELS.indexOf("Topic") + 1;     // depth of the topics, which carry the marks

// Numbers are shown as whole marks, or with decimals for averages per year
const fmt = v => (SYLLABUS.decimals ? v.toFixed(SYLLABUS.decimals) : String(Math.round(v)));

const COLORS = ["#6b7280", "#d9480f", "#1971c2", "#2f9e44", "#9c36b5",
                "#c2255c", "#0c8599", "#5f3dc4", "#a07800", "#8d5524"];
// Subject colours, the same on every page. Topics and sub-topics inherit their subject's colour.
// A subject that is not listed here gets a shade of its paper's colour (or one from COLORS).
const SUBJECT_COLORS = {
  "History": "#e8590c",                  // warm amber: the past
  "Geography": "#2f9e44",                // green: land
  "Society": "#d6336c",                  // pink: people
  "Polity": "#1c7ed6",                   // blue: institutions
  "International Relations": "#5f3dc4",  // indigo: world affairs
  "Economy": "#d4a017",                  // gold: money
  "Ecology": "#0ca678",                  // teal green: nature
  "Science": "#15aabf",                  // cyan: technology
  "Internal Security": "#e03131",        // red: security
  "Ethics": "#ae3ec9",                   // violet: conscience
  "Writing": "#f06595",                  // light rose: essay
  "Mathematics": "#82c91e",              // lime: optional subject
  "Current Affairs": "#868e96",          // slate: day to day
  "Verbal": "#339af0",                   // CSAT: sky blue
  "Quant": "#f08c00",                    // CSAT: orange
  "Hybrid": "#adb5bd",                   // CSAT: light grey
};

// Topics that get their own colour (instead of their subject's): the CSAT question types
const TOPIC_COLORS = {
  "Reading comprehension": "#339af0",
  "Critical reasoning": "#845ef7",
  "Logical & quantitative reasoning": "#f08c00",
  "Number theory": "#e03131",
  "Arithmetic & numeracy": "#2f9e44",
  "Data sufficiency": "#d6336c",
  "Counting & combinatorics": "#15aabf",
  "Data interpretation": "#a9e34b",
  "Statement validity": "#fcc419",
};

const ROOT_RADIUS = 60;
const SLOT = 26;       // minimum space around the circle for one box
const SUB_SLOT = 13;   // sub-topics are drawn smaller, so many of them fit in their topic's wedge
const RING_GAP = 60;   // space between levels, where the links run

const SUBJECT_GAP = 0.05; // extra angle (radians) between subjects of the same paper
// Subjects of a paper get shades of its colour: [other colour, % of paper colour]
const SHADES = [["white", 100], ["white", 65], ["black", 72], ["white", 82]];

const measurer = document.createElement("canvas").getContext("2d");
measurer.font = '600 12px "Segoe UI", system-ui, sans-serif';

function build(raw, depth = 0, color = "#8b95ad", period = SYLLABUS.period || "2016-2026") {
  const data = typeof raw === "string" ? { name: raw } : raw;
  const node = { ...data, depth, color, open: depth < TOPIC, period: data.period || period };
  const list = data.children || [];
  node.children = list.map((child, i) => {
    let childColor = color;
    const offset = SYLLABUS.colorOffset || 0;
    if (depth === 0 && HAS_PAPER) childColor = COLORS[(i + offset) % COLORS.length];
    if (depth + 1 === SUBJECT && (!HAS_PAPER || SYLLABUS.colorBy === "subject")) {
      childColor = COLORS[1 + (i + offset) % (COLORS.length - 1)]; // own colour, skipping grey
    } else if (depth + 1 === SUBJECT) {
      const [other, percent] = SHADES[i % SHADES.length];
      childColor = `color-mix(in srgb, ${color} ${percent}%, ${other})`;
    }
    const childName = typeof child === "string" ? child : child.name;
    if (depth + 1 === SUBJECT && SUBJECT_COLORS[childName]) childColor = SUBJECT_COLORS[childName];
    if (depth + 1 === TOPIC && TOPIC_COLORS[childName]) childColor = TOPIC_COLORS[childName];
    const built = build(child, depth + 1, childColor, node.period);
    built.gap = depth + 1 === SUBJECT && list.length > 1 ? SUBJECT_GAP : 0;
    return built;
  });
  // Papers and subjects add up the marks of their topics
  // Papers and subjects use their own totals if the data gives them (a question is counted once
  // even if it is tagged on two of their topics); otherwise they add up their children.
  if (depth < TOPIC) {
    for (const key of ["marks", "bonus"]) {
      if (data[key] === undefined || !node.children.length) {
        node[key] = node.children.reduce((sum, c) => sum + (c[key] || 0), data[key] || 0);
      }
    }
  }
  node.total = (node.marks || 0) + (node.bonus || 0);
  // Boxes with marks show the name on one line and the marks in a bordered pill on the next
  node.label = node.name;
  node.pill = depth && depth <= TOPIC && node.total ? fmt(node.marks || 0) : "";
  node.extra = depth && depth <= TOPIC && node.bonus ? ` +${fmt(node.bonus)}` : "";
  node.pillWidth = node.pill ? Math.ceil(measurer.measureText(node.pill + node.extra).width * 11 / 12) + 12 : 0;
  node.width = Math.max(Math.ceil(measurer.measureText(node.label).width), node.pillWidth) + 16;
  return node;
}

const root = build(SYLLABUS);

// Width weight: a branch's children share its weight in proportion to their own totals,
// so the wedges inside a subject add up to the subject's total.
function share(n, weight) {
  n.weight = weight;
  const sum = n.children.reduce((s, c) => s + c.total, 0);
  n.children.forEach(c => share(c, n.depth < TOPIC && sum ? (weight * c.total) / sum : c.total));
}
const reshare = () => share(root, root.children.reduce((s, c) => s + c.total, 0));
reshare();
const view = { x: 0, y: 0, k: 1 };
let focus = root;                 // the node drawn in the centre
let centreRadius = ROOT_RADIUS;

const visibleChildren = n => (n.open ? n.children : []);

function walk(node, fn, children = visibleChildren) {
  fn(node);
  children(node).forEach(child => walk(child, fn, children));
}
const allChildren = n => n.children;

// All boxes in a ring get the same depth: that of its longest label
const ringWidth = [];
walk(root, n => { ringWidth[n.depth] = Math.max(ringWidth[n.depth] || 0, n.width); }, allChildren);
walk(root, n => { n.width = ringWidth[n.depth]; }, allChildren);

// Positions come from the whole tree, open or not, so nothing moves on expand / collapse
function layout() {
  centreRadius = Math.max(ROOT_RADIUS, Math.ceil(measurer.measureText(focus.name).width / 2) + 14);
  // Ring start radius, counting rings outwards from the centre
  const radius = [0, centreRadius + 50];
  for (let d = 2; d < ringWidth.length - focus.depth; d++) {
    radius[d] = radius[d - 1] + ringWidth[focus.depth + d - 1] + RING_GAP;
  }
  const ringRadius = n => radius[n.depth - focus.depth];

  // Angle of a branch: topics are proportional to marks (scale = radians per mark),
  // but never narrower than the boxes in them need.
  function measure(n, scale, grow) {
    const kids = n.children;
    const own = n === focus ? 0 : (n.pill ? SLOT + 14 : n.depth > TOPIC ? SUB_SLOT : SLOT) / (ringRadius(n) * grow);
    if (n.depth < TOPIC && kids.length) {
      const below = kids.reduce((sum, child) => sum + measure(child, scale, grow), 0);
      n.size = Math.max(own, below);
    } else {
      // Sub-topics share their topic's angle equally
      const below = kids.reduce((sum, child) => sum + measure(child, 0, grow), 0);
      // A paper or subject without topics uses its own marks, if any
      n.size = Math.max(own, below, scale * n.weight);
    }
    n.size += n === focus ? 0 : n.gap || 0;
    return n.size;
  }

  // Enlarge the rings so that the minimum widths take at most half of the circle
  const grow = Math.max(1, measure(focus, 0, 1) / Math.PI);

  // Find the radians per mark that fills exactly one circle
  let low = 0;
  let high = 1;
  for (let i = 0; i < 40; i++) {
    const mid = (low + high) / 2;
    if (measure(focus, mid, grow) > 2 * Math.PI) high = mid;
    else low = mid;
  }
  measure(focus, low, grow);
  const spread = (2 * Math.PI) / focus.size;

  (function place(n, start, size) {
    n.r = n === focus ? 0 : ringRadius(n) * grow;
    n.angle = start + size / 2;
    n.span = size;
    const kids = n.children;
    const total = kids.reduce((sum, child) => sum + child.size, 0);
    // On the left half the circle runs upwards: reverse sub-topics so they still read top to bottom
    const ordered = n.depth >= TOPIC && Math.cos(n.angle) < 0 ? [...kids].reverse() : kids;
    ordered.forEach(child => {
      const share = (size * child.size) / total;
      const gap = (share * (child.gap || 0)) / child.size;
      place(child, start + gap / 2, share - gap);
      start += share;
    });
  })(focus, -Math.PI / 2, focus.size * spread);
}

function el(tag, attrs = {}, parent) {
  const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attrs)) e.setAttribute(key, value);
  if (parent) parent.appendChild(e);
  return e;
}

const point = (r, a) => `${r * Math.cos(a)},${r * Math.sin(a)}`;

// Outline of a ring segment between two radii and two angles
function sector(inner, outer, from, to) {
  const large = to - from > Math.PI ? 1 : 0;
  return `M${point(inner, from)}L${point(outer, from)}` +
         `A${outer},${outer} 0 ${large} 1 ${point(outer, to)}L${point(inner, to)}` +
         `A${inner},${inner} 0 ${large} 0 ${point(inner, from)}Z`;
}

// Connector that stays in the gap between two rings: the angle changes smoothly as the radius grows
function link(r1, a1, r2, a2) {
  const steps = 24;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const ease = t * t * (3 - 2 * t);
    d += `${i ? "L" : "M"}${point(r1 + (r2 - r1) * t, a1 + (a2 - a1) * ease)}`;
  }
  return d;
}

function render() {
  layout();
  viewport.replaceChildren();
  const links = el("g", {}, viewport);
  const nodes = el("g", {}, viewport);
  const query = document.getElementById("search").value.trim().toLowerCase();

  walk(focus, n => {
    visibleChildren(n).forEach(c => {
      const from = n === focus ? centreRadius : n.r + n.width;
      const start = n === focus ? c.angle : n.angle;
      el("path", {
        class: "link",
        style: `--c:${c.color}`,
        d: link(from, start, c.r, c.angle),
      }, links);
    });

    const classes = ["node", `d${n.depth}`];
    if (n === focus) classes.push("root");
    if (n.children.length) classes.push("parent");
    if (n.children.length && !n.open) classes.push("collapsed");
    if (query && n.name.toLowerCase().includes(query)) classes.push("match");
    const g = el("g", { class: classes.join(" "), style: `--c:${n.color}` }, nodes);
    n.element = g;

    el("title", {}, g).textContent = [
      n.name,
      n.marks && `${typeof YEARS !== "undefined" ? `Questions per ${YEARS.per}-question paper` : SYLLABUS.unit ? "Average questions per year" : "PYQ marks"} (${n.period}): ${fmt(n.marks)}`,
      n.bonus && `Secondary-topic bonus: +${fmt(n.bonus)}`,
      n.date && `Class date: ${n.date}`,
      n.material && `Study material: ${n.material}`,
      n.children.length && `${n.children.length} item(s) inside`,
    ].filter(Boolean).join("\n");

    if (n === focus) {
      el("circle", { r: centreRadius }, g);
      el("text", {}, g).textContent = n.name;
    } else {
      // The box is a ring segment filling the whole angle allocated to the node
      const pad = 1 / n.r; // thin separation between neighbours
      const from = n.angle - n.span / 2 + pad;
      const to = n.angle + n.span / 2 - pad;
      el("path", { class: "box", d: sector(n.r, n.r + n.width, from, to) }, g);
      // Gold slice: the bonus as a share of the node's thickness
      if (n.extra) {
        const start = to - ((to - from) * n.bonus) / n.total;
        el("path", { class: "bonus-slice", d: sector(n.r, n.r + n.width, start, to) }, g);
      }
      // Text points outwards; flipped on the left half so it is never upside down
      const deg = (n.angle * 180) / Math.PI;
      const flip = Math.cos(n.angle) < 0;
      const label = el("g", {
        // centred along the depth of the ring
        transform: `rotate(${deg}) translate(${n.r + n.width / 2},0)` + (flip ? " rotate(180)" : ""),
      }, g);
      el("text", { y: n.pill ? -8 : 0 }, label).textContent = n.label;
      if (n.pill) {
        el("rect", { class: "pill", x: -n.pillWidth / 2, y: 3, width: n.pillWidth, height: 16, rx: 5 }, label);
        const marks = el("text", { class: "marks", y: 11.5 }, label);
        marks.textContent = n.pill;
        if (n.extra) el("tspan", { class: "bonus" }, marks).textContent = n.extra;
      }
    }

    // Papers and subjects can be moved to the centre; clicking the centre goes back out
    if (n === focus && n.parent) {
      g.classList.add("parent");
      g.addEventListener("click", () => setFocus(n.parent));
    } else if (n.children.length) {
      g.addEventListener("click", () => toggle(n));
    }
    if (n !== focus && n.depth < TOPIC && n.children.length) {
      g.addEventListener("contextmenu", e => { e.preventDefault(); setFocus(n); });
      g.querySelector("title").textContent += String.fromCharCode(10) + "Right-click to centre on this";
    }
  });
}

function applyView() {
  viewport.setAttribute("transform", `translate(${view.x},${view.y}) scale(${view.k})`);
}

function fit() {
  const box = viewport.getBBox();
  const { width, height } = svg.getBoundingClientRect();
  if (!box.width || !width) return;
  view.k = Math.min(width / (box.width + 40), height / (box.height + 40), 1.5);
  view.x = width / 2 - (box.x + box.width / 2) * view.k;
  view.y = height / 2 - (box.y + box.height / 2) * view.k;
  applyView();
}

function zoom(factor, cx, cy) {
  const rect = svg.getBoundingClientRect();
  cx ??= rect.width / 2;
  cy ??= rect.height / 2;
  const k = Math.min(4, Math.max(0.1, view.k * factor));
  view.x = cx - ((cx - view.x) * k) / view.k;
  view.y = cy - ((cy - view.y) * k) / view.k;
  view.k = k;
  applyView();
}

// Expand / collapse while keeping the clicked box where it is on screen
function toggle(node) {
  const centre = () => {
    const r = node.element.getBoundingClientRect();
    return [r.x + r.width / 2, r.y + r.height / 2];
  };
  const [x, y] = centre();
  node.open = !node.open;
  markLevel(null);
  render();
  const [nx, ny] = centre();
  view.x += x - nx;
  view.y += y - ny;
  applyView();
}

function markLevel(level) {
  document.querySelectorAll("#levels button").forEach(b =>
    b.classList.toggle("active", Number(b.dataset.level) === level));
}

function showLevel(level) {
  walk(root, n => { n.open = n.depth < level; }, allChildren);
  for (let n = focus; n; n = n.parent) n.open = true;
  markLevel(level);
  render();
  fit();
}

// Centre the map on a node and show everything under it down to topic level
function setFocus(node) {
  focus = node;
  focusSelect.value = focusList.indexOf(node);
  walk(node, n => { n.open = n === node || n.depth < TOPIC; }, allChildren);
  markLevel(null);
  render();
  fit();
}

// Parent links, and the "Centre" drop-down listing every paper and subject
const focusSelect = document.getElementById("focus");
const focusList = [];
walk(root, n => {
  n.children.forEach(c => { c.parent = n; });
  if (n.depth < TOPIC && n.children.length) {
    const name = n === root ? "Whole map" : "  ".repeat(n.depth - 1) + n.name + (n.depth === SUBJECT && n.depth > 1 ? ` · ${n.parent.name}` : "");
    focusSelect.add(new Option(name, focusList.length));
    focusList.push(n);
  }
}, allChildren);
focusSelect.addEventListener("change", () => setFocus(focusList[focusSelect.value]));

// One button per ring ("Show up to: ...")
const levelBox = document.getElementById("levels");
levelBox.replaceChildren(levelBox.firstElementChild, ...LEVELS.map((name, i) => {
  const button = document.createElement("button");
  button.dataset.level = i + 1;
  button.textContent = name;
  return button;
}));
document.querySelectorAll("#levels button").forEach(b =>
  b.addEventListener("click", () => showLevel(Number(b.dataset.level))));

document.getElementById("search").addEventListener("input", e => {
  const query = e.target.value.trim().toLowerCase();
  let count = 0;
  // Search covers the whole map
  focus = root;
  focusSelect.value = 0;
  // Open every branch that leads to a match
  (function reveal(n) {
    const self = query !== "" && n.name.toLowerCase().includes(query);
    if (self) count++;
    const below = n.children.map(reveal).some(Boolean);
    if (below) n.open = true;
    return self || below;
  })(root);
  document.getElementById("matches").textContent = query ? `${count} found` : "";
  markLevel(null);
  render();
  fit();
});

document.getElementById("zoomIn").addEventListener("click", () => zoom(1.25));
document.getElementById("zoomOut").addEventListener("click", () => zoom(0.8));
document.getElementById("fit").addEventListener("click", fit);

svg.addEventListener("wheel", e => {
  e.preventDefault();
  const rect = svg.getBoundingClientRect();
  zoom(Math.exp(-e.deltaY * 0.0015), e.clientX - rect.left, e.clientY - rect.top);
}, { passive: false });

// Drag to pan, pinch with two fingers to zoom. A drag must not count as a click on a box.
const pointers = new Map();
let dragged = false;
let pinch = 0;
svg.addEventListener("pointerdown", e => {
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 1) dragged = false;
  pinch = 0;
});
window.addEventListener("pointermove", e => {
  const p = pointers.get(e.pointerId);
  if (!p) return;
  const dx = e.clientX - p.x;
  const dy = e.clientY - p.y;
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    const before = Math.hypot(a.x - b.x, a.y - b.y);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const [c, d] = [...pointers.values()];
    const now = Math.hypot(c.x - d.x, c.y - d.y);
    const rect = svg.getBoundingClientRect();
    dragged = true;
    if (before) zoom(now / before, (c.x + d.x) / 2 - rect.left, (c.y + d.y) / 2 - rect.top);
    return;
  }
  if (!dragged && Math.hypot(dx, dy) < 4) return;
  dragged = true;
  svg.classList.add("dragging");
  view.x += dx;
  view.y += dy;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  applyView();
});
function endPointer(e) {
  pointers.delete(e.pointerId);
  if (!pointers.size) svg.classList.remove("dragging");
}
window.addEventListener("pointerup", endPointer);
window.addEventListener("pointercancel", endPointer);
svg.addEventListener("click", e => { if (dragged) e.stopPropagation(); }, true);

window.addEventListener("resize", fit);

// "From year" slider (pages that load *-years.js): weights come from the questions of that year up to the latest
if (typeof YEARS !== "undefined") {
  const years = Object.keys(YEARS.total).map(Number).sort((a, b) => a - b);
  const last = years[years.length - 1];
  const box = document.createElement("label");
  box.className = "group years";
  box.innerHTML = `<span>Years: <output></output></span><input type="range" min="${years[0]}" max="${last}" step="1" value="2016" aria-label="Count questions from this year">`;
  document.getElementById("levels").after(box);
  const slider = box.querySelector("input");
  const out = box.querySelector("output");

  function weigh(from) {
    const range = years.filter(y => y >= from);
    const all = range.reduce((s, y) => s + YEARS.total[y], 0);
    const share100 = (key, i) => range.reduce((s, y) => s + (YEARS.nodes[key]?.[y]?.[i] || 0), 0) / all * YEARS.per;
    const period = from === last ? String(last) : `${from}-${last}`;
    out.textContent = period;
    walk(root, n => {
      n.period = period;
      if (!n.depth || n.depth > TOPIC) return;
      const key = n.depth === TOPIC ? `${n.parent.name}/${n.name}` : n.name;
      n.marks = share100(key, 0);
      n.bonus = share100(key, 1);
      n.total = n.marks + n.bonus;
      n.pill = n.total ? fmt(n.marks) : "";
      n.extra = n.bonus >= 0.05 ? ` +${fmt(n.bonus)}` : "";
      n.pillWidth = n.pill ? Math.ceil(measurer.measureText(n.pill + n.extra).width * 11 / 12) + 12 : 0;
    }, allChildren);
    root.total = root.children.reduce((s, c) => s + c.total, 0);
    reshare();
  }

  // redraw while the handle is still being dragged, at most once per frame
  let frame = 0;
  slider.addEventListener("input", () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => { weigh(Number(slider.value)); render(); });
  });
  weigh(Number(slider.value));
}

showLevel(TOPIC);