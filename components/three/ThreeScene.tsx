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

    // ── ENVIRONMENT (gradient-based, no subpath imports) ──
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    // Create a simple gradient environment using DataTexture
    const envSize = 64;
    const envData = new Uint8Array(envSize * envSize * 4);
    for (let i = 0; i < envSize; i++) {
      for (let j = 0; j < envSize; j++) {
        const idx = (i * envSize + j) * 4;
        const t = i / envSize;
        // Warm off-white to rose gold gradient
        envData[idx] = Math.floor(245 * (1 - t) + 201 * t);
        envData[idx + 1] = Math.floor(240 * (1 - t) + 149 * t);
        envData[idx + 2] = Math.floor(235 * (1 - t) + 108 * t);
        envData[idx + 3] = 255;
      }
    }
    const envTex = new THREE.DataTexture(envData, envSize, envSize);
    envTex.needsUpdate = true;
    const envMap = pmrem.fromEquirectangular(envTex).texture;
    scene.environment = envMap;

    // ── LIGHTING ──
    const ambient = new THREE.AmbientLight(0xf5f0eb, 0.5);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.4);
    dirLight.position.set(3, 8, 5);
    scene.add(dirLight);

    const roseLight = new THREE.PointLight(0xc9956c, 4, 10);
    roseLight.position.set(-2, 2, 3);
    scene.add(roseLight);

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

    // Base ring
    const baseRingGeo = new THREE.CylinderGeometry(0.37, 0.37, 0.02, 32);
    const baseRing = new THREE.Mesh(baseRingGeo, capMat);
    baseRing.position.y = 0.02;
    bottleGroup.add(baseRing);

    // Label plane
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
      const z = r * Math.cos(phi) * 0.6;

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
          alpha *= smoothstep(6.0, 2.0, vDist);
          gl_FragColor = vec4(0.788, 0.584, 0.424, alpha);
        }
      `,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ── MOUSE + SCROLL ──
    const mouse = { x: 0, y: 0 };
    const targetRot = { x: 0, y: 0 };
    const currentRot = { x: 0, y: 0 };
    let scrollProgress = 0;
    let floatT = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollProgress = Math.min(window.scrollY / (window.innerHeight * 3), 1);
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    // ── ANIMATION LOOP ──
    let rafId: number;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      floatT += 0.008;

      targetRot.y = mouse.x * 0.35;
      targetRot.x = mouse.y * 0.15;
      currentRot.x += (targetRot.x - currentRot.x) * 0.05;
      currentRot.y += (targetRot.y - currentRot.y) * 0.05;

      bottleGroup.rotation.x = currentRot.x;
      bottleGroup.rotation.y = -0.3 + currentRot.y;
      bottleGroup.position.y = -0.8 + Math.sin(floatT) * 0.12;
      bottleGroup.position.x = 2.2 + scrollProgress * 2.5;
      const s = 1 - scrollProgress * 0.6;
      bottleGroup.scale.setScalar(s);

      // Particle scroll phases
      const posArr = particleGeo.attributes.position.array as Float32Array;
      const phase1 = Math.min(scrollProgress / 0.33, 1);
      const phase3 = Math.min(Math.max((scrollProgress - 0.66) / 0.34, 0), 1);

      for (let i = 0; i < count; i++) {
        const ix = i * 3, iy = i * 3 + 1, iz = i * 3 + 2;
        const ox = initialPositions[ix];
        const oy = initialPositions[iy];
        const oz = initialPositions[iz];
        const cx = ox + (0 - ox) * phase1 * 0.8;
        const cy = oy + (1.0 - oy) * phase1 * 0.8;
        const cz = oz + (0 - oz) * phase1 * 0.8;
        const drift = Math.sin(floatT * 0.5 + i * 0.1) * 0.02;
        posArr[ix] = cx + ox * 4 * phase3;
        posArr[iy] = cy + drift * (1 - phase1) + (oy - 1.0) * 4 * phase3;
        posArr[iz] = cz + oz * 4 * phase3;
      }
      particleGeo.attributes.position.needsUpdate = true;

      const phase2 = Math.min(Math.max((scrollProgress - 0.33) / 0.33, 0), 1);
      if (phase2 > 0 && phase3 === 0) {
        particles.rotation.y += 0.003 * phase2;
      }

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
      envTex.dispose();
      envMap.dispose();
    };
  }, []);

  return (
    <canvas
      ref={mountRef}
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", width: "100%", height: "100%" }}
    />
  );
}
