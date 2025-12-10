import React, { useMemo, useRef, useLayoutEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ParticleData, TreeMode } from '../types';
import { generateParticles, COLORS } from '../utils/math';

// Explicitly define R3F elements to avoid "Property does not exist on type JSX.IntrinsicElements" errors
const InstancedMesh = 'instancedMesh' as any;
const OctahedronGeometry = 'octahedronGeometry' as any;
const MeshStandardMaterial = 'meshStandardMaterial' as any;

interface TreeParticlesProps {
  mode: TreeMode;
}

export const TreeParticles: React.FC<TreeParticlesProps> = ({ mode }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const particles = useMemo(() => generateParticles(), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  // Animation state
  // 0 = Scattered, 1 = Tree
  const morphProgress = useRef(0);
  const targetProgress = useRef(0);

  // Initialize colors
  useLayoutEffect(() => {
    if (!meshRef.current) return;
    const count = particles.length;
    
    // Assign colors to instances
    for (let i = 0; i < count; i++) {
      const p = particles[i];
      if (p.type === 'ornament') {
         // Randomize Gold shades
         const variant = Math.random();
         if (variant > 0.6) meshRef.current.setColorAt(i, COLORS.GOLD);
         else if (variant > 0.3) meshRef.current.setColorAt(i, COLORS.CHAMPAGNE);
         else meshRef.current.setColorAt(i, COLORS.ROSE_GOLD);
      } else {
        // Randomize Green shades
        meshRef.current.setColorAt(i, Math.random() > 0.5 ? COLORS.EMERALD : COLORS.EMERALD_LIGHT);
      }
    }
    meshRef.current.instanceColor!.needsUpdate = true;
  }, [particles]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // 1. Update Morph Progress
    const target = mode === TreeMode.TREE_SHAPE ? 1 : 0;
    // Smooth dampening for the morph value
    morphProgress.current = THREE.MathUtils.damp(morphProgress.current, target, 1.5, delta);

    const t = morphProgress.current;
    // Ease function for smoother visual motion
    // const easedT = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t; 
    const easedT = 1 - Math.pow(1 - t, 3); // Cubic out

    const time = state.clock.elapsedTime;

    // 2. Update Instances
    particles.forEach((particle, i) => {
      const { sx, sy, sz, tx, ty, tz, scale, rotSpeed, type } = particle;

      // Interpolate Position
      // We add some Perlin-like noise/sine waves when in scattered mode for "floating" effect
      const floatFactor = (1 - easedT);
      const floatX = Math.sin(time * 0.5 + i) * 2 * floatFactor;
      const floatY = Math.cos(time * 0.3 + i * 0.5) * 2 * floatFactor;
      const floatZ = Math.sin(time * 0.7 + i * 0.2) * 2 * floatFactor;

      const x = THREE.MathUtils.lerp(sx, tx, easedT) + floatX;
      const y = THREE.MathUtils.lerp(sy, ty, easedT) + floatY;
      const z = THREE.MathUtils.lerp(sz, tz, easedT) + floatZ;

      dummy.position.set(x, y, z);

      // Rotation
      dummy.rotation.x += rotSpeed;
      dummy.rotation.y += rotSpeed;
      dummy.rotation.z += rotSpeed;

      // Look at camera if it's an ornament for maximum sparkle? No, let them spin.
      // But let's make them rotate faster in Tree mode for a "magical" feel
      if (mode === TreeMode.TREE_SHAPE && type === 'ornament') {
        dummy.rotation.y += delta * 0.5;
      }

      // Scale
      const finalScale = scale * (type === 'ornament' ? 1.5 : 1);
      // Intro animation scale logic could go here, but simple is fine
      dummy.scale.setScalar(finalScale);

      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <InstancedMesh
      ref={meshRef}
      args={[undefined, undefined, particles.length]}
      castShadow
      receiveShadow
    >
      {/* Use a low-poly crystal shape (Octahedron) for a luxurious jewel look */}
      <OctahedronGeometry args={[0.2, 0]} />
      <MeshStandardMaterial
        toneMapped={false}
        roughness={0.1}
        metalness={0.9}
        envMapIntensity={1.5}
      />
    </InstancedMesh>
  );
};