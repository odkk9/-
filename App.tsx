import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Scene } from './components/Scene';
import { Overlay } from './components/Overlay';
import { TreeMode } from './types';

// Simple loader
const Loader = () => (
  <div className="absolute inset-0 flex items-center justify-center text-[#cfc09f] font-[Cinzel] text-xl z-50">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-[#cfc09f] border-t-transparent rounded-full animate-spin"></div>
      <span>CRAFTING MAGIC...</span>
    </div>
  </div>
);

export default function App() {
  const [mode, setMode] = useState<TreeMode>(TreeMode.SCATTERED);

  return (
    <div className="relative w-full h-screen bg-[#020402]">
      <Suspense fallback={<Loader />}>
        {/* 3D Canvas */}
        <Canvas
          shadows
          dpr={[1, 2]} // Quality scaling for HiDPI
          camera={{ position: [0, 0, 30], fov: 45 }}
          gl={{ 
            antialias: false, // Post-processing usually handles AA better or makes it unnecessary with Bloom
            toneMappingExposure: 1.2
          }}
        >
          <Scene mode={mode} />
        </Canvas>
      </Suspense>

      {/* UI Overlay */}
      <Overlay mode={mode} setMode={setMode} />
    </div>
  );
}