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
