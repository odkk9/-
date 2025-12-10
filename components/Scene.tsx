import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, Stars, Sparkles } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import { TreeParticles } from './TreeParticles';
import { TreeMode } from '../types';
import * as THREE from 'three';

// Explicitly define R3F elements to avoid "Property does not exist on type JSX.IntrinsicElements" errors
const Color = 'color' as any;
const AmbientLight = 'ambientLight' as any;
const SpotLight = 'spotLight' as any;
const PointLight = 'pointLight' as any;
const Group = 'group' as any;

interface SceneProps {
  mode: TreeMode;
}

export const Scene: React.FC<SceneProps> = ({ mode }) => {
  const groupRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  // Rotate the whole tree group slowly for cinematic feel
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
    // Make the light breath
    if (lightRef.current) {
        lightRef.current.intensity = 2 + Math.sin(state.clock.elapsedTime * 2) * 0.5;
    }
  });

  return (
    <>
      <Color attach="background" args={['#020402']} />
      
      {/* Controls */}
      <OrbitControls 
        enablePan={false} 
        minPolarAngle={Math.PI / 3} 
        maxPolarAngle={Math.PI / 1.8}
        minDistance={15}
        maxDistance={40}
        autoRotate={mode === TreeMode.SCATTERED}
        autoRotateSpeed={0.5}
        dampingFactor={0.05}
      />

      {/* Environment & Lighting */}
      <Environment preset="city" /> {/* Critical for Gold reflections */}
      <AmbientLight intensity={0.2} color="#001a0f" />
      
      {/* Dramatic Spotlights */}
      <SpotLight
        position={[10, 20, 10]}
        angle={0.3}
        penumbra={1}
        intensity={2}
        color="#fff0d0"
        castShadow
      />
      <SpotLight
        position={[-10, 5, -10]}
        angle={0.5}
        penumbra={1}
        intensity={2}
        color="#4caf50" // Green rim light
      />

      {/* Center "Spirit" Light */}
      <PointLight 
        ref={lightRef}
        position={[0, 0, 0]} 
        intensity={3} 
        color="#ffaa00" 
        distance={20} 
        decay={2} 
      />

      {/* The Content */}
      <Group ref={groupRef} position={[0, -2, 0]}>
        <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
            <TreeParticles mode={mode} />
        </Float>
      </Group>
      
      {/* Background Ambience */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Sparkles 
        count={200} 
        scale={30} 
        size={4} 
        speed={0.4} 
        opacity={0.5} 
        color="#fff"
      />

      {/* Post Processing - The "Cinematic" Look */}
      <EffectComposer disableNormalPass>
        <Bloom 
          luminanceThreshold={0.8} // Only glow very bright things (gold highlights)
          mipmapBlur 
          intensity={1.5} 
          radius={0.6}
        />
        <Vignette eskil={false} offset={0.1} darkness={0.6} />
        <Noise opacity={0.02} /> 
      </EffectComposer>
    </>
  );
};