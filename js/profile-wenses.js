

(function () {
    'use strict';

    var overlay_lightbox;
    var lightbox_image;
    var caption;
    var sort_order = [];

    document.addEventListener('DOMContentLoaded', start_page);

    // start page scripts
    function start_page() {
        put_css();
        create_main();
        theme_button();
        top_button();
        lightbox_overlay();
        navlink_color();
        skills_toggle();
        image_box();
        table_sort();
        show_scroll();
    }

    // add page styles
    function put_css() {
        var style = document.createElement('style');
        style.textContent = `
            body.dark-mode { background-color: #121212; color: #f1f1f1; }
            body.dark-mode a { color: #7dd3fc; }
            body.dark-mode .navbar { background-color: #1f2937 !important; }
            body.dark-mode table, body.dark-mode th, body.dark-mode td { border-color: #9ca3af; }
            #maintext { padding: 30px 20px; margin-bottom: 20px; background: linear-gradient(135deg, #0ea5e9 0%, #9333ea 100%); color: white; }
            #maintext h1 { margin: 0 0 10px; font-size: 2rem; letter-spacing: 1px; }
            #maintext p { margin: 4px 0 0; font-size: 1rem; }
            #themeToggle, #scrollTopButton { position: fixed; right: 20px; padding: 10px 14px; border: none; border-radius: 24px; background: #2563eb; color: white; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.15); }
            #themeToggle { top: 100px; z-index: 1000; }
            #scrollTopButton { bottom: 20px; display: none; z-index: 1000; }
            .hidden { display: none !important; }
            .lightbox-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.85); display: none; align-items: center; justify-content: center; z-index: 2000; padding: 20px; }
            .lightbox-overlay.visible { display: flex; }
            .lightbox-overlay img { max-width: 90%; max-height: 80%; border-radius: 10px; box-shadow: 0 20px 40px rgba(0,0,0,0.5); }
            .lightbox-caption { color: white; margin-top: 12px; font-size: 0.95rem; text-align: center; }
        `;
        document.head.appendChild(style);
    }

    // add main heading
    function create_main() {
        var aboutSection = document.querySelector('#about');
        if (!aboutSection) {
            return;
        }

        var maintext = document.createElement('section');
        maintext.id = 'maintext';

        var title = document.createElement('h1');
        title.textContent = 'Welcome';
        maintext.appendChild(title);

        aboutSection.parentNode.insertBefore(maintext, aboutSection);
    }

    


// theme toggle button
    function theme_button() {
        var button = document.createElement('button');
        button.id = 'themeToggle';
        button.type = 'button';
        button.textContent = 'Enable Dark Mode';
        button.addEventListener('click', switch_theme);
        document.body.appendChild(button);
    }
    function switch_theme() {
        var body = document.body;
        var button = document.getElementById('themeToggle');
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            button.textContent = 'Disable Dark Mode';
        } else {
            button.textContent = 'Enable Dark Mode';
        }
    }

// top button
    function top_button() {
        var button = document.createElement('button');
        button.id = 'scrollTopButton';
        button.type = 'button';
        button.textContent = 'Top';
        button.addEventListener('click', go_to_top);
        document.body.appendChild(button);
    }

// scroll to top
    function go_to_top() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

// show top button when scrolling
    function show_scroll() {
        window.addEventListener('scroll', function () {
            var button = document.getElementById('scrollTopButton');
            if (!button) {
                return;
            }
            button.style.display = window.scrollY > 250 ? 'block' : 'none';
        });
    }

// active nav link
    function navlink_color() {
        var navLinks = document.querySelectorAll('.nav-links a');
        if (!navLinks.length) {
            return;
        }

        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.forEach(function (item) {
                    item.classList.remove('active-link');
                });
                this.classList.add('active-link');
            });
        });
    }

// skill toggle
    function skills_toggle() {
        var parentList = document.querySelector('#skills > ul.list-class');
        if (!parentList) {
            return;
        }

        var items = Array.from(parentList.children).filter(function (child) {
            return child.tagName === 'LI';
        });

        items.forEach(function (item) {
            item.style.cursor = 'pointer';
            item.addEventListener('click', function () {
                var nextElement = item.nextElementSibling;
                if (nextElement && nextElement.tagName === 'UL') {
                    nextElement.classList.toggle('hidden');
                }
            });
        });
    }

    function table_sort() {
        var table = document.querySelector('#education table');
        if (!table) return;
        var headers = table.querySelectorAll('th');
        headers.forEach(function (h, i) {
            h.addEventListener('click', function () {
                var rows = Array.from(table.querySelectorAll('tr')).slice(1);
                sort_order[i] = sort_order[i] !== 'asc' ? 'asc' : 'desc';
                rows.sort(function (a, b) {
                    var aVal = a.children[i].textContent.trim();
                    var bVal = b.children[i].textContent.trim();
                    if (i === 2) { aVal = parseInt(aVal) || 0; bVal = parseInt(bVal) || 0; }
                    return sort_order[i] === 'asc' ? (aVal > bVal ? 1 : -1) : (aVal < bVal ? 1 : -1);
                });
                rows.forEach(function (r) { table.appendChild(r); });
            });
        });
    }

    // lightbox overlay
    function lightbox_overlay() {
        overlay_lightbox = document.createElement('div');
        overlay_lightbox.className = 'lightbox-overlay';
        overlay_lightbox.tabIndex = -1;

        var overlayContent = document.createElement('div');
        overlayContent.style.textAlign = 'center';

        lightbox_image = document.createElement('img');
        overlayContent.appendChild(lightbox_image);

        caption = document.createElement('div');
        caption.className = 'lightbox-caption';
        overlayContent.appendChild(caption);

        overlay_lightbox.appendChild(overlayContent);
        overlay_lightbox.addEventListener('click', function (event) {
            if (event.target === overlay_lightbox) {
                closeLightbox();
            }
        });

        document.body.appendChild(overlay_lightbox);
    }

    // image lightbox links
    function image_box() {
        var images = document.querySelectorAll('img');
        images.forEach(function (image) {
            image.style.cursor = 'zoom-in';
            image.addEventListener('click', function () {
                openLightbox(image.src, image.alt || 'Image preview');
            });
        });
    }

// open or close lightbox
    function openLightbox(src, captionText) {
        if (!overlay_lightbox || !lightbox_image) {
            return;
        }
        lightbox_image.src = src;
        caption.textContent = captionText;
        overlay_lightbox.classList.add('visible');
    }
    function closeLightbox() {
        if (!overlay_lightbox) {
            return;
        }
        overlay_lightbox.classList.remove('visible');
    }
})();
