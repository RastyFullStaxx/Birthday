const colors = ['#3ea8ff', '#8ec5ff', '#b5dbff', '#72c1ff', '#9ad0ff', '#cfe8ff', '#5aa0ff'];
const music = new Audio('music.mp3');
music.preload = 'auto';
music.loop = true;
music.volume = 0.75;

function createConfetti(count) {
  const layer = document.querySelector('.confetti-layer');
  const width = window.innerWidth;

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    const x = Math.random() * width;
    const delay = Math.random() * 5;
    const duration = 7 + Math.random() * 5;
    const color = colors[Math.floor(Math.random() * colors.length)];

    piece.style.background = color;
    piece.style.left = `${x}px`;
    piece.style.setProperty('--x', `${Math.random() * 60 - 20}px`);
    piece.style.animation = `confetti ${duration}s linear ${delay}s infinite`;
    piece.style.opacity = 0.8 + Math.random() * 0.2;
    piece.style.transform = `translate3d(0, -120%, 0) rotate(${Math.random() * 360}deg)`;

    layer.appendChild(piece);
  }
}

function initLetter() {
  const envelope = document.querySelector('.envelope');
  const cta = document.querySelector('.cta');
  const photoCloud = document.querySelector('.photo-cloud');
  if (!envelope || !cta) return;

  let opened = false;

  envelope.addEventListener('click', () => {
    opened = !opened;
    envelope.classList.toggle('open', opened);
    cta.textContent = opened ? 'May your day shine bright ✨' : 'Click to open';
    if (opened) {
      envelope.scrollIntoView({ behavior: 'smooth', block: 'center' });
      music.currentTime = 0;
      music.play().catch(() => {});
      if (photoCloud) photoCloud.classList.add('show');
    } else {
      music.pause();
      if (photoCloud) photoCloud.classList.remove('show');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  createConfetti(90);
  initLetter();
});
