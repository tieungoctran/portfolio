import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export interface ChibiSitThreeStageProps {
  isNight: boolean;
  className?: string;
}

const SWING_PATHS = [0, 1, 2, 3, 4].map((i) => `/art/frames/chibi-sit-swing-${i}.webp`);
const WINK_PATHS = [0, 1, 2, 3, 4].map((i) => `/art/frames/chibi-sit-wink-${i}.webp`);

// 2 gentle leg-swing cycles (indices 0..4) followed by 1 head-tilt wink cycle (indices 5..9)
const SIT_CHOREO_SEQ = [
  0, 1, 2, 3, 4, 3, 2, 1, 0,
  1, 2, 3, 4, 3, 2, 1, 0,
  5, 6, 7, 7, 8, 9, 0,
];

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
 * Three.js 3D Sitting Chibi Rig perched atop the Craft Pillars card,
 * combining `Chibi girl's gentle leg swing` (frames 0..4) and `... swing 2` (wink frames 5..9).
 */
export const ChibiSitThreeStage: React.FC<ChibiSitThreeStageProps> = ({
  isNight,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isNightRef = useRef(isNight);
  const jumpToWinkRef = useRef(false);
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
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 30);
    camera.position.set(0, 0.1, 5.2);
    camera.lookAt(0, 0, 0);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const loader = new THREE.TextureLoader();
    const allTextures = [...SWING_PATHS, ...WINK_PATHS].map((url) => {
      const t = loader.load(url);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    });

    const h = 2.55;
    const w = h * (512 / 680);
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({
      map: allTextures[0],
      transparent: true,
      alphaTest: 0.08,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    rootGroup.add(mesh);

    // Subtle winking sparkle stars beside her head
    const starTex = createStarTexture();
    const starCount = 6;
    const starPos = new Float32Array(starCount * 3);
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      map: starTex,
      size: 0.22,
      color: 0xf2c35a,
      transparent: true,
      depthWrite: false,
      opacity: 0,
    });
    rootGroup.add(new THREE.Points(starGeo, starMat));

    const updateSize = () => {
      if (!container) return;
      const cw = Math.max(120, container.clientWidth);
      const ch = Math.max(140, container.clientHeight);
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch, false);
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    let tiltY = 0;
    const onMove = (e: PointerEvent) => {
      const r = container.getBoundingClientRect();
      if (r.width <= 0) return;
      tiltY = (((e.clientX - r.left) / r.width) * 2 - 1) * 0.14;
    };
    const onLeave = () => {
      tiltY = 0;
    };
    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerleave', onLeave);

    let rafId = 0;
    let lastTs = performance.now();
    let acc = 0;
    let seqIdx = 0;
    let prevTexIdx = 0;

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const t = now * 0.001;

      if (jumpToWinkRef.current) {
        jumpToWinkRef.current = false;
        seqIdx = 17; // Start of wink sequence
        acc = 0;
      }

      acc += dt * 7.2;
      if (acc >= 1) {
        const steps = Math.floor(acc);
        acc -= steps;
        seqIdx = (seqIdx + steps) % SIT_CHOREO_SEQ.length;
        const texIdx = SIT_CHOREO_SEQ[seqIdx];
        if (texIdx !== prevTexIdx) {
          prevTexIdx = texIdx;
          mat.map = allTextures[texIdx];
          mat.needsUpdate = true;
        }
      }

      const isWinking = prevTexIdx >= 5;
      starMat.color.setHex(isNightRef.current ? 0xf2c35a : 0xd34e36);
      starMat.opacity += ((isWinking ? 0.95 : 0.18) - starMat.opacity) * 0.15;

      const posAttr = starGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < starCount; i++) {
        const a = (i / starCount) * Math.PI * 2 + t * 1.4;
        const r = isWinking ? 1.02 + Math.sin(t * 6 + i) * 0.08 : 0.92;
        posAttr.setXYZ(i, Math.cos(a) * r, 0.45 + Math.sin(a) * 0.52, 0.15);
      }
      posAttr.needsUpdate = true;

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
      allTextures.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, [reducedMotion]);

  if (reducedMotion || webglFailed) {
    return (
      <img
        src="/art/frames/chibi-sit-swing-0.webp"
        alt="Chibi Tiểu Ngọc ngồi trên thẻ"
        className={`w-28 sm:w-36 h-auto object-contain ${className}`}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      onClick={() => {
        jumpToWinkRef.current = true;
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          jumpToWinkRef.current = true;
        }
      }}
      title="Nhấn để Chibi nháy mắt chào bạn!"
      aria-label="Chibi Tiểu Ngọc ngồi đung đưa chân và nháy mắt trên viền thẻ"
      className={`w-36 h-48 sm:w-44 sm:h-56 cursor-pointer focus:outline-none ${className}`}
    />
  );
};
