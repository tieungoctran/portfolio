import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const FRAME_URLS = [
  '/art/loading/chibi-swing-1.webp',
  '/art/loading/chibi-swing-2.webp',
  '/art/loading/chibi-swing-3.webp',
  '/art/loading/chibi-swing-4.webp',
  '/art/loading/chibi-swing-5.webp',
];

// Smooth ping-pong cycle across the 5 elbow-aligned frames
const PING_PONG = [0, 1, 2, 3, 4, 3, 2, 1];

interface ChibiSwingThreeProps {
  /** Whether animation is actively playing */
  active: boolean;
  className?: string;
}

/**
 * Renders the 5 elbow-locked Chibi Tiểu Ngọc frames via a Three.js WebGL
 * cross-fade ShaderMaterial for silky-smooth 60fps leg-swinging motion with
 * zero vertical elbow jitter.
 */
export const ChibiSwingThree: React.FC<ChibiSwingThreeProps> = ({ active, className }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const w = container.clientWidth || 160;
    const h = container.clientHeight || 254;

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
    const textures = FRAME_URLS.map((url) => {
      const tex = loader.load(url);
      // Keep raw sRGB bytes untouched inside our custom ShaderMaterial so colors match the original artwork 1:1!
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
          // Smooth premultiplied-safe blend so watercolor edges stay crisp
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
      const nw = container.clientWidth || 160;
      const nh = container.clientHeight || 254;
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    // Seconds per frame transition (silky smooth swing!)
    const stepDuration = 0.145;
    let raf = 0;

    const render = () => {
      raf = requestAnimationFrame(render);
      if (active) {
        const t = clock.getElapsedTime() / stepDuration;
        const idxA = Math.floor(t) % PING_PONG.length;
        const idxB = (idxA + 1) % PING_PONG.length;
        const frac = t - Math.floor(t);
        // Cubic smoothstep for natural pendulum deceleration at swing peaks
        const smooth = frac * frac * (3 - 2 * frac);
        uniforms.uTexA.value = textures[PING_PONG[idxA]];
        uniforms.uTexB.value = textures[PING_PONG[idxB]];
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
      textures.forEach((tx) => tx.dispose());
      renderer.dispose();
    };
  }, [active]);

  return <div ref={mountRef} className={className} />;
};
