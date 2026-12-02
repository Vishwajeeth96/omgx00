"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { COUNTRIES } from "@/lib/content";

function latLonToVec3(lat: number, lon: number, r: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

function Globe({ selected }: { selected: number }) {
  const group = useRef<THREE.Group>(null);

  const dots = useMemo(() => {
    const pts: number[] = [];
    const r = 1.995;
    for (let lat = -80; lat <= 80; lat += 6) {
      const circumference = Math.cos((lat * Math.PI) / 180) * 2 * Math.PI;
      const count = Math.max(6, Math.round(circumference * 12));
      for (let i = 0; i < count; i++) {
        const lon = (i / count) * 360 - 180;
        const v = latLonToVec3(lat, lon, r);
        pts.push(v.x, v.y, v.z);
      }
    }
    return new Float32Array(pts);
  }, []);

  const markers = useMemo(
    () =>
      COUNTRIES.map((c) => ({
        pos: latLonToVec3(c.lat, c.lon, 2.03),
        name: c.name,
      })),
    [],
  );

  useFrame((_, dt) => {
    if (!group.current) return;
    group.current.rotation.y += dt * 0.12;
    group.current.rotation.x = -0.32;
  });

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[1.98, 48, 48]} />
        <meshStandardMaterial
          color="#0d1626"
          roughness={0.9}
          metalness={0.1}
          emissive="#0a1220"
        />
      </mesh>

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={dots.length / 3}
            array={dots}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.011}
          color="#4f7fe0"
          transparent
          opacity={0.55}
          sizeAttenuation
        />
      </points>

      <mesh>
        <sphereGeometry args={[2.0, 24, 16]} />
        <meshBasicMaterial
          color="#2563eb"
          wireframe
          transparent
          opacity={0.07}
        />
      </mesh>

      {markers.map((m, i) => (
        <group key={m.name} position={m.pos}>
          <mesh>
            <sphereGeometry args={[i === selected ? 0.045 : 0.026, 12, 12]} />
            <meshBasicMaterial color={i === selected ? "#ffffff" : "#7cffd0"} />
          </mesh>
          {i === selected && (
            <mesh>
              <ringGeometry args={[0.06, 0.075, 32]} />
              <meshBasicMaterial
                color="#7cffd0"
                transparent
                opacity={0.8}
                side={THREE.DoubleSide}
              />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

export default function Globe3D({ selected }: { selected: number }) {
  return (
    <Canvas
      camera={{ position: [0, 0.4, 5.4], fov: 42 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
      frameloop="always"
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 3, 5]} intensity={1.4} color="#cfe0ff" />
      <directionalLight position={[-5, -2, -4]} intensity={0.5} color="#2563eb" />
      <Globe selected={selected} />
    </Canvas>
  );
}
