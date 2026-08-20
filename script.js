// ===== Mobile nav toggle =====
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== Upcoming events ticker =====
const upcomingEvents = [
  { name: 'Bangambe Street Festival', date: 'Sep 12' },
  { name: 'Northline Summit Launch', date: 'Sep 20' },
  { name: 'Adaeze & Kwame Wedding', date: 'Oct 03' },
  { name: 'Harvest Market Community Day', date: 'Oct 18' },
  { name: 'Lumen Co. Staff Gala', date: 'Nov 01' },
  { name: 'The Okafors\u2019 60th', date: 'Nov 09' },
];

const track = document.getElementById('ticker-track');

function renderTicker() {
  const itemsHTML = upcomingEvents
    .map(evt => `<span><span class="dot"></span>${evt.name} — ${evt.date}</span>`)
    .join('');
  // duplicate content so the CSS translateX(-50%) loop is seamless
  track.innerHTML = itemsHTML + itemsHTML;
}
renderTicker();

// ===== Contact form (front-end only demo handler) =====
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();

  if (!name || !email) {
    status.textContent = 'Please add your name and email so we can reach you.';
    return;
  }

  // This is a static front-end demo: wire this up to your own backend,
  // form service (e.g. Formspree), or email API to actually receive submissions.
  status.textContent = `Thanks, ${name.split(' ')[0]} — we'll be in touch shortly.`;
  form.reset();
});

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();