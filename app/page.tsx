"use client";

import dynamic from 'next/dynamic';
import HUD from '@/components/ui/HUD';

const Scene = dynamic(() => import('@/components/3d/Scene'), { ssr: false });

export default function Home() {
  return (
    <main className="w-full h-screen relative bg-black overflow-hidden selection:bg-blue-500/30">
      {/* 3D Scene Container */}
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>

      {/* HUD Container */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <HUD />
      </div>
    </main>
  );
}
