"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function OceanPlane() {
  const meshRef = useRef<THREE.Mesh>(null);
  const geometryRef = useRef<THREE.PlaneGeometry>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current || !geometryRef.current) return;
    const positions = geometryRef.current.attributes.position;
    const time = clock.elapsedTime;

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const z = positions.getZ(i);
      positions.setY(
        i,
        Math.sin(x * 0.5 + time * 0.8) * 0.25 +
          Math.sin(z * 0.4 + time * 0.6) * 0.18 +
          Math.sin((x + z) * 0.3 + time * 0.4) * 0.1
      );
    }
    positions.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2.2, 0, 0]} position={[0, -2, 0]}>
      <planeGeometry ref={geometryRef} args={[40, 40, 50, 50]} />
      <meshStandardMaterial
        color="#0D2B3E"
        wireframe
        transparent
        opacity={0.2}
      />
    </mesh>
  );
}

function FloatingParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const particleData = useMemo(() => {
    const count = 80;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = Math.random() * 15 - 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return positions;
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const positions = pointsRef.current.geometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const y = positions.getY(i);
      positions.setY(i, y + 0.003);
      if (y > 13) positions.setY(i, -2);
    }
    positions.needsUpdate = true;
    pointsRef.current.rotation.y = clock.elapsedTime * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particleData, 3]}
          count={particleData.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#C9973A"
        size={0.04}
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

export default function OceanScene() {
  return (
    <div className="absolute inset-0" style={{ zIndex: 1 }}>
      <Canvas
        camera={{ position: [0, 5, 12], fov: 55 }}
        style={{ position: "absolute", inset: 0 }}
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 1.5]}
      >
        <color attach="background" args={["#0A0804"]} />
        <fog attach="fog" args={["#0A0804", 15, 35]} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 8, 10]} color="#C9973A" intensity={0.8} />
        <pointLight position={[-8, 5, -10]} color="#0D2B3E" intensity={0.4} />
        <OceanPlane />
        <FloatingParticles />
      </Canvas>
    </div>
  );
}
