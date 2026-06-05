(function () {
    document.addEventListener('DOMContentLoaded', onpageload);

    // page start when doc ready
    function onpageload() {
        createScrollTopButton();
        ScrollTopVisibility();
        mouseabovesection();
        ThemeToggle();
        toggle();
        tablesort();
        lightbox();
    }

    // when mouse over, section get little glow
    function mouseabovesection() {
        var sections = document.querySelectorAll('.content-section');
        sections.forEach(function (section) {
            section.addEventListener('mouseover', function () {
                section.style.background = '#ffffff22';
                section.style.boxShadow = '0 14px 28px rgba(0,0,0,0.25)';
                section.style.transform = 'translateY(-2px)';
            });
            section.addEventListener('mouseout', function () {
                section.style.background = '';
                section.style.boxShadow = '';
                section.style.transform = '';
            });
        });

        var themeButton = document.getElementById('themeButton');
        if (themeButton) {
            themeButton.addEventListener('mouseover', function () {
                themeButton.style.background = '#ee4300';
                themeButton.style.color = '#212121';
            });
            themeButton.addEventListener('mouseout', function () {
                themeButton.style.background = '';
                themeButton.style.color = '';
            });
        }
    }

    // button change page to dark or light
    function ThemeToggle() {
        var button = document.getElementById('themeButton');
        if (!button) {
            return;
        }
        button.addEventListener('click', function () {
            document.body.classList.toggle('nightmode');
            if (document.body.classList.contains('nightmode')) {
                button.textContent = 'Day mode';
            } else {
                button.textContent = 'Night mode';
            }
        });
    }

    // add button for go top
    function createScrollTopButton() {
        var button = document.createElement('button');
        button.id = 'scrollTopButton';
        button.type = 'button';
        button.textContent = 'TOP OF PAGE';
        button.style.position = 'fixed';
        button.style.right = '20px';
        button.style.bottom = '20px';
        button.style.padding = '10px 14px';
        button.style.border = 'none';
        button.style.borderRadius = '24px';
        button.style.background = '#828488';
        button.style.color = '#f87a03';
        button.style.cursor = 'pointer';
        button.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        button.style.zIndex = '1000';
        button.style.display = 'none';
        button.addEventListener('click', scrollToTop);
        document.body.appendChild(button);
    }

    // go top page when click button
    function scrollToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // show top button after you scroll down
    function ScrollTopVisibility() {
        window.addEventListener('scroll', function () {
            var button = document.getElementById('scrollTopButton');
            if (!button) {
                return;
            }
            button.style.display = window.scrollY > 250 ? 'block' : 'none';
        });
    }

    // click skill item to hide/show the paragraph under it
    function toggle() {
        var lists = document.querySelectorAll('.content-section ol, .content-section ul');
        if (!lists.length) return;
        lists.forEach(function (list) {
            var items = list.querySelectorAll('li');
            items.forEach(function (li) {
                var para = li.querySelector('p');
                if (!para) return;
                li.style.cursor = 'pointer';
                para.style.display = para.style.display || '';
                li.addEventListener('click', function (e) {
                    if (e.target && (e.target.tagName === 'A' || e.target.tagName === 'BUTTON')) return;
                    para.style.display = para.style.display === 'none' ? '' : 'none';
                });
            });
        });
    }

    // click table header to sort rows up/down
    function tablesort() {
        var table = document.querySelector('table');
        if (!table) return;
        var headers = table.querySelectorAll('th');
        var sortUp = [];
        headers.forEach(function (th, index) {
            th.style.cursor = 'pointer';
            th.addEventListener('click', function () {
                var rows = Array.from(table.querySelectorAll('tr')).slice(1);
                rows.sort(function (rowA, rowB) {
                    var aCell = rowA.children[index];
                    var bCell = rowB.children[index];
                    var aText = aCell ? aCell.textContent.trim() : '';
                    var bText = bCell ? bCell.textContent.trim() : '';

                    if (index === 2) {
                        var aNumber = parseInt(aText, 10);
                        var bNumber = parseInt(bText, 10);
                        if (!isNaN(aNumber) && !isNaN(bNumber)) {
                            if (sortUp[index]) {
                                return bNumber - aNumber;
                            }
                            return aNumber - bNumber;
                        }
                    }

                    if (sortUp[index]) {
                        return bText.localeCompare(aText);
                    }
                    return aText.localeCompare(bText);
                });
                sortUp[index] = !sortUp[index];
                var tbody = table.tBodies[0] || table;
                rows.forEach(function (row) {
                    tbody.appendChild(row);
                });
            });
        });
    }


    // click image to open big picture
    function lightbox() {
        var imgs = document.querySelectorAll('img.lightbox-img');
        if (!imgs.length) return;
        var overlay = document.createElement('div');
        overlay.id = 'lightboxOverlay';
        overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,0.85);z-index:2000;padding:20px;';
        var big = document.createElement('img');
        big.style.maxWidth = '95%';
        big.style.maxHeight = '90%';
        big.style.borderRadius = '12px';
        big.style.boxShadow = '0 20px 40px rgba(0,0,0,0.6)';
        overlay.appendChild(big);
        var caption = document.createElement('div');
        caption.style.color = '#fff';
        caption.style.marginTop = '10px';
        overlay.appendChild(caption);
        overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.style.display = 'none'; });
        document.body.appendChild(overlay);
        imgs.forEach(function (img) {
            img.style.cursor = 'zoom-in';
            img.addEventListener('click', function () {
                big.src = img.src;
                caption.textContent = img.alt || '';
                overlay.style.display = 'flex';
            });
        });
    }
})();