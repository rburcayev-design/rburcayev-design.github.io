const projects = [
  {
    title: "Logic gates",
    image: "assets/img/projects/project1.jpg",
    alt: "A logic gate circuit assembled on a breadboard.",
    text: "I built the NOT gate on a breadboard. The hardest part of the project was the XOR gate. I learned how transistors and wires work together to make a logic gate.",
  },
  {
    title: "Hour of Code",
    image: "assets/img/projects/project2.jpg",
    alt: "Students taking part in an Hour of Code lesson.",
    text: "I worked with schools, found one, and organized a trip to Lankaran. During the lesson I told the children about our university and helped them understand what AI is.",
  },
  {
    title: "Line-following robot",
    image: "assets/img/projects/project3.jpg",
    alt: "A robot following a black line around a course.",
    objectPosition: "right bottom",
    text: "We built a robot that follows a black line. Our video shows how we developed the code and the final result with the robot. We wrote the code together, using AI to help us.",
  },
];

const projectList = document.querySelector("#project-list");

if (projectList) {
  const dialog = document.createElement("dialog");
  dialog.className = "project-dialog";
  dialog.setAttribute("aria-label", "Project image");

  const closeButton = document.createElement("button");
  closeButton.className = "dialog-close";
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Close image");
  closeButton.textContent = "×";

  const dialogImage = document.createElement("img");
  dialogImage.alt = "Enlarged project image";
  dialogImage.hidden = true;

  const dialogCaption = document.createElement("p");
  dialogCaption.className = "dialog-caption";

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
  dialog.append(closeButton, dialogImage, dialogCaption);
  document.body.append(dialog);

  for (const project of projects) {
    const card = document.createElement("article");
    card.className = "project-card";

    const imageButton = document.createElement("button");
    imageButton.className = "project-image-button";
    imageButton.type = "button";
    imageButton.setAttribute("aria-label", `View larger image: ${project.title}`);

    const image = document.createElement("img");
    image.className = "project-image";
    image.src = project.image;
    image.alt = project.alt;
    image.style.objectPosition = project.objectPosition || "center center";

    const placeholder = document.createElement("span");
    placeholder.className = "project-image-placeholder";
    placeholder.textContent = project.title;
    placeholder.hidden = true;

    image.addEventListener("error", () => {
      image.hidden = true;
      placeholder.hidden = false;
      imageButton.disabled = true;
    }, { once: true });
    imageButton.addEventListener("click", () => {
      dialogImage.src = project.image;
      dialogImage.alt = project.alt;
      dialogImage.hidden = false;
      dialogCaption.textContent = project.title;
      dialog.showModal();
      closeButton.focus();
    });

    imageButton.append(image, placeholder);

    const heading = document.createElement("h2");
    heading.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.text;

    card.append(imageButton, heading, description);
    projectList.append(card);
  }
}
