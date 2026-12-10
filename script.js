// Locks in a the height for each section
document.addEventListener("DOMContentLoaded", () => {
  const homeSection = document.querySelector("#home");
  const initialHeight = homeSection.clientHeight;

  let allSections = document.querySelectorAll("main > section");

  allSections.forEach(section => {
    section.style.height = `${initialHeight}px`;
    console.log(initialHeight);
  });
});
