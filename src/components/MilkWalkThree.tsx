import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const MILK_WALK_URLS = Array.from({ length: 10 }, (_, i) => `/art/frames/milk-street-${i}.webp`);

interface MilkWalkThreeProps {
  active: boolean;
  className?: string;
}

/**
 * Renders the 10-frame Bé Milk walking cycle (`/art/frames/milk-street-0..9.webp`)
 * using a Three.js WebGL cross-fade ShaderMaterial for silky-smooth 60fps motion.
 * Uses NoColorSpace so Milk's warm cream fur stays 1:1 bright & crisp.
 */
export const MilkWalkThree: React.FC<MilkWalkThreeProps> = ({ active, className }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    MILK_WALK_URLS.forEach((url) => {
      const img = new Image();
      img.src = url;
    });
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const w = container.clientWidth || 98;
    const h = container.clientHeight || 70;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 10);
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      premultipliedAlpha: false,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();
    const textures = MILK_WALK_URLS.map((url) => {
      const tex = loader.load(url);
      // Keep original sRGB artwork colors bright & accurate inside raw ShaderMaterial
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
        varying vec2 vUv;
        void main() {
          vec4 a = texture2D(uTexA, vUv);
          vec4 b = texture2D(uTexB, vUv);
          float alpha = mix(a.a, b.a, uMix);
          if (alpha < 0.01) discard;
          vec3 rgb = (a.rgb * a.a * (1.0 - uMix) + b.rgb * b.a * uMix) / alpha;
          gl_FragColor = vec4(rgb, alpha);
        }
      `,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    const onResize = () => {
      if (!container) return;
      renderer.setSize(container.clientWidth || 98, container.clientHeight || 70);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    const fps = 12; // cheerful brisk trot matching bar speed
    let raf = 0;

    const render = () => {
      raf = requestAnimationFrame(render);
      if (active) {
        const f = clock.getElapsedTime() * fps;
        const idxA = Math.floor(f) % MILK_WALK_URLS.length;
        const idxB = (idxA + 1) % MILK_WALK_URLS.length;
        const frac = f - Math.floor(f);
        const smooth = frac * frac * (3 - 2 * frac);
        uniforms.uTexA.value = textures[idxA];
        uniforms.uTexB.value = textures[idxB];
        uniforms.uMix.value = smooth;
      }
      renderer.render(scene, camera);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      quad.geometry.dispose();
      material.dispose();
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, [active]);

  return <div ref={mountRef} className={className} />;
};
