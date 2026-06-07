const pinButton = document.getElementById('pinButton');
const envelope = document.getElementById('envelope');
const destinationPage = document.getElementById('destinationPage');

let locked = false;

// Professional setTimeout timeline: every motion gets breathing room.
// Order requested: pin click > bottom opens > top opens > letter comes out > split screen > site reveal.
const sequence = [
  { time: 0, className: 'pin-press' },
  { time: 360, className: 'pin-leave' },
  { time: 1250, className: 'bottom-open' },
  { time: 2850, className: 'top-open' },
  { time: 4450, className: 'letter-rise' },
  { time: 5850, className: 'letter-land' },
  { time: 7200, className: 'split-ready' },
  { time: 7950, className: 'site-visible' },
  { time: 8450, className: 'split-open' }
];

function runReveal() {
  if (locked) return;
  locked = true;
  pinButton.disabled = true;

  sequence.forEach((step) => {
    setTimeout(() => {
      document.body.classList.add(step.className);

      if (step.className === 'site-visible') {
        destinationPage.setAttribute('aria-hidden', 'false');
      }
    }, step.time);
  });
}

pinButton.addEventListener('click', runReveal);

// Soft premium hover before opening.
window.addEventListener('pointermove', (event) => {
  if (locked) return;

  const x = (event.clientX / window.innerWidth - 0.5) * 7;
  const y = (event.clientY / window.innerHeight - 0.5) * 7;
  envelope.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
});

window.addEventListener('pointerleave', () => {
  if (!locked) envelope.style.transform = '';
});
