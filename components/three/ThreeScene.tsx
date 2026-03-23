"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeScene() {
  const mountRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = mountRef.current;
    if (!canvas) return;

    // ── RENDERER ──
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    // ── SCENE + CAMERA ──
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.2, 7);

    // ── ENVIRONMENT (for glass reflections) ──
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envTexture = pmrem.fromScene(
      new THREE.RoomEnvironment(),
      0.04
    ).texture;
    scene.environment = envTexture;

    // ── LIGHTING ──
    const ambient = new THREE.AmbientLight(0xf5f0eb, 0.5);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.4);
    dirLight.position.set(3, 8, 5);
    scene.add(dirLight);

    // Rose gold warm light
    const roseLight = new THREE.PointLight(0xc9956c, 4, 10);
    roseLight.position.set(-2, 2, 3);
    scene.add(roseLight);

    // Cool rim light
    const rimLight = new THREE.PointLight(0xf5f0eb, 2, 8);
    rimLight.position.set(3, 1, -2);
    scene.add(rimLight);

    // ── BOTTLE GROUP ──
    const bottleGroup = new THREE.Group();
    scene.add(bottleGroup);

    // Bottle body using LatheGeometry
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.35, 0),
      new THREE.Vector2(0.38, 0.06),
      new THREE.Vector2(0.32, 0.4),
      new THREE.Vector2(0.28, 1.2),
      new THREE.Vector2(0.25, 1.8),
      new THREE.Vector2(0.20, 2.1),
      new THREE.Vector2(0.14, 2.3),
      new THREE.Vector2(0.11, 2.5),
      new THREE.Vector2(0.11, 2.62),
    ];

    const bottleGeo = new THREE.LatheGeometry(points, 64);
    const bottleMat = new THREE.MeshPhysicalMaterial({
      color: 0xf5f0eb,
      transmission: 0.88,
      thickness: 0.9,
      roughness: 0.06,
      metalness: 0.0,
      ior: 1.52,
      transparent: true,
      opacity: 0.9,
      envMapIntensity: 1.4,
      side: THREE.DoubleSide,
    });
    const bottle = new THREE.Mesh(bottleGeo, bottleMat);
    bottleGroup.add(bottle);

    // Cap
    const capGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.28, 32);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0xc9956c,
      metalness: 1.0,
      roughness: 0.12,
      envMapIntensity: 2.0,
    });
    const cap = new THREE.Mesh(capGeo, capMat);
    cap.position.y = 2.75;
    bottleGroup.add(cap);

    // Cap detail ring
    const ringGeo = new THREE.CylinderGeometry(0.145, 0.145, 0.03, 32);
    const ringMesh = new THREE.Mesh(ringGeo, capMat);
    ringMesh.position.y = 2.61;
    bottleGroup.add(ringMesh);

    // Base detail ring
    const baseRingGeo = new THREE.CylinderGeometry(0.37, 0.37, 0.02, 32);
    const baseRing = new THREE.Mesh(baseRingGeo, capMat);
    baseRing.position.y = 0.02;
    bottleGroup.add(baseRing);

    // Subtle label plane
    const labelGeo = new THREE.PlaneGeometry(0.42, 0.65);
    const labelMat = new THREE.MeshStandardMaterial({
      color: 0xc9956c,
      transparent: true,
      opacity: 0.12,
      roughness: 0.8,
    });
    const label = new THREE.Mesh(labelGeo, labelMat);
    label.position.set(0, 1.25, 0.3);
    bottleGroup.add(label);

    // Position bottle — right side of screen
    bottleGroup.position.set(2.2, -0.8, 0);
    bottleGroup.rotation.y = -0.3;

    // ── PARTICLES ──
    const count = 600;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const initialPositions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.8 + Math.random() * 2.8;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta) * 1.8 + 1.0;
      const z = (r * Math.cos(phi)) * 0.6;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      initialPositions[i * 3] = x;
      initialPositions[i * 3 + 1] = y;
      initialPositions[i * 3 + 2] = z;

      scales[i] = 0.3 + Math.random() * 0.7;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));

    const particleMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `
        attribute float aScale;
        varying float vScale;
        varying float vDist;
        void main() {
          vScale = aScale;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vDist = -mvPos.z;
          gl_PointSize = aScale * 3.5 * (350.0 / -mvPos.z);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying float vScale;
        varying float vDist;
        void main() {
          float d = distance(gl_PointCoord, vec2(0.5));
          if(d > 0.5) discard;
          float alpha = (1.0 - d * 2.0) * vScale * 0.55;
          // Fade distant particles
          alpha *= smoothstep(6.0, 2.0, vDist);
          gl_FragColor = vec4(0.788, 0.584, 0.424, alpha);
        }
      `,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ── MOUSE TRACKING ──
    const mouse = { x: 0, y: 0 };
    const targetRot = { x: 0, y: 0 };
    const currentRot = { x: 0, y: 0 };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove);

    // ── SCROLL TRACKING ──
    let scrollProgress = 0;
    const onScroll = () => {
      const maxScroll = window.innerHeight * 3;
      scrollProgress = Math.min(window.scrollY / maxScroll, 1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // ── FLOAT ANIMATION ──
    let floatT = 0;

    // ── RESIZE ──
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    // ── ANIMATION LOOP ──
    let rafId: number;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      floatT += 0.008;

      // Mouse parallax on bottle
      targetRot.y = mouse.x * 0.35;
      targetRot.x = mouse.y * 0.15;
      currentRot.x += (targetRot.x - currentRot.x) * 0.05;
      currentRot.y += (targetRot.y - currentRot.y) * 0.05;

      bottleGroup.rotation.x = currentRot.x;
      bottleGroup.rotation.y = -0.3 + currentRot.y;

      // Float
      bottleGroup.position.y = -0.8 + Math.sin(floatT) * 0.12;

      // Scroll: bottle drifts right and fades
      bottleGroup.position.x = 2.2 + scrollProgress * 2.5;
      const s = 1 - scrollProgress * 0.6;
      bottleGroup.scale.setScalar(s);

      // Particles: convergence on scroll
      const posArr = particleGeo.attributes.position.array as Float32Array;
      const phase1 = Math.min(scrollProgress / 0.33, 1);
      const phase2 = Math.min((scrollProgress - 0.33) / 0.33, 1);
      const phase3 = Math.min((scrollProgress - 0.66) / 0.34, 1);

      for (let i = 0; i < count; i++) {
        const ix = i * 3, iy = i * 3 + 1, iz = i * 3 + 2;
        const ox = initialPositions[ix];
        const oy = initialPositions[iy];
        const oz = initialPositions[iz];

        // Phase 1: converge to centre
        const cx = ox + (0 - ox) * phase1 * 0.8;
        const cy = oy + (1.0 - oy) * phase1 * 0.8;
        const cz = oz + (0 - oz) * phase1 * 0.8;

        // Phase 3: scatter outward
        const sx = cx + (ox * 4) * phase3;
        const sy = cy + ((oy - 1.0) * 4) * phase3;
        const sz = cz + (oz * 4) * phase3;

        // Gentle drift
        const drift = Math.sin(floatT * 0.5 + i * 0.1) * 0.02;

        posArr[ix] = sx;
        posArr[iy] = sy + drift * (1 - phase1);
        posArr[iz] = sz;
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Particle collective rotation in phase 2
      if (phase2 > 0 && phase3 === 0) {
        particles.rotation.y += 0.003 * phase2;
      }

      // Rose gold light flicker (subtle)
      roseLight.intensity = 4 + Math.sin(floatT * 1.5) * 0.3;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      pmrem.dispose();
    };
  }, []);

  return (
    <canvas
      ref={mountRef}
      id="three-canvas"
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
    />
  );
}
