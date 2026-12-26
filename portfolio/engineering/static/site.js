const toggle = document.querySelector('#toggle');
const nav = document.querySelector('nav');
const narrow = matchMedia('(max-width: 700px)');
function setOpen(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.hidden = narrow.matches && !open;
}
function layout() {
  toggle.hidden = !narrow.matches;
  setOpen(false);
}
layout();
narrow.addEventListener('change', layout);
toggle.addEventListener('click', () => setOpen(nav.hidden));
nav.addEventListener('click', () => setOpen(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && narrow.matches && !nav.hidden) {
    setOpen(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('header')) setOpen(false);
});

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const motion = document.querySelector('.motion');
const scene = document.body;
function updateMotion() {
  motion.hidden = reduced.matches;
  scene.classList.toggle('motion-enabled', !reduced.matches);
}
motion.addEventListener('click', () => {
  const paused = scene.classList.toggle('paused');
  motion.setAttribute('aria-label', paused ? 'Resume background animation' : 'Pause background animation');
});
reduced.addEventListener('change', updateMotion);
updateMotion();

const face = document.querySelector('.face');
if (face) {
  face.hidden = false;
  const eyes = face.querySelector('.eyes');
  function centerEyes() {
    eyes.removeAttribute('style');
  }

  // Use the illustration's coordinate system so the gaze scales with the screen.
  function followPointer(event) {
    if (event.pointerType === 'touch' || reduced.matches) return;
    const box = face.getBoundingClientRect();
    const x = event.clientX - box.left - box.width * 0.45;
    const y = event.clientY - box.top - box.height * 0.28;
    const distance = Math.max(box.width / 3, Math.hypot(x, y));
    eyes.style.setProperty('--look-x', 12 * x / distance + 'px');
    eyes.style.setProperty('--look-y', 9 * y / distance + 'px');
  }

  document.addEventListener('pointermove', followPointer);
  document.documentElement.addEventListener('pointerleave', centerEyes);
  reduced.addEventListener('change', centerEyes);
  face.addEventListener('click', () => {
    if (face.classList.contains('winking')) return;
    face.classList.add('winking');
    setTimeout(() => face.classList.remove('winking'), 960);
  });
}

// Small, fictional dataset for the public case study. No production requests.
const directory = document.querySelector('.directory');
if (directory) {
  const companies = [
    { name: 'Nova Labs', complete: true },
    { name: 'Nova Studio', complete: false },
    { name: 'Atlas Works', complete: true },
    { name: 'Supernova Digital', complete: true },
    { name: 'Bright Nova', complete: true },
    { name: 'Cedar Systems', complete: true },
  ];
  const query = directory.querySelector('#query');
  const list = directory.querySelector('#companies');
  const previous = directory.querySelector('#previous');
  const next = directory.querySelector('#next');
  const size = 2;
  function showPage(page) {
    const term = query.value.toLowerCase();
    const matches = companies.filter(company =>
      company.complete && company.name.toLowerCase().includes(term)
    );
    const total = matches.length;
    const pages = Math.ceil(total / size);
    const start = page * size;
    const rows = matches.slice(start, start + size).map(company => {
      const row = document.createElement('li');
      row.textContent = company.name;
      return row;
    });
    list.replaceChildren(...rows);
    directory.querySelector('#matches').textContent = total
      ? `${total} ${total === 1 ? 'match' : 'matches'} · Page ${page + 1} of ${pages}`
      : 'No matches. Try a different name.';
    previous.disabled = page === 0;
    next.disabled = page + 1 >= pages;
    previous.onclick = () => showPage(page - 1);
    next.onclick = () => showPage(page + 1);
  }
  query.addEventListener('input', () => showPage(0));
  showPage(0);
  directory.hidden = false;
}
