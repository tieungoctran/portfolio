import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

interface SparkleDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  twinkleOffset: number;
  twinkleSpeed: number;
  isStar: boolean;
  color: string;
}

const NIGHT_SPARKLE_COLORS = ['#fff6c8', '#ffd86b', '#f2c35a', '#ffe694'];
const DAY_SPARKLE_COLORS = ['#ffd86b', '#f7cf52', '#e59d24', '#d34e36'];

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number
) {
  const inner = radius * 0.34;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? radius : inner;
    const angle = (i * Math.PI) / 4;
    const px = x + Math.cos(angle) * r;
    const py = y + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

/**
 * Smooth GPU-composited Cursor Spotlight + golden bling-bling sparkle dots:
 * - Night Mode: warm golden drafting-lamp spotlight cone + halo + glowing golden sparkles
 * - Day Mode: soft sunlit terracotta-amber ambient cursor glow + halo + warm gold glints
 * Auto-disables on touch/coarse pointers and `prefers-reduced-motion`.
 */
export const CursorSpotlight: React.FC = () => {
  const { isNight } = useTheme();
  const glowRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const isCoarse =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(pointer: coarse)').matches;

  const isNightRef = useRef(isNight);
  isNightRef.current = isNight;
  const isInteractiveRef = useRef(isInteractive);
  isInteractiveRef.current = isInteractive;
  const visibleRef = useRef(visible);
  visibleRef.current = visible;

  useEffect(() => {
    if (reduced || isCoarse) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d') ?? null;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resizeCanvas = () => {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    resizeCanvas();

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(document.documentElement);
    window.addEventListener('resize', resizeCanvas);

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let curX = targetX;
    let curY = targetY;
    let lastSpawnX = targetX;
    let lastSpawnY = targetY;
    let rafId = 0;

    const particles: SparkleDot[] = [];
    const MAX_PARTICLES = 44;

    const orbitSpecs = Array.from({ length: 7 }, (_, i) => ({
      baseAngle: (i / 7) * Math.PI * 2,
      radius: 22 + (i % 3) * 14 + (i === 6 ? 12 : 0),
      speed: (i % 2 === 0 ? 1 : -0.85) * (0.45 + (i % 3) * 0.22),
      size: i % 3 === 0 ? 3.2 : 1.9 + (i % 2) * 0.7,
      twinkleOffset: i * 1.17,
      isStar: i % 3 === 0,
    }));

    const spawnBurst = (x: number, y: number, count: number) => {
      const palette = isNightRef.current
        ? NIGHT_SPARKLE_COLORS
        : DAY_SPARKLE_COLORS;

      for (let i = 0; i < count; i++) {
        if (particles.length >= MAX_PARTICLES) {
          particles.shift();
        }
        const angle = Math.random() * Math.PI * 2;
        const dist = 6 + Math.random() * 24;
        const speed = 0.22 + Math.random() * 0.55;
        particles.push({
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.18,
          size: 1.4 + Math.random() * 2.2,
          alpha: 0.75 + Math.random() * 0.25,
          decay: 0.015 + Math.random() * 0.014,
          twinkleOffset: Math.random() * Math.PI * 2,
          twinkleSpeed: 6 + Math.random() * 7,
          isStar: Math.random() < 0.34,
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visibleRef.current) {
        curX = targetX;
        curY = targetY;
        lastSpawnX = targetX;
        lastSpawnY = targetY;
        setVisible(true);
      }
      const hit = (e.target as HTMLElement | null)?.closest(
        'a,button,[role="button"],input,select'
      );
      setIsInteractive(Boolean(hit));

      const distMoved = Math.hypot(targetX - lastSpawnX, targetY - lastSpawnY);
      if (distMoved >= 14) {
        const count = distMoved > 46 ? 3 : 2;
        spawnBurst(targetX, targetY, count);
        lastSpawnX = targetX;
        lastSpawnY = targetY;
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    const startTime = performance.now();

    const tick = (now: number) => {
      const t = (now - startTime) * 0.001;
      curX += (targetX - curX) * 0.16;
      curY += (targetY - curY) * 0.16;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${
          isInteractiveRef.current ? 1.35 : 1
        })`;
      }

      if (ctx && canvas) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        if (visibleRef.current) {
          const night = isNightRef.current;
          const colors = night ? NIGHT_SPARKLE_COLORS : DAY_SPARKLE_COLORS;

          // 1. Orbiting ambient golden bling-bling dots around cursor
          for (let i = 0; i < orbitSpecs.length; i++) {
            const spec = orbitSpecs[i];
            const theta = spec.baseAngle + t * spec.speed;
            const radiusScale = isInteractiveRef.current ? 1.24 : 1;
            const ox = targetX + Math.cos(theta) * spec.radius * radiusScale;
            const oy = targetY + Math.sin(theta) * spec.radius * radiusScale;
            const twinkle = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 4.4 + spec.twinkleOffset));
            const alpha = (night ? 0.92 : 0.78) * twinkle;

            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = colors[i % colors.length];
            ctx.shadowColor = night ? '#ffd86b' : '#f7cf52';
            ctx.shadowBlur = night ? 10 : 7;

            if (spec.isStar) {
              drawFourPointStar(ctx, ox, oy, spec.size * (0.85 + twinkle * 0.35));
            } else {
              ctx.beginPath();
              ctx.arc(ox, oy, spec.size * (0.8 + twinkle * 0.3), 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }

          // 2. Movement sparkle trail dots
          for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= p.decay;

            if (p.alpha <= 0.02) {
              particles.splice(i, 1);
              continue;
            }

            const twinkle = 0.55 + 0.45 * Math.sin(t * p.twinkleSpeed + p.twinkleOffset);
            const finalAlpha = Math.max(0, p.alpha * twinkle * (night ? 1 : 0.88));

            ctx.save();
            ctx.globalAlpha = finalAlpha;
            ctx.fillStyle = p.color;
            ctx.shadowColor = night ? '#ffe17d' : '#f2b830';
            ctx.shadowBlur = night ? 11 : 7;

            if (p.isStar) {
              drawFourPointStar(ctx, p.x, p.y, p.size * 1.45);
            } else {
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reduced, isCoarse]);

  if (reduced || isCoarse) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[45] overflow-hidden transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Ambient Radial Spotlight Aura */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 will-change-transform rounded-full"
        style={{
          width: isNight ? 540 : 440,
          height: isNight ? 540 : 440,
          background: isNight
            ? 'radial-gradient(circle, rgba(242,195,90,0.22) 0%, rgba(211,78,54,0.11) 36%, rgba(23,32,58,0) 70%)'
            : 'radial-gradient(circle, rgba(232,197,71,0.18) 0%, rgba(211,78,54,0.09) 38%, rgba(253,251,247,0) 70%)',
          mixBlendMode: isNight ? 'screen' : 'multiply',
        }}
      />

      {/* Crisp Watercolor Pinpoint Halo */}
      <div
        ref={ringRef}
        className="absolute top-0 left-0 will-change-transform rounded-full transition-[border-color,background-color] duration-200"
        style={{
          width: 34,
          height: 34,
          border: isNight
            ? '1.5px solid rgba(255, 224, 128, 0.65)'
            : '1.5px solid rgba(211, 78, 54, 0.45)',
          backgroundColor: isInteractive
            ? isNight
              ? 'rgba(242, 195, 90, 0.14)'
              : 'rgba(211, 78, 54, 0.10)'
            : 'transparent',
          boxShadow: isNight
            ? '0 0 18px rgba(242, 195, 90, 0.28)'
            : '0 0 12px rgba(232, 197, 71, 0.22)',
        }}
      />

      {/* Golden Bling-Bling Sparkles Overlay */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
    </div>
  );
};
