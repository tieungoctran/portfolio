import React, { useEffect, useRef } from 'react';

export interface WatercolorFireworksProps {
  isNight: boolean;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  kind: 'droplet' | 'streak' | 'sparkle';
  angle: number;
  spin: number;
}

interface Bloom {
  x: number;
  y: number;
  maxRadius: number;
  color: string;
  life: number;
  maxLife: number;
}

const DAY_PALETTE = ['#e26b53', '#f2c35a', '#f4b8a8', '#7cc4de', '#e58bb2', '#f7dfb0'];
const NIGHT_PALETTE = ['#f2c35a', '#f0947d', '#f6c8b6', '#8ad2eb', '#ee9ec5', '#fff5dc'];

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function drawSparkle(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : r * 0.28;
    const a = (i * Math.PI) / 4;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

/**
 * Soft Watercolor Fireworks canvas rendered behind the "HOÀN THÀNH" sticker.
 * Painterly washes, brush droplets, and 4-point sparkles in Press Proof tones.
 */
export const WatercolorFireworks: React.FC<WatercolorFireworksProps> = ({
  isNight,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isNightRef = useRef(isNight);

  useEffect(() => {
    isNightRef.current = isNight;
  }, [isNight]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = 320;
    let height = 320;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = Math.max(160, parent.clientWidth);
      height = Math.max(160, parent.clientHeight);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const renderStaticReduced = () => {
      ctx.clearRect(0, 0, width, height);
      const pal = isNightRef.current ? NIGHT_PALETTE : DAY_PALETTE;
      const centers = [
        { x: width * 0.24, y: height * 0.28, r: 78, c: pal[0] },
        { x: width * 0.78, y: height * 0.24, r: 74, c: pal[1] },
        { x: width * 0.52, y: height * 0.42, r: 96, c: pal[3] },
      ];
      centers.forEach(({ x, y, r, c }) => {
        const grad = ctx.createRadialGradient(x, y, 4, x, y, r);
        grad.addColorStop(0, hexToRgba(c, isNightRef.current ? 0.28 : 0.22));
        grad.addColorStop(0.6, hexToRgba(c, isNightRef.current ? 0.1 : 0.08));
        grad.addColorStop(1, hexToRgba(c, 0));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      });

      const sparkles = [
        { x: 0.18, y: 0.22, s: 6, c: pal[1] },
        { x: 0.84, y: 0.2, s: 7, c: pal[5] },
        { x: 0.28, y: 0.5, s: 5, c: pal[4] },
        { x: 0.74, y: 0.46, s: 6, c: pal[3] },
        { x: 0.5, y: 0.14, s: 5, c: pal[0] },
      ];
      sparkles.forEach(({ x, y, s, c }) => {
        ctx.save();
        ctx.translate(width * x, height * y);
        ctx.fillStyle = hexToRgba(c, 0.75);
        drawSparkle(ctx, s);
        ctx.restore();
      });
    };

    if (reducedMotion) {
      renderStaticReduced();
      return () => {
        ro.disconnect();
      };
    }

    const particles: Particle[] = [];
    const blooms: Bloom[] = [];
    const timers: number[] = [];

    const spawnBurst = (nx?: number, ny?: number) => {
      const pal = isNightRef.current ? NIGHT_PALETTE : DAY_PALETTE;
      const cx = (nx ?? 0.18 + Math.random() * 0.64) * width;
      const cy = (ny ?? 0.14 + Math.random() * 0.42) * height;
      const primary = pal[Math.floor(Math.random() * pal.length)];
      const secondary = pal[Math.floor(Math.random() * pal.length)];

      blooms.push({
        x: cx,
        y: cy,
        maxRadius: 68 + Math.random() * 38,
        color: primary,
        life: 0,
        maxLife: 1.5 + Math.random() * 0.4,
      });

      const count = 14 + Math.floor(Math.random() * 5);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.28;
        const speed = 1.15 + Math.random() * 1.95;
        const color = i % 3 === 0 ? secondary : primary;
        const roll = Math.random();
        const kind: Particle['kind'] = roll < 0.26 ? 'sparkle' : roll < 0.68 ? 'streak' : 'droplet';

        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.35,
          radius: kind === 'sparkle' ? 4.5 + Math.random() * 4 : 3.2 + Math.random() * 4.5,
          color,
          alpha: kind === 'sparkle' ? 0.92 : isNightRef.current ? 0.72 : 0.64,
          life: 0,
          maxLife: 1.15 + Math.random() * 0.75,
          kind,
          angle,
          spin: (Math.random() - 0.5) * 2.2,
        });
      }
    };

    // 3 staggered opening bursts framing the sticker
    spawnBurst(0.24, 0.26);
    timers.push(window.setTimeout(() => spawnBurst(0.76, 0.22), 260));
    timers.push(window.setTimeout(() => spawnBurst(0.5, 0.36), 580));

    // Gentle ambient watercolor bursts every ~1.9s
    const intervalId = window.setInterval(() => {
      spawnBurst();
    }, 1900);

    let rafId = 0;
    let lastTs = performance.now();

    const animate = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      const frameScale = dt * 60;

      ctx.clearRect(0, 0, width, height);

      // Soft watercolor bloom washes
      for (let i = blooms.length - 1; i >= 0; i--) {
        const b = blooms[i];
        b.life += dt;
        if (b.life >= b.maxLife) {
          blooms.splice(i, 1);
          continue;
        }
        const p = b.life / b.maxLife;
        const easeOut = 1 - Math.pow(1 - p, 3);
        const r = Math.max(4, b.maxRadius * (0.28 + 0.72 * easeOut));
        const a = (isNightRef.current ? 0.26 : 0.2) * (1 - p);

        const grad = ctx.createRadialGradient(b.x, b.y, 2, b.x, b.y, r);
        grad.addColorStop(0, hexToRgba(b.color, a));
        grad.addColorStop(0.55, hexToRgba(b.color, a * 0.42));
        grad.addColorStop(1, hexToRgba(b.color, 0));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Painterly droplets, brush streaks & sparkles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.life += dt;
        if (pt.life >= pt.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        const drag = Math.pow(0.94, frameScale);
        pt.vx *= drag;
        pt.vy = pt.vy * drag + 0.035 * frameScale;
        pt.x += pt.vx * frameScale;
        pt.y += pt.vy * frameScale;
        pt.angle += pt.spin * dt;

        const p = pt.life / pt.maxLife;
        const fade = p < 0.16 ? p / 0.16 : 1 - Math.pow((p - 0.16) / 0.84, 1.35);
        const a = Math.max(0, pt.alpha * fade);

        ctx.save();
        ctx.translate(pt.x, pt.y);
        if (pt.kind === 'sparkle') {
          ctx.rotate(pt.angle);
          ctx.fillStyle = hexToRgba(pt.color, a);
          drawSparkle(ctx, pt.radius * (0.75 + 0.35 * (1 - p)));
        } else if (pt.kind === 'streak') {
          const velAngle = Math.atan2(pt.vy, pt.vx);
          ctx.rotate(velAngle);
          ctx.fillStyle = hexToRgba(pt.color, a);
          ctx.beginPath();
          ctx.ellipse(0, 0, pt.radius * 1.9, pt.radius * 0.62, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const g = ctx.createRadialGradient(0, 0, 0.5, 0, 0, pt.radius * 1.2);
          g.addColorStop(0, hexToRgba(pt.color, a));
          g.addColorStop(0.7, hexToRgba(pt.color, a * 0.45));
          g.addColorStop(1, hexToRgba(pt.color, 0));
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(0, 0, pt.radius * 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      timers.forEach((t) => window.clearTimeout(t));
      window.clearInterval(intervalId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
};
