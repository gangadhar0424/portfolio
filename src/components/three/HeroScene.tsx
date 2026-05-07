"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Sparkles,
  Environment,
  PerspectiveCamera,
} from "@react-three/drei";
import { useRef, Suspense } from "react";
import * as THREE from "three";

function CenterShape() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const groupRef = useRef<THREE.Group>(null!);

  useFrame(({ clock, pointer }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.18;
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.22;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.4,
        0.05,
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.3,
        0.05,
      );
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.9}>
        <mesh ref={meshRef} scale={0.95} position={[0, 0, -1]}>
          <icosahedronGeometry args={[1, 6]} />
          <MeshDistortMaterial
            color="#7c3aed"
            attach="material"
            distort={0.32}
            speed={1.1}
            roughness={0.25}
            metalness={0.6}
            emissive="#4c1d95"
            emissiveIntensity={0.18}
          />
        </mesh>
      </Float>

      <Float speed={1.2} rotationIntensity={1.2} floatIntensity={1.6}>
        <mesh position={[4.2, 1.8, -2]} scale={0.28}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            metalness={0.85}
            roughness={0.25}
            emissive="#0ea5e9"
            emissiveIntensity={0.25}
          />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.4}>
        <mesh position={[-4.4, -2, -1.5]} scale={0.36}>
          <torusGeometry args={[0.7, 0.22, 32, 96]} />
          <meshStandardMaterial
            color="#f472b6"
            metalness={0.6}
            roughness={0.3}
            emissive="#db2777"
            emissiveIntensity={0.25}
          />
        </mesh>
      </Float>

      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.2}>
        <mesh position={[3.6, -2.4, -3]} scale={0.22}>
          <tetrahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#fde047"
            metalness={0.4}
            roughness={0.35}
            emissive="#facc15"
            emissiveIntensity={0.2}
          />
        </mesh>
      </Float>

      <Sparkles
        count={35}
        scale={[12, 7, 6]}
        size={2.4}
        speed={0.35}
        opacity={0.55}
        color="#a78bfa"
      />
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      camera={{ position: [0, 0, 8], fov: 45 }}
      className="absolute! inset-0"
    >
      <Suspense fallback={null}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[5, 5, 5]} intensity={0.6} />
        <pointLight position={[-5, -3, -2]} intensity={0.8} color="#a78bfa" />
        <pointLight position={[5, -3, 2]} intensity={0.7} color="#22d3ee" />
        <Environment preset="city" />
        <CenterShape />
      </Suspense>
    </Canvas>
  );
}
