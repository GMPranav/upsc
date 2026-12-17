/*
  CSAT (Prelims Paper II) data. Same format as data.js.
  Units and chapters follow a standard CSAT syllabus breakdown (Quant, Logical Reasoning, Reading Comprehension).
  marks = average questions per year by question type, 2016-2026 (tags in
  PYQ/Prelims/PYQ-II/JSON; re-tagged by Mind-Map-tools/csat_retag.py).
*/
const SYLLABUS = { name: "UPSC CSAT", period: "2016-2026", unit: "questions per year", decimals: 1, levels: ["Subject", "Topic", "Sub-Topic"], colorOffset: 2, children: [
  { name: "Quant", children: [
    { name: "Number System", marks: 9.73 },
    { name: "Data Sufficiency", marks: 4.0 },
    { name: "Percentage", marks: 3.27 },
    { name: "Permutation and Combination", marks: 3.0 },
    { name: "Ratio, Mixture, Proportion and Partnership", marks: 2.55 },
    { name: "Average", marks: 1.82 },
    { name: "Data Interpretation", marks: 1.55 },
    { name: "Speed, Time and Distance", marks: 1.36 },
    { name: "Profit and Loss", marks: 1.18 },
    { name: "HCF and LCM", marks: 1.0 },
    { name: "Time and Work", marks: 0.91 },
    { name: "Algebra", marks: 0.82 },
    { name: "Probability", marks: 0.73 },
    { name: "Volume and Surface Area", marks: 0.55 },
    { name: "Area and Perimeter", marks: 0.55 },
    { name: "Plane Geometry", marks: 0.45 },
    { name: "Sequence and Series", marks: 0.27 },
    { name: "Statistics", marks: 0.09 },
    { name: "Simple and Compound Interest", marks: 0.09 },
  ] },
  { name: "Reading Comprehension", children: [
    { name: "Assumption Based Reading Comprehensions", marks: 8.09 },
    { name: "Information Based Reading Comprehensions", marks: 6.18 },
    { name: "Inference Based Reading Comprehensions", marks: 5.73 },
    { name: "Message of the Passage Based Reading Comprehensions", marks: 2.64 },
    { name: "Crux of the Passage Based Reading Comprehensions", marks: 2.45 },
    { name: "Implication Based Reading Comprehensions", marks: 2.36 },
  ] },
  { name: "Logical Reasoning", children: [
    { name: "Puzzles", marks: 3.18 },
    { name: "Series", marks: 2.36 },
    { name: "Coding Decoding", marks: 2.09 },
    { name: "Verbal and Analytical Reasoning", marks: 1.55 },
    { name: "Distance and Direction", marks: 1.55 },
    { name: "Ranking", marks: 1.09 },
    { name: "Syllogism", marks: 1.0 },
    { name: "Cubes and Dice", marks: 1.0 },
    { name: "Clock", marks: 0.91 },
    { name: "Calendar", marks: 0.91 },
    { name: "Sitting Arrangement", marks: 0.64 },
    { name: "Blood Relation", marks: 0.64 },
    { name: "Ages", marks: 0.55 },
    { name: "Venn Diagram", marks: 0.55 },
    { name: "Non Verbal and Visual Reasoning", marks: 0.36 },
    { name: "Inequalities", marks: 0.27 },
  ] },
] };
