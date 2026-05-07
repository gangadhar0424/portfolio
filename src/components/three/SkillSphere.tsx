"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Billboard, Text, OrbitControls } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function distributeOnSphere(count: number, radius: number) {
  const points: [number, number, number][] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    points.push([x * radius, y * radius, z * radius]);
  }
  return points;
}

function SkillCloud({ skills }: { skills: string[] }) {
  const groupRef = useRef<THREE.Group>(null!);
  const positions = useMemo(
    () => distributeOnSphere(skills.length, 2.2),
    [skills.length],
  );

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y =
      clock.getElapsedTime() * 0.18 + pointer.x * 0.4;
    groupRef.current.rotation.x = pointer.y * 0.3;
  });

  return (
    <group ref={groupRef}>
      {skills.map((skill, i) => (
        <Billboard key={skill} position={positions[i]}>
          <Text
            fontSize={0.28}
            anchorX="center"
            anchorY="middle"
            color="#ffffff"
            outlineWidth={0.005}
            outlineColor="#a78bfa"
          >
            {skill}
          </Text>
        </Billboard>
      ))}
    </group>
  );
}

export function SkillSphere({ skills }: { skills: string[] }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 5], fov: 45 }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#a78bfa" />
        <pointLight position={[-5, -5, -5]} intensity={0.6} color="#22d3ee" />
        <SkillCloud skills={skills} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          rotateSpeed={0.5}
        />
      </Suspense>
    </Canvas>
  );
}
