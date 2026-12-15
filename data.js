/*
  Syllabus data: Mains Paper > Subject > Topic > Sub-Topic
  Source: "Topic Wise Preperation" Google Sheet, "Topics" tab.

  To add items, put them in a "children" array. A node is either
    "Just a name"
  or
    { name: "Name", date: "4-Aug-2026", material: "Book", children: [ ... ] }
  Only "name" is required.

  "marks" and "bonus" (topic level) together set the angular width of a topic.
  Papers and subjects carry their own totals, in which a question counts only once even
  when two of their topics are tagged on it; their topics share the wedge in proportion:
  - GS-I to GS-IV, 2016-2026 (the JSON folders under PYQ/Mains):
    marks = 100% of the questions where the topic is tagged first (primary)
    bonus = 30% of the marks of each question, shared equally among its later (secondary) tags,
    even if that question came from another paper.
  - Essay and each Optional paper: 250 a year (2750 in 11 years), Optionals split equally by topic.
*/
const SYLLABUS = {
  name: "UPSC Mains",
  colorOffset: 1, // keeps each paper's colour now that the grey "Common" paper is gone
  children: [
    { name: "GS-I", marks: 2750, bonus: 186.75, children: [
      { name: "History", marks: 617.5, bonus: 82.12, children: [
        { name: "Ancient and Medieval Indian History", marks: 70, bonus: 63.75, children: [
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
        { name: "Modern Indian History", marks: 357.5, bonus: 6.25, children: [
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
        { name: "Post Independence Consolidation", marks: 97.5, bonus: 14.62 },
        { name: "History of the World", marks: 92.5, bonus: 2.25 },
      ] },
      { name: "Geography", marks: 1075, bonus: 75.75, children: [
        { name: "Map Reading", marks: 0, children: [
          { name: "Africa", date: "6-Aug-2026", material: "Oxford Atlas, Notes" },
          "Europe",
          "North and Central America",
          "South America",
          "West Asia",
          "East and Central Asia",
          "SEA and Oceania",
        ] },
        { name: "Core Geography", marks: 1075, bonus: 75.75, children: [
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
      { name: "Society", marks: 1057.5, bonus: 180.62, children: [
        { name: "Heritage and Culture", marks: 230, bonus: 39 },
        { name: "Salient Features of the Indian Society", marks: 827.5, bonus: 170.12 },
      ] },
    ] },

    { name: "GS-II", marks: 2750, bonus: 295.88, children: [
      { name: "Polity", marks: 2200, bonus: 216.75, children: [
        { name: "Indian Polity", marks: 1105, bonus: 87, children: [
          "History of the Constitution and Forms of Government",
          "Preamble and Salient Features",
          "Fundamental Rights",
          "DPSP and Fundamental Duties",
          "The President",
        ] },
        { name: "Governance", marks: 437.5, bonus: 234.75 },
        { name: "Rights Issues", marks: 527.5, bonus: 39.38 },
        { name: "World Constitution", marks: 130 },
      ] },
      { name: "International Relations", marks: 550, bonus: 79.12, children: [
        { name: "Bilateral Relations", marks: 347.5, bonus: 64.12, children: [
          { name: "Foreign Policy", date: "5-Aug-2026" },
        ] },
        { name: "International Organizations", marks: 202.5, bonus: 15, children: [
          "Nuclear Threat",
          "Climate Change and Environment",
          "United Nations and its Organs",
        ] },
      ] },
    ] },

    { name: "GS-III", marks: 2750, bonus: 552.25, children: [
      { name: "Economy", marks: 1202.5, bonus: 376.38, children: [
        { name: "Core Economics", marks: 602.5, bonus: 370.38, children: [
          "National Income Accounting",
          "Growth and Development",
          "Public Finance",
          "Money",
          "Inflation",
        ] },
        { name: "Agriculture Issues", marks: 560, bonus: 57.75 },
        { name: "General Economics and Economic Survey", marks: 40, bonus: 20.25 },
      ] },
      { name: "Ecology", marks: 547.5, bonus: 202.88, children: [{ name: "Environment", marks: 547.5, bonus: 202.88, children: [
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
        ] }] },
      { name: "Science", marks: 450, bonus: 115.5, children: [{ name: "Science and Technology (Part 1 & Part 2)", marks: 450, bonus: 115.5, children: [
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
        ] }] },
      { name: "Internal Security", marks: 550, bonus: 45, children: [{ name: "Internal Security", marks: 550, bonus: 45 }] },
    ] },

    { name: "GS-IV", children: [
      { name: "Ethics", children: [{ name: "Ethics and Case Studies", marks: 2750 }] },
    ] },

    { name: "Essay", children: [
      { name: "Writing", children: [{ name: "Essay Writing", marks: 2750 }] },
    ] },

    { name: "Optional-I", children: [
      { name: "Mathematics", children: [
        { name: "Ordinary Differential Equations", marks: 458.33, children: [
          { name: "Formulation of differential equations", date: "12-Jul-2026" },
          { name: "First order and first degree - Variables Separable", date: "12-Jul-2026" },
          { name: "F.O.F.D - Exact equations, integrating factor", date: "18-Jul-2026" },
          { name: "First order Linear D.E", date: "19-Jul-2026" },
          { name: "Homogeneous F.O.F.D", date: "19-Jul-2026" },
          { name: "Non-Homogeneous F.O.F.D", date: "25-Jul-2026" },
          { name: "Orthogonal trajectory", date: "25-Jul-2026" },
          { name: "Growth / Decay, Newton's Cooling (Applications)", date: "25-Jul-2026" },
          { name: "Higher Order LDE - Complementary Function", date: "26-Jul-2026" },
          { name: "Higher Order LDE - Particular Integral", date: "26-Jul-2026" },
          { name: "Variable Coefficient - Cauchy-Euler Form", date: "1-Aug-2026" },
          { name: "Variable Coefficient - Legendre's Form", date: "2-Aug-2026" },
          { name: "2nd Order - Method of Variation of Parameters", date: "2-Aug-2026" },
          { name: "2nd Order - When part of C.F is known", date: "2-Aug-2026" },
          { name: "2nd Order - Abel's Reduction", date: "8-Aug-2026" },
          { name: "2nd Order - Changing Independent Variable", date: "8-Aug-2026" },
          { name: "Simultaneous D.Es", date: "8-Aug-2026" },
          { name: "Clairaut's Equation", date: "8-Aug-2026" },
        ] },
        { name: "Calculus", marks: 458.33, children: [
          "LCD of Single Variable",
          "Mean Value Theorems",
          "Indeterminate Forms",
          "LCD of Two Variables, Partial Derivatives",
          "Jacobians",
          "Homogeneous Functions, Euler's Theorems",
          "Taylor Series",
          "Maxima, Minima",
          "Asymptotes and Curve Tracing",
          "Beta, Gamma Functions",
          "Definite Integral",
          "Double Integral",
          "Triple Integral",
          "Riemann Integration",
          "Improper Integration",
        ] },
        { name: "Linear Algebra", marks: 458.33, children: [
          "Basics of Matrices",
          "Rank, Echelon Form",
          "Solving Simultaneous Equations",
          "Eigenvalues, Eigenvectors, Cayley-Hamilton Theorem",
          "Singular Matrix (Diagonalisation)",
          "Vector Spaces and Subspaces",
          "Linear Combination",
          "Basis and Dimension",
          "Linear Transformation",
        ] },
        { name: "Analytic Geometry", marks: 458.33, children: [
          "Planes",
          "Lines",
          "Sphere",
          "Cone",
          "Cylinder",
          "Conicoids - Tangent Plane and Normal",
          "Reduction of 2nd Degree Equation",
        ] },
        { name: "Vector Analysis", marks: 458.33, children: [
          "Gradient",
          "Divergence",
          "Curl",
          "Line Integral",
          "Surface Integral",
          "Volume Integral",
          "Gauss Divergence Theorem",
          "Stokes' Theorem",
          "Green's Theorem",
          "Torsion and Curvature",
        ] },
        { name: "Dynamics and Statics", marks: 458.33 },
      ] },
    ] },

    { name: "Optional-II", children: [
      { name: "Mathematics", children: [
        { name: "Algebra", marks: 392.86, children: [
          "Groups",
          "Sub-Groups",
          "Cosets and Lagrange's Theorem",
          "Normal Sub-Groups",
          "Homomorphism of Groups",
          "Permutation Groups",
          "Cyclic Groups",
          "Rings and Types of Rings",
          "Sub-Rings",
          "Ideals",
          "Homomorphism of Rings",
          "Polynomial Rings",
        ] },
        { name: "Real Analysis", marks: 392.86 },
        { name: "Complex Analysis", marks: 392.86, children: [
          "Complex Function Differentiation",
          "Cauchy-Riemann Equations",
          "Analytic Functions",
          "Harmonic Functions",
          "Construction of Analytic Functions",
          "Cauchy's Theorem",
          "Cauchy's Integral Formula",
          "Taylor and Laurent Series",
          "Cauchy's Residue Theorem",
          "Applications of CRT for Proper and Improper Integrals",
        ] },
        { name: "Linear Programming", marks: 392.86, children: [
          "Formation of LPP",
          "Solving by Graphical Method",
          "Assignment Problems",
          "Transportation Problems",
          "Simplex Method - Basic, Big M, Two Phase",
          "Duals",
        ] },
        { name: "Partial Differential Equations", marks: 392.86 },
        { name: "Numerical Analysis and Computer Programming", marks: 392.86 },
        { name: "Mechanics and Fluid Dynamics", marks: 392.86 },
      ] },
    ] },

    { name: "English", children: ["English"] },
    { name: "Indian Language", children: ["Tamil"] },
  ],
};
