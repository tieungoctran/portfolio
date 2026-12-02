import { prefersReducedMotion } from './motion';

// Process inks plus the proofer's coral; the K plate turns to paper on the dark proof so it stays visible
const LIGHT_INKS = ['#3fa7cf', '#c8467f', '#e8c547', '#d34e36', '#121212'];
const DARK_INKS = ['#3fa7cf', '#c8467f', '#e8c547', '#f0b4a8', '#fdfbf7'];
const LIFE_MS = 3600;
const FADE_MS = 600;

interface Scrap {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  vr: number;
  tilt: number;
  vt: number;
  color: string;
  round: boolean;
}

/**
 * Paper confetti over the whole viewport: one burst from each origin element plus a rain across the width.
 * Runs once, removes its canvas when done, and does nothing under reduced motion.
 */
export function launchPaperConfetti(origins: Array<Element | null>) {
  if (typeof window === 'undefined' || prefersReducedMotion()) return;
  document.querySelector('canvas[data-paper-confetti]')?.remove();

  const canvas = document.createElement('canvas');
  canvas.dataset.paperConfetti = '';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.className = 'paper-confetti';
  document.body.appendChild(canvas);

  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.scale(dpr, dpr);

  const inks = document.documentElement.classList.contains('dark') ? DARK_INKS : LIGHT_INKS;
  const scraps: Scrap[] = [];
  const add = (x: number, y: number, vx: number, vy: number) =>
    scraps.push({
      x,
      y,
      vx,
      vy,
      w: 6 + Math.random() * 6,
      h: 3 + Math.random() * 5,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      tilt: Math.random() * Math.PI,
      vt: 0.08 + Math.random() * 0.12,
      color: inks[Math.floor(Math.random() * inks.length)],
      round: Math.random() < 0.25,
    });

  origins.forEach((el) => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    for (let i = 0; i < 70; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
      const speed = 7 + Math.random() * 9;
      add(r.left + r.width / 2, r.top + r.height / 2, Math.cos(angle) * speed, Math.sin(angle) * speed);
    }
  });
  for (let i = 0; i < 140; i++) {
    add(Math.random() * width, -20 - Math.random() * height * 0.6, (Math.random() - 0.5) * 2, 1 + Math.random() * 3);
  }

  const start = performance.now();
  const tick = (now: number) => {
    const t = now - start;
    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = t > LIFE_MS - FADE_MS ? Math.max(0, (LIFE_MS - t) / FADE_MS) : 1;
    scraps.forEach((s) => {
      // Air drag plus gravity, with a side flutter as the scrap turns
      s.vx *= 0.985;
      s.vy = s.vy * 0.985 + 0.22;
      s.x += s.vx + Math.sin(s.tilt) * 0.6;
      s.y += s.vy;
      s.rot += s.vr;
      s.tilt += s.vt;
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rot);
      ctx.scale(1, Math.cos(s.tilt));
      ctx.fillStyle = s.color;
      if (s.round) {
        ctx.beginPath();
        ctx.arc(0, 0, s.h * 0.7, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-s.w / 2, -s.h / 2, s.w, s.h);
      }
      ctx.restore();
    });
    if (t < LIFE_MS) requestAnimationFrame(tick);
    else canvas.remove();
  };
  requestAnimationFrame(tick);
}
