/*=============================================
FEATURE 1: SKILLS TOGGLE
Clicking a skill item shows or hides its details
=============================================*/

var skillItems = document.querySelectorAll('.skill-item');

skillItems.forEach(function(item) {

  item.addEventListener('click', function(event) {


    event.stopPropagation();

    var details = this.querySelector('.skill-details');

    if (details) {
      details.classList.toggle('hidden');
    }

  });

});


/* =============================================
 FEATURE 2: EDUCATION TABLE SORT
 Clicking the sort button reorders rows by Year
 =============================================*/

var sortBtn = document.getElementById('sort-btn');
var table = document.getElementById('education-table');


var sortAscending = true;

sortBtn.addEventListener('click', function() {

  var rows = Array.from(table.rows).slice(1);

  rows.sort(function(rowA, rowB) {

    var yearA = rowA.cells[2].innerText;
    var yearB = rowB.cells[2].innerText;

    if (sortAscending) {
      return yearA.localeCompare(yearB);
    } else {
      return yearB.localeCompare(yearA);
    }

  });

  while (table.rows.length > 1) {
    table.deleteRow(1);
  }

  rows.forEach(function(row) {
    table.appendChild(row);
  });

  sortAscending = !sortAscending;

  if (sortAscending) {
    sortBtn.innerText = 'Sort by Year ▲▼';
  } else {
    sortBtn.innerText = 'Sort by Year ▼▲';
  }

});


/*=============================================
FEATURE 3: HOBBIES READ MORE / READ LESS
Clicking the button expands or collapses hobby text
=============================================*/

var readMoreBtns = document.querySelectorAll('.read-more-btn');

readMoreBtns.forEach(function(btn) {

  btn.addEventListener('click', function() {

    var hobbyText = this.parentElement;

    if (hobbyText.classList.contains('expanded')) {

      hobbyText.classList.remove('expanded');

      this.innerText = 'Read More';

    } else {

      hobbyText.classList.add('expanded');

      this.innerText = 'Read Less';

    }

  });

});


/*=============================================
FEATURE 4: IMAGE LIGHTBOX
Clicking an image opens it in a full-screen overlay
=============================================*/

var lightboxOverlay = document.getElementById('lightbox-overlay');
var lightboxImg = document.getElementById('lightbox-img');
var lightboxClose = document.getElementById('lightbox-close');

var lightboxImages = document.querySelectorAll('.lightbox-img');

lightboxImages.forEach(function(img) {

  img.addEventListener('click', function() {

    lightboxImg.src = this.src;

    lightboxImg.alt = this.alt;

    lightboxOverlay.classList.remove('hidden');

  });

});

lightboxClose.addEventListener('click', function() {

  lightboxOverlay.classList.add('hidden');

  lightboxImg.src = '';

});

lightboxOverlay.addEventListener('click', function(event) {

  if (event.target === lightboxOverlay) {

    lightboxOverlay.classList.add('hidden');

    lightboxImg.src = '';

  }

});


/*=============================================
FEATURE 5: SCROLL TO TOP BUTTON
Button appears after scrolling 200px and scrolls back to top
============================================= */

var scrollTopBtn = document.getElementById('scroll-top-btn');

window.addEventListener('scroll', function() {

  if (window.scrollY > 200) {

    scrollTopBtn.classList.remove('hidden');

  } else {

    scrollTopBtn.classList.add('hidden');

  }

});

scrollTopBtn.addEventListener('click', function() {

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

});


/*=============================================
FEATURE 6: DARK / LIGHT MODE TOGGLE
Clicking the button switches between dark and light mode
============================================= */

var modeToggle = document.getElementById('mode-toggle');

modeToggle.addEventListener('click', function() {

  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {

    modeToggle.innerText = '☀️ Light Mode';

  } else {

    modeToggle.innerText = '🌙 Dark Mode';

  }

});
