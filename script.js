const fades = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
  fades.forEach(section => {
    const top = section.getBoundingClientRect().top;
    const trigger = window.innerHeight * 0.85;
    if (top < trigger) {
      section.classList.add("show");
    }
  });
});
