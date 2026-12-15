/*
  CSAT (Prelims Paper II) data. Same format as data.js.
  Units and chapters follow a standard CSAT syllabus breakdown (Quant, Logical Reasoning, Reading Comprehension).
  marks = average questions per year by question type, 2016-2026 (tags in
  PYQ/Prelims/PYQ-II/JSON; re-tagged by tools/csat_retag.py).
*/
const SYLLABUS = { name: "UPSC CSAT", period: "2016-2026", unit: "questions per year", decimals: 1, levels: ["Subject", "Topic", "Sub-Topic"], colorOffset: 2, children: [
  { name: "Quant", children: [
    { name: "Number System", marks: 8.0 },
    { name: "Data Sufficiency", marks: 4.55 },
    { name: "Percentage", marks: 3.73 },
    { name: "Ratio, Mixture, Proportion and Partnership", marks: 3.09 },
    { name: "Permutation and Combination", marks: 2.82 },
    { name: "Average", marks: 2.45 },
    { name: "Speed, Time and Distance", marks: 1.36 },
    { name: "Profit and Loss", marks: 1.36 },
    { name: "HCF and LCM", marks: 1.0 },
    { name: "Area and Perimeter", marks: 0.91 },
    { name: "Time and Work", marks: 0.91 },
    { name: "Probability", marks: 0.82 },
    { name: "Plane Geometry", marks: 0.82 },
    { name: "Volume and Surface Area", marks: 0.73 },
    { name: "Data Interpretation", marks: 0.64 },
    { name: "Sequence and Series", marks: 0.55 },
    { name: "Statistics", marks: 0.45 },
    { name: "Algebra", marks: 0.45 },
  ] },
  { name: "Reading Comprehension", children: [
    { name: "Assumption Based Reading Comprehensions", marks: 8.09 },
    { name: "Information Based Reading Comprehensions", marks: 7.45 },
    { name: "Inference Based Reading Comprehensions", marks: 5.55 },
    { name: "Message of the Passage Based Reading Comprehensions", marks: 2.64 },
    { name: "Implication Based Reading Comprehensions", marks: 2.27 },
    { name: "Crux of the Passage Based Reading Comprehensions", marks: 2.18 },
  ] },
  { name: "Logical Reasoning", children: [
    { name: "Series", marks: 2.64 },
    { name: "Distance and Direction", marks: 1.64 },
    { name: "Verbal and Analytical Reasoning", marks: 1.55 },
    { name: "Blood Relation", marks: 1.45 },
    { name: "Coding Decoding", marks: 1.45 },
    { name: "Cubes and Dice", marks: 1.36 },
    { name: "Clock", marks: 1.27 },
    { name: "Calendar", marks: 1.0 },
    { name: "Inequalities", marks: 1.0 },
    { name: "Syllogism", marks: 0.91 },
    { name: "Ages", marks: 0.73 },
    { name: "Ranking", marks: 0.64 },
    { name: "Sitting Arrangement", marks: 0.55 },
    { name: "Venn Diagram", marks: 0.36 },
    { name: "Non Verbal and Visual Reasoning", marks: 0.36 },
    { name: "Puzzles", marks: 0.27 },
  ] },
] };
