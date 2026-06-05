// start page actions
document.addEventListener('DOMContentLoaded', startapp);

function startapp() {
  setupcontactform();
  startclocktyping();
  setupskilllist();
  setupeducationsort();
  addpagehelpers();
}

// contact form
function setupcontactform() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    clearfielderrors(form);

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let valid = true;

    if (!name) showfielderror(form.name, 'Name is required');
    if (!email) showfielderror(form.email, 'Email is required');
    else if (!emailRegex.test(email)) showfielderror(form.email, 'Invalid email format');
    if (!message) showfielderror(form.message, 'Message is required');

    if (valid && name && emailRegex.test(email) && message) {
      alert('Thank you for your message! I will get back to you soon.');
      form.reset();
    }
  });
}

function showfielderror(input, text) {
  const error = document.createElement('p');
  error.className = 'text-red-500 text-sm mt-1';
  error.textContent = text;
  input.after(error);
  input.classList.add('border-red-500');
}

function clearfielderrors(form) {
  form.querySelectorAll('p.text-red-500').forEach(p => p.remove());
  form.querySelectorAll('.border-red-500').forEach(input => input.classList.remove('border-red-500'));
}

// clock and typewriter
function startclocktyping() {
  const clock = document.getElementById('clock');
  const writer = document.getElementById('typewriter');

  if (clock) setInterval(() => {
    clock.textContent = new Date().toLocaleTimeString();
  }, 1000);

  if (writer) {
    const message = writer.dataset.text || 'Welcome to my portfolio';
    let i = 0;
    const next = () => {
      if (i < message.length) {
        writer.textContent += message[i++];
        setTimeout(next, 100);
      }
    };
    next();
  }
}

// skills list
function setupskilllist() {
  const skills = {
    'Programming': 'I use HTML and Python to build simple programs and web pages.',
    'HTML': 'HTML is the language I use to create page structure and content.',
    'Python': 'Python helps me learn coding logic and build school projects.',
    'Excel': 'Excel helps me organise data, do calculations and make charts.',
    'Problem Solving': 'I solve problems step by step and learn from every mistake.',
    'Teamwork': 'I work well with others, share ideas and help my classmates.',
    'Fast Learner': 'I can learn new tools quickly by practising every day.',
  };

  document.querySelectorAll('#skills li').forEach(item => {
    const strong = item.querySelector('strong');
    const name = strong ? strong.textContent.trim() : item.textContent.trim().split('\n')[0].trim();
    if (!name) return;
    const detail = document.createElement('div');
    detail.className = 'skill-detail hidden mt-2 pl-6 text-sm text-slate-600';
    detail.textContent = skills[name] || 'This is one of my skills and I keep learning it.';
    item.style.cursor = 'pointer';
    item.appendChild(detail);
    item.onclick = e => {
      if (e.target && (e.target.tagName === 'A' || e.target.tagName === 'BUTTON')) return;
      detail.classList.toggle('hidden');
    };
  });
}

// 4. Education table sort by button controls
function setupeducationsort() {
  const section = document.getElementById('education');
  const table = section ? section.querySelector('table') : null;
  if (!table) return;
  const body = table.tBodies[0];

  const bar = document.createElement('div');
  bar.className = 'mb-4 flex flex-wrap gap-3';

  const ascButton = makesortbutton('Sort by ascending', 'Sort education from oldest to newest');
  const descButton = makesortbutton('Sort by descending', 'Sort education from newest to oldest');
  bar.append(ascButton, descButton);

  const wrapper = table.parentNode;
  if (wrapper) wrapper.insertBefore(bar, table);

  ascButton.addEventListener('click', () => sortyear(true));
  descButton.addEventListener('click', () => sortyear(false));

  table.querySelectorAll('th').forEach((th, idx) => {
    th.style.cursor = 'pointer';
    th.title = 'Click to sort this column';
    th.addEventListener('click', () => {
      const asc = th.dataset.order !== 'asc';
      sortcol(idx, asc);
      th.dataset.order = asc ? 'asc' : 'desc';
    });
  });

  function makesortbutton(text, title) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = text;
    btn.title = title;
    btn.className = 'px-4 py-2 bg-slate-800 text-white rounded shadow hover:bg-slate-900 transition';
    btn.style.cursor = 'pointer';
    return btn;
  }

  function parseyear(value) {
    const match = value.trim().match(/(\d{4})/);
    return match ? parseInt(match[1], 10) : 0;
  }

  function sortyear(asc) {
    [...body.rows]
      .sort((a, b) => {
        const x = parseyear(a.cells[2].textContent);
        const y = parseyear(b.cells[2].textContent);
        return asc ? x - y : y - x;
      })
      .forEach(row => body.appendChild(row));
  }

  function sortcol(idx, asc) {
    [...body.rows]
      .sort((a, b) => {
        let x = a.cells[idx].textContent.trim();
        let y = b.cells[idx].textContent.trim();
        if (idx === 2) {
          return asc ? parseyear(x) - parseyear(y) : parseyear(y) - parseyear(x);
        }
        return asc ? x.localeCompare(y, undefined, {numeric: true}) : y.localeCompare(x, undefined, {numeric: true});
      })
      .forEach(row => body.appendChild(row));
  }
}

