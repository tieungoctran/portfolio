import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export interface StreetWalkerThreeProps {
  isWalking: boolean;
  facing: 'right' | 'left';
  isNight: boolean;
  walkSpeed?: number;
  renderScale?: number;
}

const CHIBI_WALK_PATHS = [0, 1, 2, 3, 4].map((i) => `/art/frames/chibi-walk-${i}.webp`);
const CHIBI_STAND_PATHS = [0, 1, 2, 3, 4].map((i) => `/art/frames/chibi-stand-${i}.webp`);
const MILK_WALK_PATHS = Array.from({ length: 10 }, (_, i) => `/art/frames/milk-street-${i}.webp`);
const IDLE_WAVE_SEQ = [0, 0, 0, 0, 1, 2, 3, 4, 4, 3, 2, 1, 0];

function createSoftShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
    grad.addColorStop(0, 'rgba(30, 20, 14, 0.35)');
    grad.addColorStop(0.55, 'rgba(30, 20, 14, 0.14)');
    grad.addColorStop(1, 'rgba(30, 20, 14, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Three.js 3D Street Walker Rig for `/street`:
 * - Walking: 5-frame Chibi side-walk (`chibi-walk-0..4`) + 10-frame Bé Milk (`milk-street-0..9`)
 * - Idle: 5-frame waving/blinking Chibi (`chibi-stand-0..4`) + Bé Milk (`milk-orbit-a-8`)
 */
export const StreetWalkerThree: React.FC<StreetWalkerThreeProps> = ({
  isWalking,
  facing,
  isNight,
  walkSpeed = 1,
  renderScale = 1,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({ isWalking, facing, isNight, walkSpeed });
  const renderScaleRef = useRef(renderScale);
  const updateSizeRef = useRef<(() => void) | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    stateRef.current = { isWalking, facing, isNight, walkSpeed };
  }, [isWalking, facing, isNight, walkSpeed]);

  useEffect(() => {
    renderScaleRef.current = renderScale;
    updateSizeRef.current?.();
  }, [renderScale]);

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
    renderer.setPixelRatio(Math.min((window.devicePixelRatio || 1) * renderScaleRef.current, 4));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 260 / 240, 0.1, 30);
    camera.position.set(0, 0.55, 6.8);
    camera.lookAt(0, -0.1, 0);

    const walkerGroup = new THREE.Group();
    scene.add(walkerGroup);

    const loader = new THREE.TextureLoader();
    const texturesToDispose: THREE.Texture[] = [];
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const loadTex = (url: string) => {
      const t = loader.load(url);
      t.colorSpace = THREE.SRGBColorSpace;
      t.minFilter = THREE.LinearFilter;
      t.magFilter = THREE.LinearFilter;
      t.generateMipmaps = false;
      t.anisotropy = maxAniso;
      texturesToDispose.push(t);
      return t;
    };

    const chibiWalkTex = CHIBI_WALK_PATHS.map(loadTex);
    const chibiStandTex = CHIBI_STAND_PATHS.map(loadTex);
    const milkWalkTex = MILK_WALK_PATHS.map(loadTex);
    const milkIdleTex = loadTex('/art/frames/milk-orbit-a-8.webp');

    const shadowTex = createSoftShadowTexture();
    texturesToDispose.push(shadowTex);

    const groundY = -1.25;

    // Contact shadows
    const cShadGeo = new THREE.PlaneGeometry(1.5, 0.45);
    const cShadMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    });
    const chibiShadow = new THREE.Mesh(cShadGeo, cShadMat);
    chibiShadow.rotation.x = -Math.PI / 2;
    chibiShadow.position.set(-0.22, groundY, 0);
    walkerGroup.add(chibiShadow);

    const mShadGeo = new THREE.PlaneGeometry(1.05, 0.36);
    const mShadMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.6,
    });
    const milkShadow = new THREE.Mesh(mShadGeo, mShadMat);
    milkShadow.rotation.x = -Math.PI / 2;
    milkShadow.position.set(0.75, groundY, 0.15);
    walkerGroup.add(milkShadow);

    // Chibi Mesh (420 x 560 walk / 512 x 660 stand, both ~0.76 aspect)
    const chibiH = 2.42;
    const chibiGeo = new THREE.PlaneGeometry(chibiH * 0.76, chibiH);
    const chibiMat = new THREE.MeshBasicMaterial({
      map: chibiStandTex[0],
      transparent: true,
      alphaTest: 0.08,
      depthWrite: true,
      side: THREE.DoubleSide,
    });
    const chibiMesh = new THREE.Mesh(chibiGeo, chibiMat);
    chibiMesh.position.set(-0.22, groundY + chibiH / 2, 0);
    walkerGroup.add(chibiMesh);

    // Bé Milk Mesh (420 x 300 street walk)
    const milkH = 0.86;
    const milkGeo = new THREE.PlaneGeometry(milkH * (420 / 300), milkH);
    const milkMat = new THREE.MeshBasicMaterial({
      map: milkIdleTex,
      transparent: true,
      alphaTest: 0.08,
      depthWrite: true,
      side: THREE.DoubleSide,
    });
    const milkMesh = new THREE.Mesh(milkGeo, milkMat);
    milkMesh.position.set(0.72, groundY + milkH / 2, 0.25);
    walkerGroup.add(milkMesh);

    const updateSize = () => {
      if (!container) return;
      const w = Math.max(180, container.clientWidth);
      const h = Math.max(180, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min((window.devicePixelRatio || 1) * renderScaleRef.current, 4));
      renderer.setSize(w, h, false);
    };
    updateSizeRef.current = updateSize;
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    let rafId = 0;
    let lastTs = performance.now();
    let walkAcc = 0;
    let milkAcc = 0;
    let idleAcc = 0;
    let chibiWalkIdx = 0;
    let milkWalkIdx = 0;
    let idleSeqIdx = 0;
    let currentMilkX = 0.72;
    let currentChibiX = -0.22;
    let currentSpeed = 0;
    let bouncePhase = 0;
    let lastChibiMap: THREE.Texture = chibiStandTex[0];
    let lastMilkMap: THREE.Texture = milkIdleTex;

    const animate = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      const t = now * 0.001;
      const { isWalking: walking, facing: dir, walkSpeed: rawSpeed } = stateRef.current;
      const sign = dir === 'right' ? 1 : -1;
      const targetSpeed = walking ? Math.min(1.6, Math.max(0.2, rawSpeed)) : 0;
      currentSpeed = THREE.MathUtils.damp(currentSpeed, targetSpeed, 9, dt);

      if (walking) {
        const cadenceScale = Math.min(1.4, currentSpeed);
        const chibiFps = 7.2 + cadenceScale * 4.2;
        const milkFps = 9.5 + cadenceScale * 5.2;

        walkAcc += dt * chibiFps;
        if (walkAcc >= 1) {
          const steps = Math.floor(walkAcc);
          walkAcc -= steps;
          chibiWalkIdx = (chibiWalkIdx + steps) % chibiWalkTex.length;
        }
        milkAcc += dt * milkFps;
        if (milkAcc >= 1) {
          const steps = Math.floor(milkAcc);
          milkAcc -= steps;
          milkWalkIdx = (milkWalkIdx + steps) % milkWalkTex.length;
        }

        const nextChibiMap = chibiWalkTex[chibiWalkIdx];
        if (nextChibiMap !== lastChibiMap) {
          chibiMat.map = nextChibiMap;
          chibiMat.needsUpdate = true;
          lastChibiMap = nextChibiMap;
        }
        const nextMilkMap = milkWalkTex[milkWalkIdx];
        if (nextMilkMap !== lastMilkMap) {
          milkMat.map = nextMilkMap;
          milkMat.needsUpdate = true;
          lastMilkMap = nextMilkMap;
        }

        chibiMesh.scale.set(sign, 1, 1);
        milkMesh.scale.set(sign, 1, 1);

        // Chibi leads, Bé Milk trots right behind/beside her (frame-rate independent damping)
        const targetChibiX = dir === 'right' ? 0.16 : -0.16;
        const targetMilkX = dir === 'right' ? -0.78 : 0.78;
        currentChibiX = THREE.MathUtils.damp(currentChibiX, targetChibiX, 8, dt);
        currentMilkX = THREE.MathUtils.damp(currentMilkX, targetMilkX, 8, dt);

        bouncePhase += dt * (8.2 + cadenceScale * 4.6);
        const bounceStrength = Math.min(1, currentSpeed);
        const stepBounce = Math.abs(Math.sin(bouncePhase)) * 0.045 * bounceStrength;
        const targetLean = -sign * bounceStrength * 0.045;
        chibiMesh.rotation.z = THREE.MathUtils.damp(chibiMesh.rotation.z, targetLean, 10, dt);
        milkMesh.rotation.z = THREE.MathUtils.damp(milkMesh.rotation.z, -sign * bounceStrength * 0.025, 10, dt);

        chibiMesh.position.set(currentChibiX, groundY + chibiH / 2 + stepBounce, 0);
        milkMesh.position.set(currentMilkX, groundY + milkH / 2 + stepBounce * 0.75, 0.25);
      } else {
        idleAcc += dt * 6.5;
        if (idleAcc >= 1) {
          const steps = Math.floor(idleAcc);
          idleAcc -= steps;
          idleSeqIdx = (idleSeqIdx + steps) % IDLE_WAVE_SEQ.length;
        }
        const nextChibiMap = chibiStandTex[IDLE_WAVE_SEQ[idleSeqIdx]];
        if (nextChibiMap !== lastChibiMap) {
          chibiMat.map = nextChibiMap;
          chibiMat.needsUpdate = true;
          lastChibiMap = nextChibiMap;
        }
        if (milkIdleTex !== lastMilkMap) {
          milkMat.map = milkIdleTex;
          milkMat.needsUpdate = true;
          lastMilkMap = milkIdleTex;
        }

        chibiMesh.scale.set(1, 1, 1);
        milkMesh.scale.set(1, 1, 1);

        currentChibiX = THREE.MathUtils.damp(currentChibiX, -0.22, 7, dt);
        currentMilkX = THREE.MathUtils.damp(currentMilkX, 0.72, 7, dt);
        chibiMesh.rotation.z = THREE.MathUtils.damp(chibiMesh.rotation.z, 0, 10, dt);
        milkMesh.rotation.z = THREE.MathUtils.damp(milkMesh.rotation.z, 0, 10, dt);

        const breathe = Math.sin(t * 2.2) * 0.02;
        chibiMesh.position.set(currentChibiX, groundY + chibiH / 2 + breathe, 0);
        milkMesh.position.set(currentMilkX, groundY + milkH / 2, 0.25);
      }

      chibiShadow.position.x = currentChibiX;
      milkShadow.position.x = currentMilkX;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      updateSizeRef.current = null;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      cShadGeo.dispose();
      cShadMat.dispose();
      mShadGeo.dispose();
      mShadMat.dispose();
      chibiGeo.dispose();
      chibiMat.dispose();
      milkGeo.dispose();
      milkMat.dispose();
      texturesToDispose.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, [reducedMotion]);

  if (reducedMotion || webglFailed) {
    return (
      <div className="flex items-end">
        <img
          src={isWalking ? '/art/frames/chibi-walk-0.webp' : '/art/frames/chibi-stand-0.webp'}
          alt="Chibi Tiểu Ngọc đang dạo phố"
          className={`w-28 sm:w-32 h-auto object-contain ${isWalking && facing === 'left' ? '-scale-x-100' : ''}`}
        />
        <img
          src={isWalking ? '/art/frames/milk-street-0.webp' : '/art/frames/milk-orbit-a-8.webp'}
          alt="Bé mèo Milk"
          className={`w-20 h-auto object-contain -ml-2 mb-1 ${isWalking && facing === 'left' ? '-scale-x-100' : ''}`}
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Chibi Tiểu Ngọc và bé mèo Milk đang dạo phố"
      className="w-[240px] h-[220px] sm:w-[275px] sm:h-[250px]"
    />
  );
};
