document.addEventListener("DOMContentLoaded", function () {
  const themeToggleBtn = document.getElementById("themeToggle");
  const themeIcon = themeToggleBtn?.querySelector("i");

  if (themeToggleBtn && themeIcon) {
    themeToggleBtn.addEventListener("click", function () {
      document.body.classList.toggle("dark-theme");

      if (document.body.classList.contains("dark-theme")) {
        document.body.classList.remove("light-theme", "bg-light", "text-dark");
        document.body.classList.add("bg-dark", "text-light");

        themeIcon.classList.remove("bi-moon-fill");
        themeIcon.classList.add("bi-sun-fill");
        themeToggleBtn.classList.remove("btn-outline-primary");
        themeToggleBtn.classList.add("btn-outline-warning");
      } else {
        document.body.classList.remove("bg-dark", "text-light");
        document.body.classList.add("light-theme", "bg-light", "text-dark");

        themeIcon.classList.remove("bi-sun-fill");
        themeIcon.classList.add("bi-moon-fill");
        themeToggleBtn.classList.remove("btn-outline-warning");
        themeToggleBtn.classList.add("btn-outline-primary");
      }
    });
  }

  // COMMENT
  const commentForm = document.getElementById("commentForm");
  const commentInput = document.getElementById("commentInput");
  const commentBox = document.querySelector(".comment-box");

  if (commentForm && commentInput && commentBox) {
    commentForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const commentText = commentInput.value.trim();
      if (!commentText) return;

      const commentDiv = document.createElement("div");
      commentDiv.classList.add("mb-2", "pb-2", "border-bottom");

      const isDark = document.body.classList.contains("dark-theme");
      const nameColor = isDark ? "text-warning" : "text-primary";
      const textColor = isDark ? "text-light" : "text-muted";

      commentDiv.innerHTML = `
        <span class="fw-bold ${nameColor} small">Siz (Öğrenci)</span>
        <p class="mb-0 small ${textColor}">${commentText}</p>
      `;

      commentBox.appendChild(commentDiv);
      commentInput.value = "";
      commentBox.scrollTop = commentBox.scrollHeight;
    });
  }

  // SEARCH (DÜZELTİLDİ)
  document.getElementById("searchBtn")?.addEventListener("click", function () {
    const searchText = document
      .getElementById("searchInput")
      .value.toLowerCase()
      .trim();

    document.querySelectorAll(".manga-card").forEach((card) => {
      const title = card
        .querySelector(".card-title")
        .textContent.toLowerCase()
        .trim();

      const col = card.closest(".col");

      col.style.display =
        title.includes(searchText) || searchText === "" ? "" : "none";
    });
  });

  // CATEGORY FILTER
  document.querySelectorAll(".kategori-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const kategori = this.dataset.kategori;

      document.querySelectorAll(".manga-card").forEach((card) => {
        const baslik = card
          .querySelector(".card-title")
          .textContent.trim()
          .toLowerCase();

        const col = card.closest(".col");

        if (
          kategori === "all" ||
          (kategori === "macera" && baslik === "one piece") ||
          (kategori === "aksiyon" && baslik === "naruto") ||
          (kategori === "fantastik" && baslik === "attack on titan") ||
          (kategori === "karanlik" && baslik === "berserk") ||
          (kategori === "dogaustu" && baslik === "jujutsu kaisen")
        ) {
          col.style.display = "";
        } else {
          col.style.display = "none";
        }
      });
    });
  });

  // CLEAR SEARCH
  document
    .getElementById("clearSearchBtn")
    ?.addEventListener("click", function () {
      document.getElementById("searchInput").value = "";

      document.querySelectorAll(".manga-card").forEach((card) => {
        card.closest(".col").style.display = "";
      });
    });

  // CARD CLICK
  document.querySelectorAll(".manga-card").forEach((card) => {
    card.addEventListener("click", function () {
      const title = this.querySelector(".card-title")?.innerText;
      alert(title + " detay sayfasına yönlendiriliyorsunuz...");
    });
  });
});
