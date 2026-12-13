"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls, Sphere, MeshDistortMaterial, Float, Stars, Torus
} from "@react-three/drei";
import type { Mesh } from "three";
import * as THREE from "three";

function AICore() {
  const meshRef = useRef<Mesh>(null);
  const innerRef = useRef<Mesh>(null);
  const ring1Ref = useRef<Mesh>(null);
  const ring2Ref = useRef<Mesh>(null);
  const ring3Ref = useRef<Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.18;
      meshRef.current.rotation.y = t * 0.28;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.3;
      innerRef.current.rotation.z = t * 0.2;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.5;
      ring1Ref.current.rotation.x = Math.PI / 4 + Math.sin(t * 0.3) * 0.15;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.35;
      ring2Ref.current.rotation.y = Math.PI / 3 + Math.cos(t * 0.25) * 0.2;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = t * 0.25;
      ring3Ref.current.rotation.y = Math.PI / 6;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.5}>
      {/* Outer wireframe distort sphere */}
      <Sphere ref={meshRef} args={[1, 64, 64]} scale={1.6}>
        <MeshDistortMaterial
          color="#00d2ff"
          attach="material"
          distort={0.45}
          speed={2.5}
          roughness={0.15}
          metalness={0.9}
          wireframe
        />
      </Sphere>

      {/* Inner glowing solid sphere */}
      <Sphere ref={innerRef} args={[0.7, 32, 32]}>
        <meshStandardMaterial
          color="#8a2be2"
          emissive="#8a2be2"
          emissiveIntensity={2.5}
          roughness={0.05}
          metalness={0.95}
        />
      </Sphere>

      {/* Core bright nucleus */}
      <Sphere args={[0.28, 16, 16]}>
        <meshStandardMaterial
          color="#ffffff"
          emissive="#00d2ff"
          emissiveIntensity={4}
          roughness={0}
          metalness={1}
        />
      </Sphere>

      {/* Orbit ring 1 — cyan */}
      <Torus ref={ring1Ref} args={[1.9, 0.025, 16, 120]} rotation={[Math.PI / 4, 0, 0]}>
        <meshStandardMaterial
          color="#00d2ff"
          emissive="#00d2ff"
          emissiveIntensity={2}
          transparent
          opacity={0.75}
        />
      </Torus>

      {/* Orbit ring 2 — purple */}
      <Torus ref={ring2Ref} args={[2.2, 0.018, 16, 120]} rotation={[Math.PI / 3, Math.PI / 5, 0]}>
        <meshStandardMaterial
          color="#8a2be2"
          emissive="#8a2be2"
          emissiveIntensity={1.8}
          transparent
          opacity={0.6}
        />
      </Torus>

      {/* Orbit ring 3 — thin outer */}
      <Torus ref={ring3Ref} args={[2.6, 0.012, 16, 120]} rotation={[Math.PI / 6, Math.PI / 4, 0]}>
        <meshStandardMaterial
          color="#00d2ff"
          emissive="#00d2ff"
          emissiveIntensity={1.2}
          transparent
          opacity={0.35}
        />
      </Torus>
    </Float>
  );
}

// Orbiting particle dots
function OrbitParticles() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
    }
  });

  const particles = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    const radius = 2.4 + (i % 3) * 0.3;
    return {
      x: Math.cos(angle) * radius,
      z: Math.sin(angle) * radius,
      y: Math.sin(angle * 2) * 0.5,
      color: i % 2 === 0 ? "#00d2ff" : "#8a2be2",
      size: 0.04 + (i % 3) * 0.02,
    };
  });

  return (
    <group ref={groupRef}>
      {particles.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]}>
          <sphereGeometry args={[p.size, 8, 8]} />
          <meshStandardMaterial
            color={p.color}
            emissive={p.color}
            emissiveIntensity={3}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function Scene() {
  return (
    <div className="w-full h-[400px] md:h-[600px] relative">
      <Canvas camera={{ position: [0, 0, 6], fov: 42 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} color="#ffffff" />
        <pointLight position={[-8, -8, -8]} intensity={1.5} color="#00d2ff" />
        <pointLight position={[8, 8, 8]} intensity={0.8} color="#8a2be2" />
        <pointLight position={[0, 0, 4]} intensity={0.6} color="#ffffff" />

        <Stars radius={120} depth={60} count={6000} factor={5} saturation={0} fade speed={1.2} />

        <AICore />
        <OrbitParticles />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.8}
          maxPolarAngle={Math.PI * 0.65}
          minPolarAngle={Math.PI * 0.35}
        />
      </Canvas>
    </div>
  );
}
