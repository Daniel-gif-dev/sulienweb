document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Reveal pins and sections as you scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Give polaroids a tiny tactile lift on click/tap
  const polaroids = document.querySelectorAll(".pin-card");
  polaroids.forEach((card) => {
    card.addEventListener("click", () => {
      polaroids.forEach((c) => (c.style.zIndex = ""));
      card.style.zIndex = "30";
    });
  });
});
