(() => {
  const canvas = document.querySelector("#city-map");
  const context = canvas.getContext("2d");
  const spots = window.portfolioCitySpots;
  const map = window.cityGameMap;
  const ui = window.cityGameUI;
  const player = { x: 8, y: 5 };
  const visited = new Set();
  const buildStarted = new Map();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const movementKeys = {
    ArrowUp: "up",
    w: "up",
    W: "up",
    ArrowDown: "down",
    s: "down",
    S: "down",
    ArrowLeft: "left",
    a: "left",
    A: "left",
    ArrowRight: "right",
    d: "right",
    D: "right",
  };
  let repeatTimer;
  let animationFrame;

  canvas.width = map.width;
  canvas.height = map.height;
  ui.createPlainContent(spots);
  ui.updateProgress(0, spots.length);

  function currentBuildProgress(now) {
    const progress = new Map();
    for (const [id, startedAt] of buildStarted) {
      progress.set(id, reducedMotion.matches ? 1 : Math.min(1, (now - startedAt) / 520));
    }
    return progress;
  }

  function render(now = performance.now()) {
    animationFrame = undefined;
    const progress = currentBuildProgress(now);
    const displayedWidth = canvas.getBoundingClientRect().width;
    const visualScale = displayedWidth > 0 ? map.width / displayedWidth : 1;
    map.draw(context, player, spots, progress, visualScale, visited.size >= 4);
    const stillBuilding = Array.from(progress.values()).some((value) => value < 1);
    if (stillBuilding) {
      animationFrame = requestAnimationFrame(render);
    } else {
      animationFrame = undefined;
    }
  }

  function animate() {
    if (animationFrame === undefined) {
      animationFrame = requestAnimationFrame(render);
    }
  }

  function redraw() {
    if (animationFrame !== undefined) {
      cancelAnimationFrame(animationFrame);
      animationFrame = undefined;
    }
    render();
  }

  function markRead(spot) {
    if (visited.has(spot.id)) {
      return;
    }
    visited.add(spot.id);
    buildStarted.set(spot.id, performance.now());
    ui.updateProgress(visited.size, spots.length);
    if (reducedMotion.matches) {
      redraw();
    } else {
      animate();
    }
  }

  function showPlaceAtPlayer() {
    const spot = spots.find((item) => item.x === player.x && item.y === player.y);
    if (spot && !ui.isDialogOpen()) {
      ui.openSpot(spot, visited.has(spot.id), markRead);
    } else if (
      player.x === map.secretDoor.x
      && player.y === map.secretDoor.y
      && !ui.isDialogOpen()
    ) {
      if (visited.size >= 4) {
        window.cityGameSecret.open();
      } else {
        ui.showSecretLocked(visited.size);
      }
    }
  }

  function move(direction) {
    if (ui.isDialogOpen() || document.querySelector("#city-game").hidden) {
      return;
    }
    const next = { x: player.x, y: player.y };
    if (direction === "up") next.y -= 1;
    if (direction === "down") next.y += 1;
    if (direction === "left") next.x -= 1;
    if (direction === "right") next.x += 1;
    if (next.x < 0 || next.x >= map.columns || next.y < 0 || next.y >= map.rows) {
      return;
    }
    player.x = next.x;
    player.y = next.y;
    redraw();
    showPlaceAtPlayer();
  }

  function stopKeyboardMovement() {
    clearInterval(repeatTimer);
    repeatTimer = undefined;
  }

  document.addEventListener("keydown", (event) => {
    const direction = movementKeys[event.key];
    if (!direction || !canvas.contains(document.activeElement)) {
      return;
    }
    event.preventDefault();
    if (event.repeat) {
      return;
    }
    move(direction);
    stopKeyboardMovement();
    repeatTimer = setInterval(() => move(direction), 165);
  });

  document.addEventListener("keyup", (event) => {
    if (movementKeys[event.key]) {
      stopKeyboardMovement();
    }
  });

  window.addEventListener("blur", stopKeyboardMovement);

  document.querySelectorAll(".direction-button").forEach((button) => {
    button.addEventListener("click", () => move(button.dataset.direction));
  });

  window.addEventListener("resize", redraw);

  render();
})();
