import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import "./QuantumCore.css";

const createGlowTexture = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.25, "rgba(255, 255, 255, 0.75)");
  grad.addColorStop(0.6, "rgba(174, 34, 255, 0.25)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
};

const QuantumCore = () => {
  const mountRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    let scene;
    let camera;
    let rafId = 0;
    let resizeObserver;
    const disposables = [];

    try {
      const width = container.clientWidth || 460;
      const height = container.clientHeight || 460;

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0, 6.2);

      // Master group for smooth mouse parallax
      const masterGroup = new THREE.Group();
      scene.add(masterGroup);

      // Subtle lighting for translucent inner facets
      const ambientLight = new THREE.AmbientLight(0xb86bff, 0.9);
      scene.add(ambientLight);

      const pointLight1 = new THREE.PointLight(0xff1493, 2.5, 15);
      pointLight1.position.set(3, 2.5, 3);
      scene.add(pointLight1);

      const pointLight2 = new THREE.PointLight(0xffd700, 1.8, 15);
      pointLight2.position.set(-3, -2, 2.5);
      scene.add(pointLight2);

      const glowTex = createGlowTexture();
      if (glowTex) disposables.push(glowTex);

      // 1. Inner glowing core crystal
      const coreGeo = new THREE.IcosahedronGeometry(0.74, 1);
      const coreMat = new THREE.MeshPhysicalMaterial({
        color: 0x3a0066,
        emissive: 0x7a00d9,
        emissiveIntensity: 0.75,
        roughness: 0.2,
        metalness: 0.35,
        transparent: true,
        opacity: 0.85,
        flatShading: true,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      masterGroup.add(coreMesh);
      disposables.push(coreGeo, coreMat);

      // Core wireframe overlay
      const coreWireGeo = new THREE.IcosahedronGeometry(0.76, 1);
      const coreWireMat = new THREE.MeshBasicMaterial({
        color: 0xd88bff,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      });
      const coreWireMesh = new THREE.Mesh(coreWireGeo, coreWireMat);
      masterGroup.add(coreWireMesh);
      disposables.push(coreWireGeo, coreWireMat);

      // 2. Outer geodesic Bloch lattice
      const outerGeo = new THREE.IcosahedronGeometry(1.18, 2);
      const outerMat = new THREE.MeshBasicMaterial({
        color: 0x8c00ff,
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      });
      const outerMesh = new THREE.Mesh(outerGeo, outerMat);
      masterGroup.add(outerMesh);
      disposables.push(outerGeo, outerMat);

      // 3. Concentric Cryostat / Bloch Orbital Rings
      const ringConfigs = [
        {
          radius: 1.52,
          tube: 0.013,
          color: 0xae22ff,
          opacity: 0.78,
          tiltX: 1.05,
          tiltY: 0.35,
          speedX: 0.004,
          speedY: 0.008,
          speedZ: 0.003,
        },
        {
          radius: 1.82,
          tube: 0.011,
          color: 0xff1493,
          opacity: 0.65,
          tiltX: -0.78,
          tiltY: 0.85,
          speedX: -0.005,
          speedY: 0.004,
          speedZ: 0.006,
        },
        {
          radius: 2.12,
          tube: 0.009,
          color: 0xffd700,
          opacity: 0.55,
          tiltX: 0.42,
          tiltY: -1.15,
          speedX: 0.003,
          speedY: -0.006,
          speedZ: 0.004,
        },
      ];

      const ringGroups = ringConfigs.map((cfg, idx) => {
        const group = new THREE.Group();
        group.rotation.set(cfg.tiltX, cfg.tiltY, idx * 0.6);

        const torusGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 120);
        const torusMat = new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: cfg.opacity,
        });
        const torus = new THREE.Mesh(torusGeo, torusMat);
        group.add(torus);
        disposables.push(torusGeo, torusMat);

        // Secondary dashed/fine ring accent
        const accentGeo = new THREE.TorusGeometry(
          cfg.radius * 0.96,
          cfg.tube * 0.45,
          8,
          90,
        );
        const accentMat = new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.18,
        });
        const accent = new THREE.Mesh(accentGeo, accentMat);
        group.add(accent);
        disposables.push(accentGeo, accentMat);

        // Qubit nodes riding on each orbital ring (2 per ring)
        const nodes = [];
        for (let n = 0; n < 2; n++) {
          const angle = n * Math.PI;
          const nodeGeo = new THREE.SphereGeometry(0.058, 16, 16);
          const nodeMat = new THREE.MeshBasicMaterial({ color: cfg.color });
          const node = new THREE.Mesh(nodeGeo, nodeMat);
          node.position.set(
            Math.cos(angle) * cfg.radius,
            Math.sin(angle) * cfg.radius,
            0,
          );
          group.add(node);
          disposables.push(nodeGeo, nodeMat);

          if (glowTex) {
            const spriteMat = new THREE.SpriteMaterial({
              map: glowTex,
              color: cfg.color,
              transparent: true,
              opacity: 0.85,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
            });
            const sprite = new THREE.Sprite(spriteMat);
            sprite.scale.set(0.38, 0.38, 1);
            node.add(sprite);
            disposables.push(spriteMat);
          }

          nodes.push(node);
        }

        masterGroup.add(group);
        return { group, cfg, nodes };
      });

      // 4. Dynamic Entanglement Beams between opposing ring qubits
      const entanglementPairs = 3;
      const linePositions = new Float32Array(entanglementPairs * 2 * 3);
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute(
        "position",
        new THREE.BufferAttribute(linePositions, 3),
      );
      const lineMat = new THREE.LineBasicMaterial({
        color: 0xd88bff,
        transparent: true,
        opacity: 0.32,
        blending: THREE.AdditiveBlending,
      });
      const entanglementLines = new THREE.LineSegments(lineGeo, lineMat);
      scene.add(entanglementLines);
      disposables.push(lineGeo, lineMat);

      // 5. Quantum Particle Cloud
      const particleCount = 140;
      const pPositions = new Float32Array(particleCount * 3);
      const pColors = new Float32Array(particleCount * 3);
      const palette = [
        new THREE.Color(0xae22ff),
        new THREE.Color(0xff1493),
        new THREE.Color(0xffd700),
        new THREE.Color(0xc988ff),
      ];

      for (let i = 0; i < particleCount; i++) {
        const r = 1.45 + Math.random() * 1.35;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        pPositions[i * 3 + 2] = r * Math.cos(phi);

        const c = palette[i % palette.length];
        pColors[i * 3] = c.r;
        pColors[i * 3 + 1] = c.g;
        pColors[i * 3 + 2] = c.b;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute(
        "position",
        new THREE.BufferAttribute(pPositions, 3),
      );
      particleGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));

      const particleMat = new THREE.PointsMaterial({
        size: 0.11,
        map: glowTex || undefined,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      masterGroup.add(particles);
      disposables.push(particleGeo, particleMat);

      // Pointer tracking for subtle interactive parallax
      const targetPointer = { x: 0, y: 0 };
      const currentPointer = { x: 0, y: 0 };
      let isHovered = false;
      let speedBoost = 1;

      const handlePointerMove = (e) => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        targetPointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        targetPointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };

      const handlePointerEnter = () => {
        isHovered = true;
      };

      const handlePointerLeave = () => {
        isHovered = false;
        targetPointer.x = 0;
        targetPointer.y = 0;
      };

      container.addEventListener("pointermove", handlePointerMove);
      container.addEventListener("pointerenter", handlePointerEnter);
      container.addEventListener("pointerleave", handlePointerLeave);

      const handleContextLost = (e) => {
        e.preventDefault();
        setWebglFailed(true);
      };
      renderer.domElement.addEventListener(
        "webglcontextlost",
        handleContextLost,
      );

      // Responsive ResizeObserver
      const handleResize = () => {
        if (!container || !renderer || !camera) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (!w || !h) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(handleResize);
        resizeObserver.observe(container);
      }

      const worldVecA = new THREE.Vector3();
      const worldVecB = new THREE.Vector3();
      let elapsed = 0;
      let lastTime = performance.now();

      const animate = (now) => {
        rafId = requestAnimationFrame(animate);
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        elapsed += dt;

        // Smooth hover speed & pointer lerp
        speedBoost += ((isHovered ? 1.55 : 1) - speedBoost) * 0.06;
        currentPointer.x += (targetPointer.x - currentPointer.x) * 0.06;
        currentPointer.y += (targetPointer.y - currentPointer.y) * 0.06;

        masterGroup.rotation.y = currentPointer.x * 0.42;
        masterGroup.rotation.x = currentPointer.y * 0.32;
        masterGroup.position.y = Math.sin(elapsed * 1.4) * 0.08;

        // Rotate core layers
        coreMesh.rotation.y += dt * 0.45 * speedBoost;
        coreMesh.rotation.x += dt * 0.22 * speedBoost;
        coreWireMesh.rotation.y = coreMesh.rotation.y;
        coreWireMesh.rotation.x = coreMesh.rotation.x;

        const pulse = 1 + Math.sin(elapsed * 2.4) * 0.035;
        coreMesh.scale.setScalar(pulse);
        coreWireMesh.scale.setScalar(pulse * 1.015);

        outerMesh.rotation.y -= dt * 0.18 * speedBoost;
        outerMesh.rotation.z += dt * 0.12 * speedBoost;

        particles.rotation.y += dt * 0.14 * speedBoost;
        particles.rotation.x -= dt * 0.06 * speedBoost;

        // Rotate rings
        ringGroups.forEach(({ group, cfg }) => {
          group.rotation.x += cfg.speedX * 60 * dt * speedBoost;
          group.rotation.y += cfg.speedY * 60 * dt * speedBoost;
          group.rotation.z += cfg.speedZ * 60 * dt * speedBoost;
        });

        // Update entanglement lines between pairs of ring nodes
        const posAttr = lineGeo.getAttribute("position");
        for (let i = 0; i < entanglementPairs; i++) {
          const nextIdx = (i + 1) % ringGroups.length;
          ringGroups[i].nodes[0].getWorldPosition(worldVecA);
          ringGroups[nextIdx].nodes[1].getWorldPosition(worldVecB);
          posAttr.setXYZ(i * 2, worldVecA.x, worldVecA.y, worldVecA.z);
          posAttr.setXYZ(i * 2 + 1, worldVecB.x, worldVecB.y, worldVecB.z);
        }
        posAttr.needsUpdate = true;

        renderer.render(scene, camera);
      };

      rafId = requestAnimationFrame(animate);

      return () => {
        cancelAnimationFrame(rafId);
        resizeObserver?.disconnect();
        renderer?.domElement?.removeEventListener(
          "webglcontextlost",
          handleContextLost,
        );
        container.removeEventListener("pointermove", handlePointerMove);
        container.removeEventListener("pointerenter", handlePointerEnter);
        container.removeEventListener("pointerleave", handlePointerLeave);
        disposables.forEach((item) => item?.dispose?.());
        renderer?.dispose();
        if (renderer?.domElement?.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch (err) {
      console.warn("QuantumCore WebGL fallback activated:", err);
      setWebglFailed(true);
    }
  }, []);

  return (
    <div
      className="quantum-core-stage"
      aria-label="Interactive 3D Quantum Core"
    >
      <div className="quantum-aura" aria-hidden="true" />
      <div className="quantum-grid-ring" aria-hidden="true" />

      {webglFailed ? (
        <div className="quantum-fallback" aria-hidden="true">
          <div className="q-ring q-ring-1" />
          <div className="q-ring q-ring-2" />
          <div className="q-ring q-ring-3" />
          <div className="q-nucleus" />
        </div>
      ) : (
        <div ref={mountRef} className="quantum-canvas-mount" />
      )}
      {/* 
      <div className="quantum-hud quantum-hud-top" aria-hidden="true">
        <span className="hud-dot" />
        <span className="hud-mono">|ψ⟩ = α|0⟩ + β|1⟩</span>
      </div> */}

      {/* <div className="quantum-hud quantum-hud-bottom" aria-hidden="true">
        <span className="hud-label">QUANTUM CORE</span>
        <span className="hud-sep">•</span>
        <span className="hud-value">COHERENCE 99.8%</span>
      </div> */}
    </div>
  );
};

export default QuantumCore;
