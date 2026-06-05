// Welcome message on page load
alert("Welcome to Elsa's Portfolio 💖✨");

let colorChanged = false;
let sortAsc = true;

// Change background color
function changeColor() {
    if (!colorChanged) {
        document.body.style.background = "linear-gradient(135deg, #29669f, #3fc390)";

        document.querySelectorAll("th").forEach(th => {
            th.style.backgroundColor = "purple";
        });

        colorChanged = true;
    } else {
        document.body.style.background = "linear-gradient(135deg, #fbc2eb, #a18cd1)";

        document.querySelectorAll("th").forEach(th => {
            th.style.backgroundColor = "#ff9a9e";
        });

        colorChanged = false;
    }
}
let programmingVisible = true;

function toggleProgramming() {
    let list = document.getElementById("programmingList");

    if (programmingVisible) {
        list.style.display = "none";
        programmingVisible = false;
    } else {
        list.style.display = "block";
        programmingVisible = true;
    }
}

// Count skills
function countSkills() {
    let skills = document.querySelectorAll("ol li");
    alert("You have " + skills.length + " listed skills 💡");
}

// Toggle images
function toggleImages() {
    let images = document.querySelectorAll("img");

    images.forEach(img => {
        img.style.display = (img.style.display === "none") ? "inline-block" : "none";
    });
}

// Scroll button logic
window.onscroll = function () {
    let topBtn = document.getElementById("topBtn");
    if (!topBtn) return;

    if (document.documentElement.scrollTop > 200) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

// Scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Sort table by Year
function sortTable() {
    let table = document.querySelector("table");
    if (!table) return;

    let rows = Array.from(table.rows).slice(1);

    rows.sort((a, b) => {
        let yearA = parseInt(a.cells[2].innerText.split("-")[0]);
        let yearB = parseInt(b.cells[2].innerText.split("-")[0]);

        return sortAsc ? yearA - yearB : yearB - yearA;
    });

    rows.forEach(row => table.appendChild(row));

    sortAsc = !sortAsc;
}

// Button connections
window.addEventListener("load", function () {

    let colorBtn = document.getElementById("colorBtn");
    if (colorBtn) colorBtn.addEventListener("click", changeColor);

    let skillBtn = document.getElementById("skillBtn");
    if (skillBtn) skillBtn.addEventListener("click", countSkills);

    let imageBtn = document.getElementById("imageBtn");
    if (imageBtn) imageBtn.addEventListener("click", toggleImages);
});