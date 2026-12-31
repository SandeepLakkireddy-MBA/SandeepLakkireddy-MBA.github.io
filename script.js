const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
const year = document.querySelector("[data-year]");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

const photoWall = document.querySelector(".photo-wall");
const photoWallToggle = document.querySelector(".photo-wall-toggle");

if (photoWall && photoWallToggle) {
  photoWallToggle.addEventListener("click", () => {
    const paused = photoWall.classList.toggle("is-paused");
    photoWallToggle.setAttribute("aria-pressed", String(paused));
    photoWallToggle.textContent = paused ? "Play photo motion" : "Pause photo motion";
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        photoWall.classList.toggle("is-offscreen", !entry.isIntersecting);
      });
    }, { rootMargin: "120px 0px" });
    observer.observe(photoWall);
  }
}

if (toggle && header) {
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  header.querySelectorAll(".site-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      header.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      header.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}
