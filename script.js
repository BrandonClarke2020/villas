// Locks in a the height for each section
document.addEventListener("DOMContentLoaded", () => {
  addImageRotationAndLayers();
  handleSlides();
  handleCaptions();
  loopVideo();
  document
    .querySelector(".image-wrapper")
    .addEventListener("topchange", e => handleCaptions());

  document.querySelector("#hamburger").addEventListener("click", () => {
    document.getElementById("modal").classList.toggle("closed");
    document.getElementById("modal-menu").classList.toggle("opened");
  });

  document.querySelector("#modal").addEventListener("click", closeModal);
  document.querySelector("#modal-menu").addEventListener("click", closeModal);
});

function loopVideo() {
  const video = document.getElementById("contact-video");

  const checkCurrentTime = () => {
    if (video.currentTime >= 11) video.currentTime = 0;
    video.requestVideoFrameCallback(checkCurrentTime);
  };
  video.requestVideoFrameCallback(checkCurrentTime);
}

function closeModal(e) {
  document.querySelector("#modal").classList.toggle("closed");
  document.querySelector("#modal-menu").classList.toggle("opened");
}

function addImageRotationAndLayers() {
  const articleImages = document.querySelectorAll("article img");
  articleImages.forEach((image, index) => {
    image.style.setProperty(
      "--rotate",
      `${(20 / articleImages.length) * index}deg`,
    );
    image.style.setProperty("--layer", Math.abs(articleImages.length - index));
  });
}

function handleSlides() {
  const wrapper = document.querySelector(".image-wrapper");
  const images = [...wrapper.querySelectorAll("img")];
  const n = images.length;
  let current = 0;
  let animating = false;

  function updateLayers() {
    images.forEach((img, i) => {
      const depth = (current - i + n) % n;
      img.style.setProperty("--layer", n - depth);
    });
  }

  function markTop() {
    images.forEach((img, i) => img.classList.toggle("top", i === current));
    // Something new I learned. I didn't even know this was possible with vanilla JavaScript
    wrapper.dispatchEvent(
      new CustomEvent("topchange", { detail: images[current] }),
    );
  }

  function runAnimation(img, className, advance) {
    animating = true;
    img.classList.add(className);
    img.addEventListener(
      "animationend",
      () => {
        advance();
        updateLayers();
        markTop();
        img.classList.remove(className);
        animating = false;
      },
      { once: true },
    );
  }

  document.querySelector("#next").addEventListener("click", () => {
    if (animating) return;
    runAnimation(images[(current + 1) % n], "animate", () => {
      current = (current + 1) % n;
    });
  });

  document.querySelector("#back").addEventListener("click", () => {
    if (animating) return;
    runAnimation(images[current], "animate-back", () => {
      current = (current - 1 + n) % n;
    });
  });

  updateLayers();
  markTop();
}

function handleCaptions() {
  const villas = [
    {
      name: "Garden Villa",
      price: 239,
      guests: 3,
      beds: "1 Queen or 2 Twin Beds",
    },
    {
      name: "Courtyard Villa",
      price: 339,
      guests: 5,
      beds: "2 Queen or 3 Twin Beds",
    },
    {
      name: "Poolside Villa",
      price: 399,
      guests: 5,
      beds: "2 King or 3 Queen Beds",
    },
    {
      name: "Luxary Villa",
      price: 499,
      guests: 4,
      beds: "4 King Beds",
    },
  ];
  const currentVilla = document.querySelector(".top");
  const villaObject = villas.find(
    villaObject => villaObject.name === `${currentVilla.alt}`,
  );

  const captionWrapper = document.getElementById("caption");
  captionWrapper.children[0].innerHTML = villaObject.name;
  captionWrapper.children[1].innerHTML = `Starts at ${villaObject.price}/night`;
  captionWrapper.children[2].innerHTML = `Max $${villaObject.guests} Guests`;
  captionWrapper.children[3].innerHTML = `${villaObject.beds}`;

  //   captionWrapper.children[0].innerHTML = ``;
}
