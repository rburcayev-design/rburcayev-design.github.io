window.portfolioCitySpots = [
  {
    id: "ada",
    title: "ADA University",
    icon: "graduation-cap",
    x: 2,
    y: 2,
    build: "block",
    text: ["I study IT, first year. So far I've learned that a NOT gate has exactly one job and does it perfectly. I'm working on the same level of focus."],
  },
  {
    id: "azcon",
    title: "AzCon",
    icon: "briefcase",
    x: 7,
    y: 2,
    build: "block",
    text: [
      "Two internships in 2025: IT department in May-June, Digital Solutions department in July-August.",
      "One summer, two departments.",
    ],
  },
  {
    id: "elitar",
    title: "Elitar Gymnasium",
    icon: "school",
    x: 13,
    y: 2,
    build: "block",
    text: [
      "I finished with a 4.86 average.",
      "I treat the missing 0.14 as unfinished business.",
    ],
  },
  {
    id: "ai-lab",
    title: "AI Lab",
    icon: "chip",
    x: 2,
    y: 7,
    build: "block",
    text: [
      "I read about AI for fun.",
      "My goal is deep learning, because shallow learning was never the plan.",
    ],
  },
  {
    id: "urbanism-park",
    title: "Urbanism Park",
    icon: "tree",
    x: 6,
    y: 7,
    build: "park",
    text: [
      "Urbanism is my hobby.",
      "I look at a city and ask why the road goes there. Yes, I'm fun at parties.",
    ],
  },
  {
    id: "airport",
    title: "Airport",
    icon: "plane",
    x: 10,
    y: 7,
    build: "metro",
    text: [
      "Azerbaijani, English, Russian, and German (loading...).",
      "SAT 1510, IELTS 7.5.",
      "Next destination: a master's in computer science at TUM.",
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
