/*
  Prelims (GS Paper I) data: Paper > Subject > Topic > Sub-Topic. Same format as data.js.
  Topics and sub-topics are copied from data.js (edit them here separately).

  "levels" drops the Paper ring: the first ring is the subjects.

  "marks" and "bonus" set the angular width of a topic, as for the Mains. Subjects carry their own
  totals in which a question counts only once, even when two of their topics are tagged on it:
  - 2016-2026 (PYQ/Prelims/PYQ-I), as the AVERAGE NUMBER OF QUESTIONS PER YEAR
    marks = questions per year where the topic is tagged first (primary)
    bonus = 30% of each question, shared equally among its later (secondary) tags.
*/
const SYLLABUS = { name: "UPSC Prelims", unit: "questions per year", decimals: 1, levels: ["Subject", "Topic", "Sub-Topic"], colorOffset: 1, children: [
  { name: "History", marks: 11.09, bonus: 1.1, children: [
    { name: "Ancient and Medieval Indian History", marks: 4.91, bonus: 0.83, children: [
      "Pre-History & Chalcolithic Age",
      "Indus Valley Civilisation",
      "The Vedic Age",
      "The Mahajanapadas & Rise of Magadha",
      "The Mauryan Empire",
      "The Post-Mauryan Period",
      "The Gupta Empire",
      "Post-Guptas & Harshavardhana",
      "Megalithic, Sangam Age, Pallavas & Chalukyas",
      "Ancient Indian Religions & Philosophical Systems",
      "Tripartite Struggle & Early Dynasties",
      "The Rajput Age & Traditions",
      "The Imperial Cholas",
      "Turkish Invasions & The Early Sultanate",
      "The Delhi Sultanate Dynasties and Administration",
      "Regional Sultanates & Empires",
      "The Vijayanagar Empire",
      "The Bahmani Kingdom & The Five Deccan Sultanates",
      "Mughal Foundation & The Sur Interregnum",
      "The Classical Mughal Age and Administration",
      "Rise of the Maratha Empire",
      "Religious Movements - Sikhism, Bhakti, Sufism",
    ] },
    { name: "Modern Indian History", marks: 6.0, bonus: 0.14, children: [
      { name: "Arrival of Europeans", date: "4-Aug-2026" },
      { name: "Later Mughals", date: "5-Aug-2026" },
      { name: "Important Regional Kingdoms in 18th century", date: "6-Aug-2026" },
      { name: "Rise of Marathas after Shivaji / Peshwas", date: "7-Aug-2026" },
      { name: "Rise of British and British Expansion", date: "7-Aug-2026" },
      { name: "British Administration in India", date: "11-Aug-2026" },
      "Indian Reaction towards British",
      "Revolt of 1857 / First War of Independence",
      "Important Parliamentary Acts",
      "Aftermath of 1857",
      "Regional Organisations (Pre-INC)",
      "Indian National Congress - Moderates and Extremists",
      "Home Rule Movement",
      "Revolutionary Nationalism",
      "The Gandhian Era & Mass Mobilization",
      "Road to Independence & Partition",
    ] },
    { name: "Post Independence Consolidation", marks: 0.18, bonus: 0.18 },
    { name: "History of the World", marks: 0.0, bonus: 0.04 },
  ] },
  { name: "Geography", marks: 11.45, bonus: 1.39, children: [
    { name: "Map Reading", marks: 2.18, bonus: 0.54, children: [
      { name: "Africa", date: "6-Aug-2026", material: "Oxford Atlas, Notes" },
      "Europe",
      "North and Central America",
      "South America",
      "West Asia",
      "East and Central Asia",
      "SEA and Oceania",
    ] },
    { name: "Core Geography", marks: 9.27, bonus: 1.46, children: [
      "Geomorphology",
      "Population Geography",
      "Climatology",
      "Oceanography",
      "Biogeography",
      "Economic Geography",
      "Political Geography",
      "Indian Physical Geography",
    ] },
  ] },
  { name: "Society", marks: 6.27, bonus: 0.94, children: [
    { name: "Heritage and Culture", marks: 5.18, bonus: 0.53 },
    { name: "Salient Features of the Indian Society", marks: 1.09, bonus: 0.55 },
  ] },
  { name: "Polity", marks: 17.82, bonus: 1.43, children: [
    { name: "Indian Polity", marks: 13.45, bonus: 0.4, children: [
      "History of the Constitution and Forms of Government",
      "Preamble and Salient Features",
      "Fundamental Rights",
      "DPSP and Fundamental Duties",
      "The President",
    ] },
    { name: "Governance", marks: 1.82, bonus: 1.26 },
    { name: "Rights Issues", marks: 2.45, bonus: 0.33 },
    { name: "World Constitution", marks: 0.09, bonus: 0.03 },
  ] },
  { name: "International Relations", marks: 5.36, bonus: 1.44, children: [
    { name: "Bilateral Relations", marks: 2.09, bonus: 0.87, children: [
      { name: "Foreign Policy", date: "5-Aug-2026" },
    ] },
    { name: "International Organizations", marks: 3.27, bonus: 0.57, children: [
      "Nuclear Threat",
      "Climate Change and Environment",
      "United Nations and its Organs",
    ] },
  ] },
  { name: "Economy", marks: 18.27, bonus: 2.57, children: [
    { name: "Core Economics", marks: 15.45, bonus: 1.84, children: [
      "National Income Accounting",
      "Growth and Development",
      "Public Finance",
      "Money",
      "Inflation",
    ] },
    { name: "Agriculture Issues", marks: 2.82, bonus: 1.23 },
    { name: "General Economics and Economic Survey", marks: 0.0, bonus: 0.18 },
  ] },
  { name: "Ecology", marks: 15.91, bonus: 1.2, children: [
    { name: "Environment", marks: 15.91, bonus: 1.2, children: [
      "Introduction to Environment",
      "Ecological Function",
      "Terrestrial Ecosystem",
      "Aquatic Ecosystem",
      "Environmental Pollution",
      "Environmental Impact Assessment",
      "Introduction to Biodiversity",
      "Tackling Biodiversity Loss",
      "Plant Diversity of India",
      "Animal Diversity of India",
      "Conservation Efforts",
      "Understanding Climate Change",
      "Impacts and Emerging Trends of Climate Change",
      "International Efforts against Climate Change",
      "India's Adaptations and Mitigation Strategies",
    ] },
  ] },
  { name: "Science", marks: 13.27, bonus: 0.91, children: [
    { name: "Science and Technology (Part 1 & Part 2)", marks: 13.27, bonus: 0.91, children: [
      "Space Technology",
      "Deep Space Missions",
      "Astrophysics",
      "Nuclear Science",
      "Biology",
      "Health and Hygiene",
      "Stem Cells",
      "Genetic Engineering",
      "Defence",
      "Nanotechnology",
      "Energy Technology",
      "Electronics and Communication Technology",
    ] },
  ] },
  { name: "Internal Security", marks: 0.55, bonus: 0.34, children: [
    { name: "Internal Security", marks: 0.55, bonus: 0.34 },
  ] },
] };
