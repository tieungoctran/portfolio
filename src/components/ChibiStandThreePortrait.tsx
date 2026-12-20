import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export interface ChibiStandThreePortraitProps {
  isNight: boolean;
  className?: string;
  compact?: boolean;
}

const STAND_FRAME_PATHS = [0, 1, 2, 3, 4].map((i) => `/art/frames/chibi-stand-${i}.webp`);
const WAVE_SEQ = [0, 0, 0, 0, 0, 1, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 1, 0];

function createStarTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 48;
  canvas.height = 48;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.translate(24, 24);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.lineTo(Math.cos(a) * 16, Math.sin(a) * 16);
      ctx.lineTo(Math.cos(a + Math.PI / 4) * 3.5, Math.sin(a + Math.PI / 4) * 3.5);
    }
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Three.js 3D Portrait Rig for the About section using `chibi đứng frame` (5 frames).
 */
export const ChibiStandThreePortrait: React.FC<ChibiStandThreePortraitProps> = ({
  isNight,
  className,
  compact = false,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isNightRef = useRef(isNight);
  const waveBoostRef = useRef(0);
  const [webglFailed, setWebglFailed] = useState(false);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    isNightRef.current = isNight;
  }, [isNight]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30);
    camera.position.set(0, compact ? 0.08 : 0.25, compact ? 5.15 : 5.4);
    camera.lookAt(0, 0, 0);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const loader = new THREE.TextureLoader();
    const textures = STAND_FRAME_PATHS.map((url) => {
      const t = loader.load(url);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    });

    const h = 2.65;
    const w = h * (512 / 660);
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({
      map: textures[0],
      transparent: true,
      alphaTest: 0.08,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    rootGroup.add(mesh);

    const starTex = createStarTexture();
    const starCount = 10;
    const starPos = new Float32Array(starCount * 3);
    const starSeeds = Array.from({ length: starCount }, (_, i) => ({
      a: (i / starCount) * Math.PI * 2,
      r: 1.05 + (i % 3) * 0.22,
      y: -0.9 + (i % 5) * 0.45,
      s: 0.35 + (i % 3) * 0.15,
    }));
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      map: starTex,
      size: 0.18,
      color: isNightRef.current ? 0xf2c35a : 0xd34e36,
      transparent: true,
      depthWrite: false,
      opacity: 0.8,
    });
    rootGroup.add(new THREE.Points(starGeo, starMat));

    const updateSize = () => {
      if (!container) return;
      const minDim = compact ? 96 : 180;
      const cw = Math.max(minDim, container.clientWidth);
      const ch = Math.max(minDim, container.clientHeight);
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch, false);
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    let tiltX = 0;
    let tiltY = 0;
    const onMove = (e: PointerEvent) => {
      const r = container.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      tiltY = (((e.clientX - r.left) / r.width) * 2 - 1) * 0.18;
      tiltX = -(((e.clientY - r.top) / r.height) * 2 - 1) * 0.1;
    };
    const onLeave = () => {
      tiltX = 0;
      tiltY = 0;
    };
    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerleave', onLeave);

    let rafId = 0;
    let lastTs = performance.now();
    let acc = 0;
    let seqIdx = 0;
    let prevFrame = 0;

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const t = now * 0.001;
      const fast = now < waveBoostRef.current;

      acc += dt * (fast ? 11 : 6.8);
      if (acc >= 1) {
        const steps = Math.floor(acc);
        acc -= steps;
        seqIdx = (seqIdx + steps) % WAVE_SEQ.length;
        const f = WAVE_SEQ[seqIdx];
        if (f !== prevFrame) {
          prevFrame = f;
          mat.map = textures[f];
          mat.needsUpdate = true;
        }
      }

      const breathe = 1 + Math.sin(t * 2) * 0.014;
      mesh.scale.set(breathe, breathe, 1);

      starMat.color.setHex(isNightRef.current ? 0xf2c35a : 0xd34e36);
      const posAttr = starGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < starCount; i++) {
        const s = starSeeds[i];
        const a = s.a + t * s.s;
        posAttr.setXYZ(i, Math.cos(a) * s.r, s.y + Math.sin(t * 2 + i) * 0.1, Math.sin(a) * 0.45);
      }
      posAttr.needsUpdate = true;

      rootGroup.rotation.x += (tiltX - rootGroup.rotation.x) * 0.08;
      rootGroup.rotation.y += (tiltY - rootGroup.rotation.y) * 0.08;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      geo.dispose();
      mat.dispose();
      starGeo.dispose();
      starMat.dispose();
      starTex.dispose();
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, [compact, reducedMotion]);

  if (reducedMotion || webglFailed) {
    return (
      <img
        src="/art/frames/chibi-stand-0.webp"
        alt="Chân dung minh họa Trần Tiểu Ngọc"
        className={className ?? 'w-52 h-auto mx-auto object-contain'}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      onClick={() => {
        waveBoostRef.current = performance.now() + 1800;
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          waveBoostRef.current = performance.now() + 1800;
        }
      }}
      aria-label="Chân dung 3D Chibi Trần Tiểu Ngọc vẫy tay. Nhấn để vẫy tay nhanh hơn."
      className={className ?? 'w-full h-64 mx-auto cursor-pointer focus:outline-none'}
    />
  );
};
