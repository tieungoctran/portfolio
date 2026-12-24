import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { createLotus99T } from '../models/createLotus99T';

export const F1Car3DStage: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [autoSpin, setAutoSpin] = useState(true);
  const autoSpinRef = useRef(autoSpin);
  autoSpinRef.current = autoSpin;
  const resetRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);

    const defaultYaw = -0.62;
    const defaultPitch = 0.25;
    const defaultDist = 8.0;

    let targetYaw = defaultYaw;
    let targetPitch = defaultPitch;
    let currentYaw = defaultYaw;
    let currentPitch = defaultPitch;
    let dist = defaultDist;

    // Fully transparent WebGL canvas (PNG-style isolated car over any theme background!)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.16;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 3-point soft automotive studio lighting
    scene.add(new THREE.HemisphereLight(0xffffff, 0x3b352c, 1.35));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.25);
    keyLight.position.set(5, 8, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.radius = 4;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe4eeff, 0.9);
    fillLight.position.set(-6, 4, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffe19c, 1.1);
    rimLight.position.set(-4, 5, -6);
    scene.add(rimLight);

    // Soft transparent contact shadow plane
    const shadowPlane = new THREE.Mesh(
      new THREE.CircleGeometry(3.4, 64),
      new THREE.ShadowMaterial({ opacity: 0.22 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    const car = createLotus99T();
    // Center car nicely around origin with tires resting on y=0
    const box = new THREE.Box3().setFromObject(car);
    const center = new THREE.Vector3();
    box.getCenter(center);
    car.position.x -= center.x;
    car.position.z -= center.z;
    car.position.y -= box.min.y;
    scene.add(car);

    // Drag / Touch controls for smooth 360° orbit
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      setAutoSpin(false);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetYaw -= dx * 0.011;
      targetPitch = Math.max(0.06, Math.min(1.2, targetPitch + dy * 0.008));
    };
    const onPointerUp = () => {
      dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      dist = Math.max(3.8, Math.min(9.2, dist + e.deltaY * 0.004));
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    resetRef.current = () => {
      targetYaw = defaultYaw;
      targetPitch = defaultPitch;
      dist = defaultDist;
      setAutoSpin(true);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (autoSpinRef.current && !dragging) {
        targetYaw += 0.0075;
      }
      currentYaw += (targetYaw - currentYaw) * 0.09;
      currentPitch += (targetPitch - currentPitch) * 0.09;
      const cy = Math.cos(currentPitch) * dist;
      camera.position.set(
        Math.sin(currentYaw) * cy,
        Math.sin(currentPitch) * dist + 0.25,
        Math.cos(currentYaw) * cy
      );
      camera.lookAt(0, 0.34, 0);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-transparent select-none">
      <div ref={mountRef} className="w-full h-full touch-none" />
      <div className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-ink/85 text-[#f5d061] text-[10px] font-mono font-bold tracking-wider">
        3D · 360° KÉO ĐỂ XOAY
      </div>
      <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setAutoSpin((v) => !v)}
          aria-label={autoSpin ? 'Tạm dừng xoay' : 'Tự động xoay'}
          className="p-1.5 rounded bg-ink/85 text-paper border border-white/15 hover:border-[#f5b800]/60 cursor-pointer"
        >
          {autoSpin ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
        <button
          type="button"
          onClick={() => resetRef.current?.()}
          aria-label="Đặt lại góc nhìn"
          className="p-1.5 rounded bg-ink/85 text-paper border border-white/15 hover:border-[#f5b800]/60 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
