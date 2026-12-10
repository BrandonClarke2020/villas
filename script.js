// Locks in a the height for each section
document.addEventListener("DOMContentLoaded", () => {
  const homeSection = document.querySelector("#home");
  const initialHeight = homeSection.clientHeight;

  let allSections = document.querySelectorAll("main > section");

  allSections.forEach(section => {
    section.style.height = `${initialHeight}px`;
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const articleImages = document.querySelectorAll("article img");
  articleImages.forEach((image, index) => {
    console.log(index);
    image.style.setProperty("--rotate", `${1 + 5 * index}deg`);
  });

  articleImages.forEach(image => {
    image.addEventListener("mouseenter", e => {
      if (image.classList.contains("top")) {
      }
    });
  });
});
