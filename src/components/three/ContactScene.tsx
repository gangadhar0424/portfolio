"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Wireframe() {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = clock.getElapsedTime() * 0.12;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.18;
  });
  return (
    <mesh ref={meshRef} scale={2.4}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial
        color="#a78bfa"
        wireframe
        transparent
        opacity={0.35}
      />
    </mesh>
  );
}

export function ContactScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 6], fov: 45 }}
      className="absolute! inset-0"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <Wireframe />
        <Sparkles
          count={60}
          scale={[8, 8, 8]}
          size={2.5}
          speed={0.3}
          opacity={0.7}
          color="#22d3ee"
        />
      </Suspense>
    </Canvas>
  );
}
