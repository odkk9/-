import React from 'react';
import { TreeMode } from '../types';

interface OverlayProps {
  mode: TreeMode;
  setMode: (mode: TreeMode) => void;
}

export const Overlay: React.FC<OverlayProps> = ({ mode, setMode }) => {
  const isTree = mode === TreeMode.TREE_SHAPE;

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-8 md:p-12">
      {/* Header */}
      <header className="flex flex-col items-center md:items-start text-center md:text-left space-y-2 animate-fade-in-down">
        <h1 className="font-[Cinzel] text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-[#cfc09f] via-[#ffecb3] to-[#cfc09f] drop-shadow-[0_2px_10px_rgba(255,215,0,0.5)]">
          ARIX
        </h1>
        <h2 className="font-[Playfair_Display] italic text-xl md:text-2xl text-emerald-200 tracking-widest opacity-80">
          Signature Collection
        </h2>
      </header>

      {/* Center Message (Optional) */}
      <div className={`transition-opacity duration-1000 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center ${isTree ? 'opacity-0' : 'opacity-100'}`}>
         <p className="font-[Playfair_Display] text-gold-100 text-lg tracking-[0.2em] uppercase">
            Chaos precedes form
         </p>
      </div>

      {/* Controls */}
      <footer className="pointer-events-auto flex flex-col items-center space-y-6 mb-8">
        <div className="backdrop-blur-md bg-black/30 border border-white/10 p-2 rounded-full flex gap-2 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <button
            onClick={() => setMode(TreeMode.SCATTERED)}
            className={`px-6 py-3 rounded-full font-[Cinzel] text-sm tracking-widest transition-all duration-500 ${
              !isTree
                ? 'bg-[#FFD700] text-black shadow-[0_0_20px_rgba(255,215,0,0.6)] font-bold'
                : 'text-white/60 hover:text-white hover:bg-white/10'
            }`}
          >
            DISPERSE
          </button>
          <button
            onClick={() => setMode(TreeMode.TREE_SHAPE)}
            className={`px-6 py-3 rounded-full font-[Cinzel] text-sm tracking-widest transition-all duration-500 ${
              isTree
                ? 'bg-[#046307] text-white shadow-[0_0_20px_rgba(4,99,7,0.8)] font-bold'
                : 'text-white/60 hover:text-white hover:bg-white/10'
            }`}
          >
            ASSEMBLE
          </button>
        </div>
        
        <p className="text-white/30 text-xs font-[Playfair_Display] tracking-widest">
          INTERACTIVE 3D EXPERIENCE
        </p>
      </footer>
    </div>
  );
};