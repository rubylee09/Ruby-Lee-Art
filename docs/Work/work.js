const allWorks = [
  {
    type: "video",
    videoId: "NgZQaCxQzJc",
    title: "Women Should Remain Silent in the Churches",
    medium: "Video",
    year: "[2026]"
  },
  {
    type: "image",
    image: "IMG_3202 copy.jpg",
    title: "Women Should Remain Silent in the Churches (Still I)",
    medium: "Photo",
    year: "[2026]",
    alt: "Women Should Be Remain Silent in the Churches, Still I"
  },
  {
    type: "image",
    image: "Picture2.jpg",
    title: "Women Should Remain Silent in the Churches (Still II)",
    medium: "Photo",
    year: "[2026]",
    alt: "Women Should Be Remain Silent in the Churches, Still II"
  },
  {
    type: "video",
    videoId: "kRJT2r0Afik",
    title: "All the World’s a Stage",
    medium: "Video",
    year: "[2025]"
  },
  {
    type: "image",
    image: "Picture3.jpg",
    title: "All the World’s a Stage (Still)",
    medium: "Photo",
    year: "[2025]",
    alt: "All the World’s a Stage, still"
  },
  {
    type: "video",
    videoId: "W3StSbl4MDc",
    title: "I Don't Want to Play With the Cards I'm Dealt",
    medium: "Video",
    year: "[2025]"
  },
  {
    type: "video",
    videoId: "9-nMJ81bjXE",
    title: "Holy Thursday: Is This a Holy Thing to see?",
    medium: "Video",
    year: "[2026]"
  },
  {
    type: "image",
    image: "LEGS.jpg",
    title: "As You Like It",
    medium: "Photo",
    year: "[2026]",
    alt: "As You Like It"
  },
  {
    type: "image",
    image: "America.png",
    title: "Bet You Wouldn’t Do That if You Were Being Recorded (He is Meant to Protect You)",
    medium: "Photo",
    year: "[2026]",
    alt: "Bet You Wouldn’t Do That if You Were Being Recorded (He is Meant to Protect You)"
  },
  {
    type: "image",
    image: "Picture1.jpg",
    title: "Home Sweet Home I",
    medium: "Photo",
    year: "[2026]",
    alt: "Home Sweet Home I"
  },
  {
    type: "image",
    image: "Picture4.jpg",
    title: "Home Sweet Home II",
    medium: "Photo",
    year: "[2026]",
    alt: "Home Sweet Home II"
  },
  {
    type: "image",
    image: "flower.jpg",
    title: "Untitled (Still Life II)",
    medium: "Photo",
    year: "[2026]",
    alt: "Untitled (Still Life II)"
  }
];

const galleryItems = allWorks.flatMap((work) => {
  if (work.type === "image") {
    const images = work.images ?? [work.image];

    return images.map((imageSrc, index) => ({
      work,
      imageSrc,
      imageAlt: `${work.alt}${images.length > 1 ? `, image ${index + 1}` : ""}`
    }));
  }

  return [{ work }];
});

const workList = document.querySelector("#work-list");
const dialog = document.querySelector("#artwork-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogMedium = document.querySelector("#dialog-medium");
const dialogYear = document.querySelector("#dialog-year");
const dialogVisual = document.querySelector("#dialog-visual");
const previousWorkButton = document.querySelector("#previous-work");
const nextWorkButton = document.querySelector("#next-work");

let currentArtworkIndex = 0;

function makeYearButton(work) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "year-toggle";
  button.textContent = work.year;
  button.setAttribute("aria-pressed", "false");

  button.addEventListener("click", () => {
    const selected = button.classList.toggle("is-selected");
    button.setAttribute("aria-pressed", String(selected));
  });

  return button;
}

