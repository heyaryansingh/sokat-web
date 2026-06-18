"use client";

import dynamic from 'next/dynamic';

const Spline = dynamic(() => import('@splinetool/react-spline'), { ssr: false });

export default function SplineViewer({ scene }: { scene: string }) {
  return (
    <div className="w-full h-full">
      <Spline scene={scene} />
    </div>
  );
}
