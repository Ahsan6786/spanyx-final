'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function MitraAiThreeHero() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      const width = container.clientWidth || 460;
      const height = container.clientHeight || 340;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.35, 6.2);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      // Core Affective-Inference Sphere + Wireframe Shell
      const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0x1d5cff,
        wireframe: true,
        transparent: true,
        opacity: 0.78,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      group.add(coreMesh);

      const innerGeo = new THREE.SphereGeometry(0.42, 24, 24);
      const innerMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.92,
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      group.add(innerMesh);

      // Subtle Orbital Rings
      const ringGeo = new THREE.TorusGeometry(1.75, 0.012, 12, 80);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.38,
      });
      const ring1 = new THREE.Mesh(ringGeo, ringMat);
      ring1.rotation.x = Math.PI * 0.36;
      ring1.rotation.y = Math.PI * 0.14;
      group.add(ring1);

      const ring2 = new THREE.Mesh(ringGeo, ringMat);
      ring2.rotation.x = -Math.PI * 0.32;
      ring2.rotation.y = -Math.PI * 0.22;
      group.add(ring2);

      // 4 Input Modality Nodes (Face, Voice, Text, Gesture) + Memory/Forecast Nodes
      const nodePositions: Array<[number, number, number, number]> = [
        [-2.05, 0.95, 0.4, 0xffffff],
        [-2.05, -0.95, 0.4, 0x93c5fd],
        [2.05, 0.95, -0.3, 0xffffff],
        [2.05, -0.95, -0.3, 0x93c5fd],
        [0, 1.85, 0.2, 0x1d5cff],
        [0, -1.85, -0.2, 0x1d5cff],
      ];

      const nodeGeo = new THREE.SphereGeometry(0.14, 16, 16);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.45,
      });

      nodePositions.forEach(([x, y, z, color]) => {
        const mat = new THREE.MeshBasicMaterial({ color });
        const node = new THREE.Mesh(nodeGeo, mat);
        node.position.set(x, y, z);
        group.add(node);

        const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(x, y, z)];
        const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
        const line = new THREE.Line(lineGeo, lineMat);
        group.add(line);
      });

      let targetRotX = 0.12;
      let targetRotY = 0;

      const handlePointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetRotY = nx * 0.65;
        targetRotX = 0.12 + ny * 0.35;
      };

      container.addEventListener('pointermove', handlePointerMove, { passive: true });

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 460;
        const h = container.clientHeight || 340;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener('resize', handleResize);

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        coreMesh.rotation.y += 0.0045;
        coreMesh.rotation.x += 0.002;
        ring1.rotation.z += 0.0025;
        ring2.rotation.z -= 0.002;
        group.rotation.y += (targetRotY - group.rotation.y) * 0.05 + 0.0018;
        group.rotation.x += (targetRotX - group.rotation.x) * 0.05;
        renderer?.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(rafId);
        container.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', handleResize);
        coreGeo.dispose();
        coreMat.dispose();
        innerGeo.dispose();
        innerMat.dispose();
        ringGeo.dispose();
        ringMat.dispose();
        nodeGeo.dispose();
        lineMat.dispose();
        renderer?.dispose();
      };
    } catch {
      return undefined;
    }
  }, []);

  return (
    <div className="spx-mitra-three-card">
      <div className="spx-mitra-three-header">
        <span className="spx-mitra-three-badge">3D MULTIMODAL ENGINE</span>
        <span className="spx-mitra-three-sub">Face · Voice · Text · Gesture → Unified State</span>
      </div>
      <div ref={mountRef} className="spx-mitra-three-canvas" aria-label="Interactive 3D Multimodal AI Architecture" />
      <div className="spx-mitra-three-footer">
        <span>Affective Inference Core</span>
        <span>Persistent Memory</span>
        <span>Predictive Trajectory</span>
      </div>
    </div>
  );
}
