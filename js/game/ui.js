(() => {
  const gameSection = document.querySelector("#city-game");
  const plainSection = document.querySelector("#plain-about");
  const plainContent = document.querySelector("#plain-about-content");
  const plainHeading = document.querySelector("#plain-about-title");
  const dialog = document.querySelector("#spot-card");
  const dialogTitle = document.querySelector("#spot-card-title");
  const dialogContent = document.querySelector("#spot-card-content");
  const dialogAction = document.querySelector("#spot-card-action");
  const dialogClose = document.querySelector("#spot-card-close");
  const stars = document.querySelector("#city-stars");
  const completeMessage = document.querySelector("#city-complete");
  const message = document.querySelector("#city-message");
  const canvas = document.querySelector("#city-map");
  let activeSpot;
  let activeWasVisited = false;
  let readHandler;

  function createPlainContent(spots) {
    for (const spot of spots) {
      const section = document.createElement("section");
      const heading = document.createElement("h2");
      heading.textContent = spot.title;
      section.append(heading);

      for (const text of spot.text) {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        section.append(paragraph);
      }

      if (spot.link) {
        const link = document.createElement("a");
        link.className = "button plain-project-link";
        link.href = spot.link.href;
        link.textContent = spot.link.label;
        section.append(link);
      }

      plainContent.append(section);
    }
    window.cityGameSecret.appendPlainSection(plainContent);
  }

  function openSpot(spot, visited, onRead) {
    activeSpot = spot;
    activeWasVisited = visited;
    readHandler = onRead;
    dialogTitle.textContent = spot.title;
    dialogContent.replaceChildren();

    for (const text of spot.text) {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      dialogContent.append(paragraph);
    }

    if (spot.link) {
      const link = document.createElement("a");
      link.className = "button";
      link.href = spot.link.href;
      link.textContent = spot.link.label;
      dialogContent.append(link);
    }

    dialogAction.textContent = visited ? "Close" : "Read and build";
    if (!dialog.open) {
      dialog.showModal();
      dialogAction.focus();
    }
  }

  document.querySelector("#skip-game").addEventListener("click", () => {
    gameSection.hidden = true;
    plainSection.hidden = false;
    plainHeading.focus();
  });

  document.querySelector("#play-game").addEventListener("click", () => {
    plainSection.hidden = true;
    gameSection.hidden = false;
    window.dispatchEvent(new Event("resize"));
    canvas.focus();
  });

  dialogAction.addEventListener("click", () => {
    if (!activeWasVisited && activeSpot && readHandler) {
      readHandler(activeSpot);
    }
    dialog.close();
  });

  dialogClose.addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener("close", () => canvas.focus());

  window.cityGameUI = {
    createPlainContent,
    openSpot,
    updateProgress(count, total) {
      stars.textContent = `★ ${count} / ${total} spots visited`;
      const complete = count === total;
      completeMessage.hidden = !complete;
      message.textContent = complete ? "" : "Find a spot on the map.";
      canvas.setAttribute(
        "aria-label",
        count >= 4
          ? "Top-down city plan. The Behind the scenes door is unlocked in the bottom-right area. Use arrow keys or WASD to move."
          : "Top-down city plan. A locked door is in the bottom-right area. Build 4 spots to unlock it. Use arrow keys or WASD to move.",
      );
    },
    showSecretLocked(count) {
      message.textContent = `Build 4 spots to unlock (${count} / 4)`;
    },
    isDialogOpen() {
      return dialog.open || window.cityGameSecret.isOpen();
    },
  };
})();
