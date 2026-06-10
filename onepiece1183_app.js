document.addEventListener("DOMContentLoaded", function () {
  const themeToggleBtn = document.getElementById("themeToggle");
  const themeIcon = themeToggleBtn?.querySelector("i");
  const verticalModeBtn = document.getElementById("verticalModeBtn");
  const horizontalModeBtn = document.getElementById("horizontalModeBtn");
  const verticalPages = document.getElementById("verticalPages");
  const mangaCarousel = document.getElementById("mangaCarousel");

  if (themeToggleBtn && themeIcon) {
    themeToggleBtn.addEventListener("click", function () {
      document.body.classList.toggle("dark-theme");

      if (document.body.classList.contains("dark-theme")) {
        document.body.classList.remove("light-theme");
        themeIcon.classList.remove("bi-moon-fill");
        themeIcon.classList.add("bi-sun-fill");
        themeToggleBtn.classList.remove("btn-outline-primary");
        themeToggleBtn.classList.add("btn-outline-warning");
      } else {
        document.body.classList.add("light-theme");
        themeIcon.classList.remove("bi-sun-fill");
        themeIcon.classList.add("bi-moon-fill");
        themeToggleBtn.classList.remove("btn-outline-warning");
        themeToggleBtn.classList.add("btn-outline-primary");
      }
    });
  }

  if (verticalModeBtn && horizontalModeBtn && verticalPages && mangaCarousel) {
    verticalModeBtn.addEventListener("click", function () {
      verticalPages.classList.remove("d-none");
      verticalPages.classList.add("d-flex");
      mangaCarousel.classList.add("d-none");

      verticalModeBtn.classList.remove("btn-outline-primary");
      verticalModeBtn.classList.add("btn-primary");

      horizontalModeBtn.classList.remove("btn-primary");
      horizontalModeBtn.classList.add("btn-outline-primary");
    });

    horizontalModeBtn.addEventListener("click", function () {
      verticalPages.classList.add("d-none");
      verticalPages.classList.remove("d-flex");
      mangaCarousel.classList.remove("d-none");

      horizontalModeBtn.classList.remove("btn-outline-primary");
      horizontalModeBtn.classList.add("btn-primary");

      verticalModeBtn.classList.remove("btn-primary");
      verticalModeBtn.classList.add("btn-outline-primary");
    });
  }
});
