import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Scene3DProps {
  darkMode: boolean;
  isHome: boolean;
}

/**
 * Fixed scroll- and pointer-reactive Three.js sculptural backdrop.
 * Uses GPU transforms in rAF with zero per-frame React state updates.
 */
export function Scene3D({ darkMode, isHome }: Scene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const darkRef = useRef(darkMode);
  const homeRef = useRef(isHome);

  useEffect(() => {
    darkRef.current = darkMode;
    homeRef.current = isHome;
  }, [darkMode, isHome]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 9.5);

    const group = new THREE.Group();
    scene.add(group);

    // Inner faceted core
    const coreGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.28,
      metalness: 0.8,
      flatShading: true,
      transparent: true,
      opacity: 0.88,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Architectural wireframe shell
    const edgeGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.05, 1));
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xea580c,
      transparent: true,
      opacity: 0.42,
    });
    const wireShell = new THREE.LineSegments(edgeGeo, edgeMat);
    group.add(wireShell);

    // Orbital telemetry rings
    const ringGeo1 = new THREE.TorusGeometry(2.95, 0.012, 8, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xfb923c,
      transparent: true,
      opacity: 0.24,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI / 2.6, 0.35, 0);
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.55, 0.01, 8, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xa1a1aa,
      transparent: true,
      opacity: 0.16,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI / 3.2, -0.5, 0.2);
    group.add(ring2);

    // Spatial depth particles
    const particleCount = 150;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 3.2 + ((i * 73) % 100) * 0.065;
      const theta = i * 2.399963;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.cos(phi) * 0.7;
      positions[i3 + 2] = (radius * Math.sin(phi) * Math.sin(theta)) - 1.5;
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0xfdba74,
      size: 0.032,
      transparent: true,
      opacity: 0.45,
    });
    const points = new THREE.Points(ptsGeo, ptsMat);
    scene.add(points);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    const rimLight = new THREE.PointLight(0xf97316, 26, 24);
    rimLight.position.set(4.5, 4, 5);
    const fillLight = new THREE.DirectionalLight(0xe4e4e7, 0.9);
    fillLight.position.set(-5, -3, 4);
    scene.add(ambient, rimLight, fillLight);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pointerX = 0;
    let pointerY = 0;
    let smoothScroll = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const targetProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      smoothScroll += (targetProgress - smoothScroll) * Math.min(dt * 8, 1);

      const isDark = darkRef.current;
      const home = homeRef.current;

      // Adapt subtlety between home showcase and focused reading view / light mode
      edgeMat.opacity = isDark ? (home ? 0.44 : 0.22) : home ? 0.26 : 0.12;
      coreMat.color.setHex(isDark ? 0x16161a : 0xd6d3d1);
      coreMat.opacity = isDark ? (home ? 0.88 : 0.45) : home ? 0.42 : 0.18;
      ringMat1.opacity = isDark ? (home ? 0.26 : 0.12) : 0.14;
      ringMat2.opacity = isDark ? (home ? 0.16 : 0.08) : 0.1;
      ptsMat.opacity = isDark ? (home ? 0.48 : 0.22) : 0.22;

      const targetX = home ? 2.4 - smoothScroll * 3.1 : 3.2;
      const targetY = home ? 0.55 - smoothScroll * 1.4 : 0.8;
      group.position.x += (targetX + pointerX * 0.25 - group.position.x) * Math.min(dt * 4, 1);
      group.position.y += (targetY - pointerY * 0.2 - group.position.y) * Math.min(dt * 4, 1);

      const targetZ = home ? -0.6 + Math.sin(smoothScroll * Math.PI) * 1.35 : -2.2;
      group.position.z += (targetZ - group.position.z) * Math.min(dt * 4, 1);

      const t = now * 0.00025;
      group.rotation.y = t + smoothScroll * Math.PI * 1.7 + pointerX * 0.35;
      group.rotation.x = 0.25 + smoothScroll * 0.9 + pointerY * 0.22;
      ring1.rotation.z = -t * 1.4 - smoothScroll * 1.2;
      ring2.rotation.z = t * 1.1 + smoothScroll * 0.9;
      points.rotation.y = -t * 0.45 + smoothScroll * 0.6;
      points.rotation.x = smoothScroll * 0.25;

      renderer.render(scene, camera);
    };

    const tick = (now: number) => {
      if (!document.hidden) renderFrame(now);
      if (!reducedMotion) rafId = requestAnimationFrame(tick);
    };

    const onVisibilityChange = () => {
      if (!document.hidden && !reducedMotion && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      } else if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    renderFrame(performance.now());
    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      coreGeo.dispose();
      coreMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
