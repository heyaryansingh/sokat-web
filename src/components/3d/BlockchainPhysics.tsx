/* eslint-disable react-hooks/purity */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Canvas } from '@react-three/fiber';
import { Physics, useBox, usePlane, PlaneProps } from '@react-three/cannon';
import { useMemo } from 'react';

function Floor(props: PlaneProps) {
  const [ref] = usePlane(() => ({ rotation: [-Math.PI / 2, 0, 0], ...props }));
  return (
    <mesh ref={ref as any} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <shadowMaterial color="#1B6FE8" opacity={0.1} />
    </mesh>
  );
}

function Cube({ position, color }: { position: [number, number, number], color: string }) {
  const [ref] = useBox(() => ({ mass: 1, position, args: [1, 1, 1] }));
  
  return (
    <mesh ref={ref as any} castShadow receiveShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial 
        color={color} 
        emissive={color} 
        emissiveIntensity={0.5} 
        transparent 
        opacity={0.8}
        wireframe
      />
    </mesh>
  );
}

export default function BlockchainPhysics() {
  const cubeData = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      key: i,
      position: [
        (Math.random() - 0.5) * 5, 
        i * 2, 
        (Math.random() - 0.5) * 5
      ] as [number, number, number]
    }));
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas shadows camera={{ position: [0, 5, 15], fov: 50 }}>
        <color attach="background" args={['#050505']} />
        <ambientLight intensity={0.5} />
        <directionalLight
          castShadow
          position={[10, 10, 10]}
          intensity={1.5}
          shadow-mapSize={[1024, 1024]}
        />
        <Physics gravity={[0, -2, 0]}>
          <Floor position={[0, -2, 0]} />
          {cubeData.map((cube) => (
            <Cube key={cube.key} position={cube.position} color="#1B6FE8" />
          ))}
        </Physics>
      </Canvas>
    </div>
  );
}
