document.addEventListener("DOMContentLoaded", function () {
  const verticalModeBtn = document.getElementById("verticalModeBtn");
  const horizontalModeBtn = document.getElementById("horizontalModeBtn");
  const verticalPages = document.getElementById("verticalPages");
  const mangaCarousel = document.getElementById("mangaCarousel");
  const themeToggle = document.getElementById("themeToggle");
  const body = document.body;

  horizontalModeBtn.addEventListener("click", function () {
    verticalPages.classList.add("d-none");
    mangaCarousel.classList.remove("d-none");
    horizontalModeBtn.classList.replace("btn-outline-primary", "btn-primary");
    verticalModeBtn.classList.replace("btn-primary", "btn-outline-primary");
  });

  verticalModeBtn.addEventListener("click", function () {
    mangaCarousel.classList.add("d-none");
    verticalPages.classList.remove("d-none");
    verticalModeBtn.classList.replace("btn-outline-primary", "btn-primary");
    horizontalModeBtn.classList.replace("btn-primary", "btn-outline-primary");
  });

  themeToggle.addEventListener("click", function () {
    if (body.classList.contains("dark-theme")) {
      body.classList.replace("dark-theme", "light-theme");
      body.classList.replace("bg-dark", "bg-light");
      body.classList.replace("text-light", "text-dark");
      themeToggle.innerHTML = '<i class="bi bi-moon-fill"></i>';
      themeToggle.classList.replace("btn-outline-light", "btn-outline-dark");
    } else {
      body.classList.replace("light-theme", "dark-theme");
      body.classList.replace("bg-light", "bg-dark");
      body.classList.replace("text-dark", "text-light");
      themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
      themeToggle.classList.replace("btn-outline-dark", "btn-outline-light");
    }
  });
});
