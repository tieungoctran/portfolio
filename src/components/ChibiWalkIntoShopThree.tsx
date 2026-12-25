import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const WALK_FRAMES = [
  '/art/walk-back/walk-01.webp',
  '/art/walk-back/walk-02.webp',
  '/art/walk-back/walk-03.webp',
  '/art/walk-back/walk-04.webp',
  '/art/walk-back/walk-05.webp',
  '/art/walk-back/walk-06.webp',
  '/art/walk-back/walk-07.webp',
  '/art/walk-back/walk-08.webp',
  '/art/walk-back/walk-09.webp',
  '/art/walk-back/walk-10.webp',
];

interface ChibiWalkIntoShopThreeProps {
  onArrived: () => void;
  renderScale?: number;
}

/**
 * Pure transparent inline Three.js WebGL 10-frame back-view Chibi walker.
 * Renders directly in front of the clicked storefront inside the live street scene
 * (no dark modal overlay, no zooming the storefront).
 */
export const ChibiWalkIntoShopThree: React.FC<ChibiWalkIntoShopThreeProps> = ({
  onArrived,
  renderScale = 1,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const arrivedRef = useRef(onArrived);
  arrivedRef.current = onArrived;

  useEffect(() => {
    WALK_FRAMES.forEach((url) => {
      const img = new Image();
      img.src = url;
    });
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const w = container.clientWidth || 180;
    const h = container.clientHeight || 220;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 10);
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      premultipliedAlpha: false,
    });
    renderer.setPixelRatio(Math.min((window.devicePixelRatio || 1) * renderScale, 4));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();
    const textures = WALK_FRAMES.map((url) => {
      const tex = loader.load(url);
      // Keep raw sRGB artwork bright & faithful inside custom ShaderMaterial
      tex.colorSpace = THREE.NoColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      return tex;
    });

    const uniforms = {
      uTexA: { value: textures[0] },
      uTexB: { value: textures[1] },
      uMix: { value: 0 },
      uOpacity: { value: 1 },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uTexA;
        uniform sampler2D uTexB;
        uniform float uMix;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          vec4 a = texture2D(uTexA, vUv);
          vec4 b = texture2D(uTexB, vUv);
          float alpha = mix(a.a, b.a, uMix);
          if (alpha < 0.01) discard;
          vec3 rgb = (a.rgb * a.a * (1.0 - uMix) + b.rgb * b.a * uMix) / alpha;
          gl_FragColor = vec4(rgb, alpha * uOpacity);
        }
      `,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 1.18), material);
    scene.add(quad);

    const durationSec = 1.05;
    const stepRate = 11.0;
    const clock = new THREE.Clock();
    let raf = 0;
    let done = false;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const p = Math.min(1, elapsed / durationSec);
      const easeIn = p * p * (2.2 - 1.2 * p);

      const f = elapsed * stepRate;
      const idxA = Math.floor(f) % WALK_FRAMES.length;
      const idxB = (idxA + 1) % WALK_FRAMES.length;
      const frac = f - Math.floor(f);
      const smooth = frac * frac * (3 - 2 * frac);
      uniforms.uTexA.value = textures[idxA];
      uniforms.uTexB.value = textures[idxB];
      uniforms.uMix.value = smooth;

      // Step gently from the foreground curb onto the doorway threshold (never climb up the wall/roof!)
      const scale = 0.96 - easeIn * 0.24;
      quad.scale.set(scale, scale, 1);
      quad.position.y = -0.36 + easeIn * 0.22 + Math.sin(elapsed * Math.PI * 3.8) * 0.015;
      uniforms.uOpacity.value = p < 0.7 ? 1.0 : Math.max(0, 1.0 - (p - 0.7) / 0.3);

      renderer.render(scene, camera);

      if (p >= 1 && !done) {
        done = true;
        arrivedRef.current();
      }
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      quad.geometry.dispose();
      material.dispose();
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [renderScale]);

  return (
    <div
      ref={mountRef}
      aria-label="Chibi Tiểu Ngọc đang bước vào gian hàng"
      className="pointer-events-none select-none absolute bottom-[-54px] left-1/2 -translate-x-1/2 z-30 w-[180px] h-[220px]"
      style={{ filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.28))' }}
    />
  );
};
