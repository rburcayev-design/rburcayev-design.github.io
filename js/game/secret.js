(() => {
  const dialog = document.querySelector("#secret-room");
  const closeButton = document.querySelector("#secret-room-close");
  const image = document.querySelector("#secret-photo-image");
  const caption = document.querySelector("#secret-photo-caption");
  const count = document.querySelector("#secret-photo-count");
  const emptyMessage = document.querySelector("#secret-empty");
  const previousButton = document.querySelector("#secret-previous");
  const nextButton = document.querySelector("#secret-next");
  const canvas = document.querySelector("#city-map");
  const intro = "Behind the scenes. I go to the gym three times a week, because it keeps me disciplined.";
  let photosPromise;
  let photos = [];
  let activeIndex = 0;
  let touchStartX;
  let isOpening = false;

  function loadPhotos() {
    if (!photosPromise) {
      photosPromise = Promise.all(window.portfolioSecretPhotos.map((photo) => new Promise((resolve) => {
        const probe = new Image();
        probe.onload = () => resolve(photo);
        probe.onerror = () => resolve(null);
        probe.src = photo.src;
      }))).then((results) => results.filter(Boolean));
    }
    return photosPromise;
  }

  function renderPhoto() {
    const photo = photos[activeIndex];
    image.src = photo.src;
    image.alt = photo.alt;
    image.hidden = false;
    caption.textContent = photo.caption;
    count.textContent = `${activeIndex + 1} / ${photos.length}`;
    previousButton.disabled = photos.length < 2;
    nextButton.disabled = photos.length < 2;
  }

  async function open() {
    if (dialog.open || isOpening) {
      return;
    }
    isOpening = true;
    try {
      photos = await loadPhotos();
      activeIndex = 0;
      emptyMessage.hidden = photos.length > 0;
      document.querySelector(".secret-photo").hidden = photos.length === 0;
      previousButton.hidden = photos.length < 2;
      nextButton.hidden = photos.length < 2;
      count.textContent = photos.length ? `1 / ${photos.length}` : "";
      if (photos.length) {
        renderPhoto();
      }
      dialog.showModal();
      closeButton.focus();
    } finally {
      isOpening = false;
    }
  }

  function stepPhoto(amount) {
    if (photos.length < 2) {
      return;
    }
    activeIndex = (activeIndex + amount + photos.length) % photos.length;
    renderPhoto();
  }

  function appendPlainSection(container) {
    const section = document.createElement("section");
    section.className = "plain-secret-section";
    const heading = document.createElement("h2");
    heading.textContent = "Behind the scenes";
    const introText = document.createElement("p");
    introText.textContent = intro;
    const gallery = document.createElement("div");
    gallery.className = "plain-secret-gallery";
    section.append(heading, introText, gallery);
    container.append(section);

    loadPhotos().then((availablePhotos) => {
      for (const photo of availablePhotos) {
        const figure = document.createElement("figure");
        const photoImage = document.createElement("img");
        photoImage.src = photo.src;
        photoImage.alt = photo.alt;
        const photoCaption = document.createElement("figcaption");
        photoCaption.textContent = photo.caption;
        figure.append(photoImage, photoCaption);
        gallery.append(figure);
      }
    });
  }

  previousButton.addEventListener("click", () => stepPhoto(-1));
  nextButton.addEventListener("click", () => stepPhoto(1));
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepPhoto(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepPhoto(1);
    }
  });
  dialog.addEventListener("close", () => canvas.focus());
  const gallery = document.querySelector("#secret-gallery");
  gallery.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  gallery.addEventListener("touchend", (event) => {
    if (touchStartX === undefined) {
      return;
    }
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 40) {
      stepPhoto(delta < 0 ? 1 : -1);
    }
    touchStartX = undefined;
  }, { passive: true });

  window.cityGameSecret = {
    appendPlainSection,
    isOpen() {
      return dialog.open || isOpening;
    },
    open,
  };
})();