// 5. UI extras: dark mode + scroll-to-top + lightbox
function addpagehelpers() {
  // Add dark mode styles if page does not already have them
  if (!document.getElementById('dark-mode-styles')) {
    const style = document.createElement('style');
    style.id = 'dark-mode-styles';
    style.textContent = `
      body.dark-mode { background: #0f172a; color: #e2e8f0; }
      body.dark-mode .bg-white { background-color: #111827 !important; }
      body.dark-mode .bg-gray-100 { background-color: #111827 !important; }
      body.dark-mode .bg-slate-800 { background-color: #0f172a !important; }
      body.dark-mode .text-gray-700,
      body.dark-mode .text-gray-800,
      body.dark-mode .text-slate-800,
      body.dark-mode .text-slate-700,
      body.dark-mode .text-white { color: #e2e8f0 !important; }
      body.dark-mode .border-gray-300 { border-color: #374151 !important; }
      body.dark-mode .border-red-500 { border-color: #f87171 !important; }
      body.dark-mode .shadow-lg { box-shadow: 0 10px 20px rgba(0, 0, 0, 0.5); }
      body.dark-mode .hover-lift:hover { transform: translateY(-4px); }
      body.dark-mode .bg-gray-50 { background-color: #0f172a !important; }
      body.dark-mode .bg-white .text-gray-600 { color: #cbd5e1 !important; }
      body.dark-mode a { color: #93c5fd !important; }
    `;
    document.head.appendChild(style);
  }

  // Dark mode toggle with localStorage
  const themebutton = makebutton('themeToggle', 'Dark Mode', 'fixed top-24 right-6 z-50 bg-slate-800 text-white py-2 px-4 rounded-lg');
  const usingDark = localStorage.theme === 'dark';
  if (usingDark) {
    document.body.classList.add('dark-mode');
    themebutton.textContent = 'Light Mode';
  } else {
    themebutton.textContent = 'Dark Mode';
  }

  themebutton.onclick = () => {
    document.body.classList.toggle('dark-mode');
    const dark = document.body.classList.contains('dark-mode');
    localStorage.theme = dark ? 'dark' : 'light';
    themebutton.textContent = dark ? 'Light Mode' : 'Dark Mode';
  };

  // Scroll to top button
  const topbutton = makebutton('scrollTopButton', 'Top', 'fixed right-6 bottom-6 z-50 bg-slate-800 text-white p-3 rounded-full hidden');
  topbutton.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  window.addEventListener('scroll', () => topbutton.classList.toggle('hidden', window.scrollY < 250));

  // Gallery lightbox
  const overlay = makebox('lightboxOverlay', 'fixed inset-0 bg-slate-900/95 hidden items-center justify-center z-[10000] p-4');
  const popup = document.createElement('img');
  popup.className = 'max-w-[90%] max-h-[85%] rounded-2xl';
  const cap = makebox('', 'text-white text-center mt-3 max-w-[90%]');
  overlay.append(popup, cap);
  overlay.onclick = e => e.target === overlay && overlay.classList.add('hidden');
  document.body.appendChild(overlay);

  document.querySelectorAll('#gallery img').forEach(i => {
    i.style.cursor = 'zoom-in';
    i.onclick = () => {
      popup.src = i.src;
      cap.textContent = i.alt || 'Gallery image';
      overlay.classList.remove('hidden');
    };
  });
}

// Helper functions for cleaner code
function makebutton(id, text, cls) {
  const btn = Object.assign(document.createElement('button'), { id, textContent: text, className: cls });
  document.body.appendChild(btn);
  return btn;
}

function makebox(id, cls) {
  const div = document.createElement('div');
  if (id) div.id = id;
  div.className = cls;
  return div;
}