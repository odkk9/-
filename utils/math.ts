import { ParticleData } from '../types';
import * as THREE from 'three';

const COUNT = 3500;
const SCATTER_RADIUS = 25;
const TREE_HEIGHT = 16;
const TREE_RADIUS = 6.5;

/**
 * Generates the dual-position data for the particles.
 */
export const generateParticles = (): ParticleData[] => {
  const particles: ParticleData[] = [];

  for (let i = 0; i < COUNT; i++) {
    // --- 1. Tree Formation (Conical Spiral) ---
    // Normalized height (0 at bottom, 1 at top)
    const h = i / COUNT; 
    // Invert for calculations (1 at bottom, 0 at top) so radius shrinks going up
    const invH = 1 - h; 
    
    // Radius at this height (Cone shape)
    const r = TREE_RADIUS * invH; 
    
    // Spiral angle
    const theta = i * 0.15 + (Math.random() * 0.5); 
    
    const tx = r * Math.cos(theta);
    const ty = (h * TREE_HEIGHT) - (TREE_HEIGHT / 2); // Center Y
    const tz = r * Math.sin(theta);

    // --- 2. Scattered Formation (Random Sphere/Cloud) ---
    // Use spherical coordinates for better distribution
    const u = Math.random();
    const v = Math.random();
    const phi = Math.acos(2 * u - 1);
    const lambda = 2 * Math.PI * v;
    const sR = SCATTER_RADIUS * Math.cbrt(Math.random()); // Even volume distribution

    const sx = sR * Math.sin(phi) * Math.cos(lambda);
    const sy = sR * Math.sin(phi) * Math.sin(lambda);
    const sz = sR * Math.cos(phi);

    // --- 3. Type & Scale ---
    // 15% chance to be a gold ornament, otherwise an emerald needle
    const isOrnament = Math.random() > 0.85;
    
    particles.push({
      tx, ty, tz,
      sx, sy, sz,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      scale: isOrnament ? Math.random() * 0.5 + 0.5 : Math.random() * 0.8 + 0.2,
      type: isOrnament ? 'ornament' : 'leaf'
    });
  }

  return particles;
};

// Luxury Color Palette
export const COLORS = {
  EMERALD: new THREE.Color('#034d28'), // Deep luxurious green
  EMERALD_LIGHT: new THREE.Color('#1a8c56'), // Lighter green for variation
  GOLD: new THREE.Color('#FFD700'), // Standard Gold
  ROSE_GOLD: new THREE.Color('#E0BFB8'),
  CHAMPAGNE: new THREE.Color('#F7E7CE'), 
};