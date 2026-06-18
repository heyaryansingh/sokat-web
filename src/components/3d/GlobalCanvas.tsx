"use client";

import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor, Preload } from "@react-three/drei";
import { useState } from "react";
import SceneRouter from "./SceneRouter";

export default function GlobalCanvas() {
  const [dpr, setDpr] = useState(1.5);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        dpr={dpr}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} />
        
        {/* Scene Router will handle rendering different 3D elements based on the current scroll or route */}
        <SceneRouter />
        
        <Preload all />
      </Canvas>
    </div>
  );
}
