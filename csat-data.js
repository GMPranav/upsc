/*
  CSAT (Prelims Paper II) data. Same format as data.js.
  "levels" drops the Paper ring: the first ring is the subjects (Verbal, Quant).
  marks = average questions per year by question type, 2016-2026 (tags in
  PYQ/Prelims/PYQ-II/JSON; all years tagged by the same rules: see tools/tag_csat.py).
*/
const SYLLABUS = { name: "UPSC CSAT", period: "2016-2026", unit: "questions per year", decimals: 1, levels: ["Subject", "Topic", "Sub-Topic"], colorOffset: 2, children: [
  { name: "Quant", children: [
    { name: "Logical & quantitative reasoning", marks: 14.73 },
    { name: "Number theory", marks: 10.36 },
    { name: "Arithmetic & numeracy", marks: 10.27 },
    { name: "Data sufficiency", marks: 3.73 },
    { name: "Counting & combinatorics", marks: 3.0 },
    { name: "Data interpretation", marks: 1.27 },
    { name: "Statement validity", marks: 0.09 },
  ] },
  { name: "Verbal", children: [
    { name: "Reading comprehension", marks: 35.18 },
    { name: "Critical reasoning", marks: 1.36 },
  ] },
] };
