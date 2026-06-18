'use client';

import { Canvas, useFrame } from '@react-three/fiber';
/* eslint-disable react-hooks/purity */
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

function Vortex() {
  const pointsRef = useRef<THREE.Points>(null);
  
  const { positions, count } = useMemo(() => {
    const count = 3000;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 10;
      
      pos[i * 3] = r * Math.cos(theta + y);
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = r * Math.sin(theta + y);
    }
    return { positions: pos, count };
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      // Morph towards a grid
      const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
      for(let i=0; i<count; i++) {
         // Subtle pull to center
         positions[i*3] -= positions[i*3] * 0.001;
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#1B6FE8" transparent opacity={0.6} />
    </points>
  );
}

export default function DataScienceVortex() {
  return (
    <div className="w-full h-full absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 5, 8], fov: 60 }}>
        <Vortex />
      </Canvas>
    </div>
  );
}
