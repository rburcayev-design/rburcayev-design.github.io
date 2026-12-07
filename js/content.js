window.portfolioCitySpots = [
  {
    id: "ada",
    title: "ADA University",
    icon: "graduation-cap",
    x: 2,
    y: 2,
    build: "block",
    text: ["I study IT at ADA University. I am a first-year student in 2026-27."],
  },
  {
    id: "azcon",
    title: "AzCon",
    icon: "briefcase",
    x: 7,
    y: 2,
    build: "block",
    text: [
      "I completed two internships at AzCon in 2025.",
      "I worked in the IT department in May-June.",
      "I worked in the Digital Solutions department in July-August.",
    ],
  },
  {
    id: "elitar",
    title: "Elitar Gymnasium",
    icon: "school",
    x: 13,
    y: 2,
    build: "block",
    text: ["I finished Elitar Gymnasium with a 4.86 average."],
  },
  {
    id: "ai-lab",
    title: "AI Lab",
    icon: "chip",
    x: 2,
    y: 7,
    build: "block",
    text: ["I read about AI in my free time. My goal is deep learning."],
  },
  {
    id: "urbanism-park",
    title: "Urbanism Park",
    icon: "tree",
    x: 6,
    y: 7,
    build: "park",
    text: ["Urbanism is my hobby. I like reading about how cities work."],
  },
  {
    id: "airport",
    title: "Airport",
    icon: "plane",
    x: 10,
    y: 7,
    build: "metro",
    text: [
      "My languages are Azerbaijani, English, and Russian. I am learning German.",
      "I scored 1510 on the SAT and 7.5 on the IELTS.",
      "My goal is a master's in computer science at TUM.",
    ],
  },
  {
    id: "workshop",
    title: "Workshop",
    icon: "wrench",
    x: 14,
    y: 9,
    build: "block",
    text: [],
    link: { label: "See projects", href: "projects.html" },
  },
];

const homeContent = document.querySelector("#home-content");

if (homeContent) {
  const facts = [
    ["Studies", "IT, ADA University"],
    ["Languages", "Azerbaijani, English, Russian, German in progress"],
    ["Test scores", "SAT 1510, IELTS 7.5"],
    ["Goal", "master's in CS at TUM, deep learning"],
  ];

  const hero = document.createElement("section");
  hero.className = "hero";
  hero.setAttribute("aria-labelledby", "hero-title");

  const copy = document.createElement("div");
  copy.className = "hero-copy";

  const title = document.createElement("h1");
  title.id = "hero-title";
  title.textContent = "Ramal Burcayev";

  const summary = document.createElement("p");
  summary.className = "hero-summary";
  summary.textContent = "I'm Ramal Burcayev, an IT student at ADA University in Baku. In my free time I read about AI and urbanism, and urbanism is my hobby. I go to the gym three times a week because it keeps me disciplined. My goal is a master's in computer science at TUM, focusing on deep learning.";

  const actions = document.createElement("div");
  actions.className = "hero-actions";
  actions.innerHTML = '<a class="button" href="about.html">Play my story</a><a class="button button-secondary" href="projects.html">See projects</a>';

  copy.append(title, summary, actions);

  const figure = document.createElement("figure");
  figure.className = "portrait-frame";
  const portrait = document.createElement("img");
  portrait.src = "assets/img/profile.jpg";
  portrait.alt = "Portrait of Ramal Burcayev";
  portrait.addEventListener("error", () => {
    portrait.src = "assets/img/profile.svg";
  }, { once: true });
  figure.append(portrait);

  hero.append(copy, figure);

  const factSection = document.createElement("section");
  factSection.className = "quick-facts";
  factSection.setAttribute("aria-label", "Quick facts");
  for (const [label, value] of facts) {
    const card = document.createElement("article");
    card.className = "fact-card";
    const heading = document.createElement("h2");
    heading.textContent = label;
    const detail = document.createElement("p");
    detail.textContent = value;
    card.append(heading, detail);
    factSection.append(card);
  }

  homeContent.append(hero, factSection);
}
