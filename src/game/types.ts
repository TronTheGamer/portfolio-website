export type ZoneId = 'home' | 'education' | 'experience' | 'projects';

export interface IsoPoint {
  x: number;
  y: number;
}

export interface CarState {
  x: number;
  y: number;
  angle: number; // radians in world space (0 = +x)
  speed: number;
  steerAngle: number;
  isBraking: boolean;
  isBoosting: boolean;
  radius: number;
}

export interface InputState {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
  boost: boolean;
}

export interface BuildingBox {
  id: string;
  x: number; // top-left world x
  y: number; // top-left world y
  width: number; // size along world x
  depth: number; // size along world y
  height: number; // vertical extrusion in iso pixels
  topColor: string;
  leftColor: string;
  rightColor: string;
  accentColor: string;
  label?: string;
  zoneId?: ZoneId;
}

export interface ZoneDefinition {
  id: ZoneId;
  title: string;
  district: string;
  subtitle: string;
  padX: number;
  padY: number;
  padRadius: number;
  accentColor: string;
  spawnAngle: number;
  building: BuildingBox;
}

export interface RoadSegment {
  x: number;
  y: number;
  width: number;
  depth: number;
  orientation: 'horizontal' | 'vertical';
}

export interface StreetLight {
  id: string;
  x: number;
  y: number;
  height: number;
  armDx: number;
  armDy: number;
  color: string;
  phase: number;
}

export interface ParkTree {
  x: number;
  y: number;
  radius: number;
  height: number;
  canopyColor: string;
  accentColor: string;
}

export interface ParkArea {
  id: string;
  x: number;
  y: number;
  width: number;
  depth: number;
  accentColor: string;
  trees: ParkTree[];
  hasPond?: boolean;
}

export interface WaterCanal {
  x: number;
  y: number;
  width: number;
  depth: number;
}

export interface Bridge {
  id: string;
  x: number;
  y: number;
  width: number;
  depth: number;
  orientation: 'horizontal' | 'vertical';
  accentColor: string;
}

export interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

export interface SkidMark {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  alpha: number;
}

/**
 * Standard 2:1 Isometric projection.
 * World +X goes down-right; World +Y goes down-left; Z goes straight up.
 */
export function worldToIso(x: number, y: number, z = 0): IsoPoint {
  return {
    x: x - y,
    y: (x + y) * 0.5 - z,
  };
}

export function isoToWorld(isoX: number, isoY: number): IsoPoint {
  const x = (isoX + isoY * 2) * 0.5;
  const y = (isoY * 2 - isoX) * 0.5;
  return { x, y };
}