function makePreview(work) {
  const workImages =
    work.type === "image" ? (work.images ?? [work.image]) : [];

  if (workImages.length > 1) {
    const pair = document.createElement("div");
    pair.className = "preview-button preview-button-pair";

    workImages.forEach((src, index) => {
      const imageButton = document.createElement("button");
      imageButton.type = "button";
      imageButton.className = "preview-image-button";
      imageButton.setAttribute(
        "aria-label",
        `Open ${work.title}, image ${index + 1}`
      );

      const image = document.createElement("img");
      image.src = src;
      image.alt = `${work.alt}, image ${index + 1}`;

      imageButton.append(image);
      imageButton.addEventListener("click", () => openArtwork(work, src));
      pair.append(imageButton);
    });

    return pair;
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = `preview-button${
    work.type === "video" ? " video-preview" : ""
  }`;
  button.setAttribute("aria-label", `Open ${work.title}`);

  const image = document.createElement("img");
  image.alt =
    work.type === "image" ? work.alt : `${work.title} video preview`;
  image.src =
    work.type === "image"
      ? work.image
      : `https://img.youtube.com/vi/${work.videoId}/hqdefault.jpg`;

  button.append(image);

  if (work.type === "video") {
    const play = document.createElement("span");
    play.className = "play-symbol";
    play.setAttribute("aria-hidden", "true");
    play.textContent = "▶";
    button.append(play);
  }

  button.addEventListener("click", () => openArtwork(work));
  return button;
}

function renderAllWorks() {
  workList.replaceChildren();

  allWorks.forEach((work) => {
    const row = document.createElement("article");
    row.className = "work-row";

    const title = document.createElement("h2");
    title.className = "work-title";
    title.textContent = work.title;

    const preview = makePreview(work);

    const meta = document.createElement("div");
    meta.className = "work-meta";

    const medium = document.createElement("span");
    medium.textContent = work.medium;

    meta.append(
      medium,
      document.createTextNode(" · "),
      makeYearButton(work)
    );

    row.append(title, preview, meta);
    workList.append(row);
  });
}

function showArtwork(item) {
  const work = item.work;

  dialogTitle.textContent = work.title;
  dialogMedium.textContent = work.medium;
  dialogYear.textContent = work.year;
  dialogYear.classList.remove("is-selected");
  dialogYear.setAttribute("aria-pressed", "false");
  dialogVisual.replaceChildren();

  if (work.type === "video") {
    const video = document.createElement("iframe");
    video.src = `https://www.youtube.com/embed/${work.videoId}`;
    video.title = work.title;
    video.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    video.referrerPolicy = "strict-origin-when-cross-origin";
    video.allowFullscreen = true;
    dialogVisual.append(video);
  } else {
    const image = document.createElement("img");
    image.src = item.imageSrc;
    image.alt = item.imageAlt;
    dialogVisual.append(image);
  }
}

function openArtwork(work, selectedImage = null) {
  currentArtworkIndex = galleryItems.findIndex(
    (item) =>
      item.work === work &&
      (!selectedImage || item.imageSrc === selectedImage)
  );

  if (currentArtworkIndex < 0) {
    currentArtworkIndex = 0;
  }

  showArtwork(galleryItems[currentArtworkIndex]);
  dialog.showModal();
}

function moveArtwork(direction) {
  currentArtworkIndex =
    (currentArtworkIndex + direction + galleryItems.length) %
    galleryItems.length;

  showArtwork(galleryItems[currentArtworkIndex]);
}

dialogYear.addEventListener("click", () => {
  const selected = dialogYear.classList.toggle("is-selected");
  dialogYear.setAttribute("aria-pressed", String(selected));
});

document.querySelector("#close-dialog").addEventListener("click", () => {
  dialog.close();
});

previousWorkButton.addEventListener("click", () => moveArtwork(-1));
nextWorkButton.addEventListener("click", () => moveArtwork(1));

dialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveArtwork(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    moveArtwork(1);
  }
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

dialog.addEventListener("close", () => {
  dialogVisual.replaceChildren();
});

renderAllWorks();