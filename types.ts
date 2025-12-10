export enum TreeMode {
  SCATTERED = 'SCATTERED',
  TREE_SHAPE = 'TREE_SHAPE',
}

export interface ParticleData {
  // Target position in Tree formation
  tx: number;
  ty: number;
  tz: number;
  // Target position in Scattered formation
  sx: number;
  sy: number;
  sz: number;
  // Random rotation speed
  rotSpeed: number;
  // Scale variation
  scale: number;
  // Color type (0 = Green, 1 = Gold)
  type: 'leaf' | 'ornament';
}