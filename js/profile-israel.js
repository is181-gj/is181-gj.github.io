// Wait until the HTML document is fully loaded
document.addEventListener("DOMContentLoaded", () => {

  // 0. SIDEBAR SMOOTH SCROLLING

  const sidebarLinks = document.querySelectorAll(".sidebar a");

  sidebarLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // 1. LIGHT/DARK MODE

  const themeToggleBtn = document.createElement("button");
  themeToggleBtn.id = "theme-toggle";
  themeToggleBtn.textContent = "🌑 Dark";
  document.body.insertBefore(themeToggleBtn, document.body.firstChild);

  // Load saved theme or default to light
  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeButton(savedTheme);

  // Toggle theme on button click
  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeButton(newTheme);
  });

  function updateThemeButton(theme) {
    themeToggleBtn.textContent = theme === "light" ? "🌑 Dark" : "🌕 Light";
  }

  // 2. SKILLS TOGGLE

  const skillParents = document.querySelectorAll(".skill-parent");

  // Toggles the visibility of skill sublists when clicking on parent skills
  skillParents.forEach((parent) => {
    parent.addEventListener("click", () => {
      const sublist = parent.querySelector(".skill-sublist");
      if (sublist) {
        sublist.style.display =
          sublist.style.display === "none" ? "block" : "none";
      }
    });
  });

  // 3. EDUCATION SORT

  const sortBtn = document.getElementById("sort-btn");
  const tableBody = document.querySelector("#education-table tbody");

  let isAscending = true;

  // Sorts education records by year
  if (sortBtn && tableBody) {
    sortBtn.addEventListener("click", () => {

      const rows = Array.from(tableBody.querySelectorAll("tr"));

      rows.sort((rowA, rowB) => {

        const yearA = parseInt(
          rowA.cells[2].textContent.split("-")[0].trim()
        );

        const yearB = parseInt(
          rowB.cells[2].textContent.split("-")[0].trim()
        );

        return isAscending
          ? yearA - yearB
          : yearB - yearA;
      });

      rows.forEach(row => tableBody.appendChild(row));

      isAscending = !isAscending;

      sortBtn.textContent = isAscending
        ? "Sort Descending"
        : "Sort Ascending";
    });
  }


  // 4. READ MORE / READ LESS

  // Handles read more/read less for biography and hobby items
  const readMoreBtns = document.querySelectorAll(".read-more-btn");

  readMoreBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Find the hidden text in the same read-more-item container
      const container = btn.closest(".read-more-item");
      
      // Check for hobby text first, then bio text
      let hiddenText = container.querySelector(".hobby-text") || container.querySelector(".bio-text");

      if (window.getComputedStyle(hiddenText).display === "none") {
        hiddenText.style.display = "inline";
        btn.textContent = "Read Less";
      } else {
        hiddenText.style.display = "none";
        btn.textContent = "Read More";
      }
    });
  });


  // 5. SCROLL TO TOP

  // Creates a button that scrolls the page back to the top
  const scrollTopBtn = document.createElement("button");

  scrollTopBtn.id = "scrollTopBtn";
  scrollTopBtn.textContent = "↑ Top";

  document.body.appendChild(scrollTopBtn);

  // Displays button after user scrolls 200px
  window.addEventListener("scroll", () => {

    if (window.scrollY > 200) {
      scrollTopBtn.style.display = "block";
    } else {
      scrollTopBtn.style.display = "none";
    }
  });

  // Smoothly scrolls the page to the top
  scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });


  // 6. IMAGE LIGHTBOx

  // Creates a lightbox for viewing images in a larger size
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox-modal";

  lightbox.innerHTML = `
    <span class="lightbox-close">&times;</span>
    <img class="lightbox-content" id="lightbox-img" alt="Enlarged Image">
  `;

  document.body.appendChild(lightbox);

  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = lightbox.querySelector(".lightbox-close");

  // Select all images with this class
  const images = document.querySelectorAll(".lightbox-image");

  images.forEach(img => {

    img.style.cursor = "pointer";

    // Opens clicked image inside the lightbox
    img.addEventListener("click", () => {
      lightbox.style.display = "flex";
      lightboxImg.src = img.src;
    });
  });

  // Closes the lightbox when close button is clicked
  lightboxClose.addEventListener("click", () => {
    lightbox.style.display = "none";
  });

  // Closes the lightbox when clicking outside the image
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = "none";
    }
  });


});