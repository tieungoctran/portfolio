import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export interface ChibiMilkThreeStageProps {
  isNight: boolean;
  className?: string;
}

const STAND_FRAME_PATHS = [0, 1, 2, 3, 4].map((i) => `/art/frames/chibi-stand-${i}.webp`);
const MILK_GIF_PATHS = Array.from(
  { length: 20 },
  (_, i) => `/art/frames/milk-gif-${String(i).padStart(2, '0')}.webp`
);
const CHIBI_WAVE_SEQ = [0, 0, 0, 0, 0, 0, 1, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 1, 0];

// Exact [cx, bottomY] paw centers in the 640x360 cropped GIF frame sequence (F00..F19)
const MILK_PAW_ANCHORS: ReadonlyArray<readonly [number, number]> = [
  [319.5, 336],
  [402.5, 331],
  [477.0, 316],
  [535.5, 293],
  [573.0, 263],
  [586.0, 232],
  [573.0, 200],
  [535.0, 170],
  [479.0, 147],
  [404.0, 132],
  [322.5, 127],
  [240.0, 132],
  [166.5, 147],
  [108.0, 170],
  [69.0, 200],
  [56.0, 232],
  [67.5, 263],
  [105.0, 293],
  [162.0, 316],
  [237.0, 331],
];

function createSoftShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 60);
    grad.addColorStop(0, 'rgba(18, 12, 8, 0.56)');
    grad.addColorStop(0.5, 'rgba(18, 12, 8, 0.28)');
    grad.addColorStop(0.85, 'rgba(18, 12, 8, 0.06)');
    grad.addColorStop(1, 'rgba(18, 12, 8, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStarSpriteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.translate(32, 32);
    const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, 26);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.35, 'rgba(255, 240, 190, 0.72)');
    grad.addColorStop(1, 'rgba(255, 240, 190, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.lineTo(Math.cos(a) * 18, Math.sin(a) * 18);
      ctx.lineTo(Math.cos(a + Math.PI / 4) * 4, Math.sin(a + Math.PI / 4) * 4);
    }
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Hero Three.js 3D Stage:
 * - Chibi Tiểu Ngọc 5-frame waving & blinking centerpiece with soft contact shadow
 * - Bé mèo Milk 20-frame real GIF ellipse orbit (gentle 9.5fps pace) with moving paw shadow & Z sorting
 * - Dashed elliptical orbit ring beneath Chibi aligned to the exact GIF trajectory
 */
