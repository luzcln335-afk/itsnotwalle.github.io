document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");
  sections.forEach(sec => {
    sec.style.opacity = 0;
  });
  window.addEventListener("scroll", () => {
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        sec.style.transition = "opacity 1s ease-in";
        sec.style.opacity = 1;
      }
    });
  });
});