export const ChibiMilkThreeStage: React.FC<ChibiMilkThreeStageProps> = ({
  isNight,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isNightRef = useRef(isNight);
  const boostUntilRef = useRef(0);
  const [webglFailed, setWebglFailed] = useState(false);
  const [hasTapped, setHasTapped] = useState(false);
  const [isZooming, setIsZooming] = useState(false);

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
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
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
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0.62, 7.45);
    camera.lookAt(0, -0.06, 0);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const pedestalGroup = new THREE.Group();
    stageGroup.add(pedestalGroup);

    const chibiGroup = new THREE.Group();
    stageGroup.add(chibiGroup);

    const milkGroup = new THREE.Group();
    stageGroup.add(milkGroup);

    const sparkleGroup = new THREE.Group();
    stageGroup.add(sparkleGroup);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];
    const texturesToDispose: THREE.Texture[] = [];

    const groundY = -1.12;
    const milkPlaneWidth = 3.95;
    const milkPlaneHeight = milkPlaneWidth * (360 / 640);
    const milkCenterY = groundY + 0.15 * milkPlaneHeight;

    const shadowTex = createSoftShadowTexture();
    const starTex = createStarSpriteTexture();
    texturesToDispose.push(shadowTex, starTex);

    // 1. Dashed Elliptical Orbit Ring aligned to the exact paw trajectory of the 20 GIF frames
    const orbitRx = 1.66;
    const orbitRy = 0.62;
    const orbitPoints: THREE.Vector3[] = [];
    for (let i = 0; i <= 80; i++) {
      const a = (i / 80) * Math.PI * 2;
      orbitPoints.push(
        new THREE.Vector3(orbitRx * Math.sin(a), groundY + orbitRy * Math.cos(a) - 0.02, -0.06)
      );
    }
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPoints);
    const orbitMat = new THREE.LineDashedMaterial({
      color: isNightRef.current ? 0xf2c35a : 0x7a5c47,
      dashSize: 0.14,
      gapSize: 0.11,
      transparent: true,
      opacity: isNightRef.current ? 0.54 : 0.42,
    });
    const orbitLine = new THREE.Line(orbitGeo, orbitMat);
    orbitLine.computeLineDistances();
    pedestalGroup.add(orbitLine);
    geometriesToDispose.push(orbitGeo);
    materialsToDispose.push(orbitMat);

    // 2. Soft Visible Ground Contact Shadow beneath Chibi's sneakers
    const chibiShadowGeo = new THREE.PlaneGeometry(1.48, 0.34);
    const chibiShadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: isNightRef.current ? 0.72 : 0.56,
    });
    const chibiShadow = new THREE.Mesh(chibiShadowGeo, chibiShadowMat);
    chibiShadow.position.set(0, groundY + 0.02, -0.03);
    pedestalGroup.add(chibiShadow);
    geometriesToDispose.push(chibiShadowGeo);
    materialsToDispose.push(chibiShadowMat);

    // 3. Soft Dynamic Contact Shadow beneath Bé Milk's paws
    const milkShadowGeo = new THREE.PlaneGeometry(0.84, 0.22);
    const milkShadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: isNightRef.current ? 0.65 : 0.50,
    });
    const milkShadow = new THREE.Mesh(milkShadowGeo, milkShadowMat);
    pedestalGroup.add(milkShadow);
    geometriesToDispose.push(milkShadowGeo);
    materialsToDispose.push(milkShadowMat);

    // 4. Chibi 5-frame Waving & Blinking Rig (512 x 660)
    const loader = new THREE.TextureLoader();
    const standTextures = STAND_FRAME_PATHS.map((url) => {
      const tex = loader.load(url);
      tex.colorSpace = THREE.SRGBColorSpace;
      texturesToDispose.push(tex);
      return tex;
    });

    const chibiHeight = 2.58;
    const chibiWidth = chibiHeight * (512 / 660);
    const chibiGeo = new THREE.PlaneGeometry(chibiWidth, chibiHeight);
    const chibiMat = new THREE.MeshBasicMaterial({
      map: standTextures[0],
      transparent: true,
      alphaTest: 0.08,
      depthWrite: true,
      side: THREE.DoubleSide,
    });
    const chibiMesh = new THREE.Mesh(chibiGeo, chibiMat);
    chibiMesh.position.set(0, groundY + chibiHeight / 2, 0);
    chibiGroup.add(chibiMesh);
    geometriesToDispose.push(chibiGeo);
    materialsToDispose.push(chibiMat);

    // 5. Bé Milk 20-frame GIF Ellipse Orbit Plane (640 x 360)
    const milkGifTextures = MILK_GIF_PATHS.map((url) => {
      const tex = loader.load(url);
      tex.colorSpace = THREE.SRGBColorSpace;
      texturesToDispose.push(tex);
      return tex;
    });

    const milkGeo = new THREE.PlaneGeometry(milkPlaneWidth, milkPlaneHeight);
    const milkMat = new THREE.MeshBasicMaterial({
      map: milkGifTextures[0],
      transparent: true,
      alphaTest: 0.08,
      depthWrite: true,
      side: THREE.DoubleSide,
    });
    const milkMesh = new THREE.Mesh(milkGeo, milkMat);
    milkMesh.position.set(0, milkCenterY, 0.28);
    milkGroup.add(milkMesh);
    geometriesToDispose.push(milkGeo);
    materialsToDispose.push(milkMat);

    const syncMilkShadow = (idx: number) => {
      const [cx, bottomY] = MILK_PAW_ANCHORS[idx];
      const sx = (cx / 640 - 0.5) * milkPlaneWidth;
      const sy = milkCenterY + (0.5 - bottomY / 360) * milkPlaneHeight + 0.03;
      const sz = idx >= 6 && idx <= 14 ? -0.30 : 0.26;
      milkShadow.position.set(sx, sy, sz);
    };
    syncMilkShadow(0);

    // 6. Floating 3D Stars
    const starCount = 16;
    const starPos = new Float32Array(starCount * 3);
    const starSeeds = Array.from({ length: starCount }, (_, i) => ({
      angle: (i / starCount) * Math.PI * 2,
      radius: 1.44 + (i % 4) * 0.34,
      baseY: -0.82 + (i % 6) * 0.46,
      speed: 0.24 + (i % 3) * 0.12,
    }));
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      map: starTex,
      size: 0.22,
      color: isNightRef.current ? 0xf2c35a : 0xe59f42,
      transparent: true,
      depthWrite: false,
      opacity: isNightRef.current ? 0.92 : 0.72,
    });
    sparkleGroup.add(new THREE.Points(starGeo, starMat));
    geometriesToDispose.push(starGeo);
    materialsToDispose.push(starMat);

    const updateSize = () => {
      if (!container) return;
      const w = Math.max(240, container.clientWidth);
      const h = Math.max(240, container.clientHeight);
      camera.aspect = w / h;
      camera.fov = w / h < 1.05 ? 40 : 34;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    let targetTiltX = 0;
    let targetTiltY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetTiltY = nx * 0.14;
      targetTiltX = -ny * 0.08;
    };
    const onPointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    let lastTs = performance.now();
    let gifAcc = 0;
    let gifIdx = 0;
    let chibiFrameAcc = 0;
    let chibiSeqIdx = 0;
    let lastStandIdx = 0;

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const t = now * 0.001;

      const boosting = now < boostUntilRef.current;
      // Gentle relaxed orbit at 9.5fps (~105ms/frame); faster 16fps when clicked
      const gifFps = boosting ? 16.0 : 9.5;
      const chibiFps = boosting ? 10.5 : 6.8;

      gifAcc += dt * gifFps;
      if (gifAcc >= 1) {
        const steps = Math.floor(gifAcc);
        gifAcc -= steps;
        gifIdx = (gifIdx + steps) % MILK_GIF_PATHS.length;
        milkMat.map = milkGifTextures[gifIdx];
        milkMat.needsUpdate = true;
        // Back arc frames (06..14) cross cleanly behind Chibi; front arc (00..05, 15..19) cross in front
        milkMesh.position.z = gifIdx >= 6 && gifIdx <= 14 ? -0.28 : 0.28;
        syncMilkShadow(gifIdx);
      }

      chibiFrameAcc += dt * chibiFps;
      if (chibiFrameAcc >= 1) {
        const steps = Math.floor(chibiFrameAcc);
        chibiFrameAcc -= steps;
        chibiSeqIdx = (chibiSeqIdx + steps) % CHIBI_WAVE_SEQ.length;
        const nextStandIdx = CHIBI_WAVE_SEQ[chibiSeqIdx];
        if (nextStandIdx !== lastStandIdx) {
          lastStandIdx = nextStandIdx;
          chibiMat.map = standTextures[nextStandIdx];
          chibiMat.needsUpdate = true;
        }
      }

      const breathe = 1 + Math.sin(t * 2.1) * 0.012;
      chibiMesh.scale.set(breathe, breathe, 1);
      chibiMesh.position.y = groundY + (chibiHeight * breathe) / 2;

      const night = isNightRef.current;
      orbitMat.color.setHex(night ? 0xf2c35a : 0x7a5c47);
      orbitMat.opacity = night ? 0.54 : 0.42;
      chibiShadowMat.opacity = night ? 0.72 : 0.56;
      milkShadowMat.opacity = night ? 0.65 : 0.50;
      starMat.color.setHex(night ? 0xf2c35a : 0xe59f42);
      starMat.opacity = night ? 0.92 : 0.72;

      const posAttr = starGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < starCount; i++) {
        const s = starSeeds[i];
        const a = s.angle + t * s.speed;
        posAttr.setXYZ(
          i,
          Math.cos(a) * s.radius,
          s.baseY + Math.sin(t * 1.8 + i) * 0.14,
          Math.sin(a) * (s.radius * 0.65)
        );
      }
      posAttr.needsUpdate = true;

      stageGroup.rotation.x += (targetTiltX - stageGroup.rotation.x) * 0.08;
      stageGroup.rotation.y += (targetTiltY - stageGroup.rotation.y) * 0.08;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      texturesToDispose.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, [reducedMotion]);

  const handleStageTap = () => {
    setHasTapped(true);
    boostUntilRef.current = performance.now() + 2600;
    setIsZooming(true);
    window.setTimeout(() => {
      if (performance.now() >= boostUntilRef.current - 50) {
        setIsZooming(false);
      }
    }, 2650);
  };

  if (reducedMotion || webglFailed) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <img
          src="/art/frames/chibi-stand-0.webp"
          alt="Chibi Trần Tiểu Ngọc"
          className="relative z-10 w-48 sm:w-56 h-auto object-contain drop-shadow-[0_12px_16px_rgba(74,55,40,0.22)]"
        />
        <img
          src="/art/frames/milk-gif-00.webp"
          alt="Bé mèo Milk"
          className="relative z-20 w-52 sm:w-64 h-auto object-contain -ml-28 mt-28 drop-shadow-[0_10px_12px_rgba(74,55,40,0.24)]"
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-[330px] sm:h-[400px] ${className}`}>
      <div
        ref={containerRef}
        onClick={handleStageTap}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleStageTap();
          }
        }}
        aria-label="Sân khấu 3D Chibi Tiểu Ngọc vẫy tay và bé mèo Milk chạy vòng elip quanh nhân vật. Nhấn để chạy nhanh hơn."
        className="w-full h-full cursor-pointer focus:outline-none"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap border transition-all duration-300 ${
          isZooming
            ? 'bg-brand-500 text-paper border-brand-600 scale-105 opacity-100'
            : hasTapped
            ? 'opacity-0'
            : 'bg-paper/85 dark:bg-night-card/85 text-ink dark:text-night-text border-[#4a3728]/25 dark:border-night-lamp/40 opacity-90'
        }`}
      >
        {isZooming ? 'Bé Milk đang chạy tăng tốc! 🐾' : 'Chạm để bé Milk chạy vòng quanh nhanh hơn ✨'}
      </div>
    </div>
  );
};
