import {
  Bridge,
  BuildingBox,
  ParkArea,
  ParkTree,
  RoadSegment,
  StreetLight,
  WaterCanal,
  ZoneDefinition,
} from './types';

export const WORLD_SIZE = 2200;
export const CAR_SPAWN = {
  x: 1100,
  y: 1220,
  angle: -Math.PI * 0.5,
};

export const ZONES: ZoneDefinition[] = [
  {
    id: 'home',
    title: 'Profile & Summary',
    district: 'Central Plaza',
    subtitle: 'About Yaduraj Jagadeesan',
    padX: 1100,
    padY: 1185,
    padRadius: 85,
    accentColor: '#e11d48', // Crimson
    spawnAngle: -Math.PI / 2,
    building: {
      id: 'bldg-home',
      x: 780,
      y: 890,
      width: 205,
      depth: 180,
      height: 155,
      topColor: '#2a181d',
      leftColor: '#1f1216',
      rightColor: '#160d10',
      accentColor: '#e11d48',
      label: 'HOME // PLAZA',
      zoneId: 'home',
    },
  },
  {
    id: 'education',
    title: 'Education',
    district: 'Tech Campus',
    subtitle: 'Degrees & Academic Track',
    padX: 485,
    padY: 605,
    padRadius: 85,
    accentColor: '#06b6d4', // Cyan
    spawnAngle: -Math.PI / 2,
    building: {
      id: 'bldg-education',
      x: 360,
      y: 300,
      width: 250,
      depth: 195,
      height: 190,
      topColor: '#132630',
      leftColor: '#0e1d25',
      rightColor: '#09141a',
      accentColor: '#06b6d4',
      label: 'EDUCATION',
      zoneId: 'education',
    },
  },
  {
    id: 'experience',
    title: 'Experience',
    district: 'Corporate Tower',
    subtitle: 'Engineering Roles & Impact',
    padX: 1715,
    padY: 605,
    padRadius: 85,
    accentColor: '#f59e0b', // Amber
    spawnAngle: -Math.PI / 2,
    building: {
      id: 'bldg-experience',
      x: 1590,
      y: 270,
      width: 240,
      depth: 220,
      height: 270,
      topColor: '#2b2112',
      leftColor: '#21190e',
      rightColor: '#171109',
      accentColor: '#f59e0b',
      label: 'EXPERIENCE',
      zoneId: 'experience',
    },
  },
  {
    id: 'projects',
    title: 'Projects',
    district: 'Innovation Arcade',
    subtitle: 'Builds, Apps & Experiments',
    padX: 1715,
    padY: 1590,
    padRadius: 75,
    accentColor: '#a855f7', // Violet
    spawnAngle: -Math.PI / 2,
    building: {
      id: 'bldg-projects',
      x: 1395,
      y: 1280,
      width: 215,
      depth: 140,
      height: 165,
      topColor: '#231733',
      leftColor: '#1a1127',
      rightColor: '#120b1c',
      accentColor: '#a855f7',
      label: 'PROJECTS',
      zoneId: 'projects',
    },
  },
];

export const ROADS: RoadSegment[] = [
  // Horizontal avenues
  { x: 300, y: 540, width: 1600, depth: 130, orientation: 'horizontal' },
  { x: 300, y: 1120, width: 1600, depth: 130, orientation: 'horizontal' },
  { x: 300, y: 1640, width: 1600, depth: 130, orientation: 'horizontal' },
  // Vertical avenues
  { x: 420, y: 540, width: 130, depth: 1230, orientation: 'vertical' },
  { x: 1035, y: 540, width: 130, depth: 1230, orientation: 'vertical' },
  { x: 1650, y: 540, width: 130, depth: 1230, orientation: 'vertical' },
];

export const DECORATIVE_BUILDINGS: BuildingBox[] = [
  {
    id: 'deco-1',
    x: 720,
    y: 280,
    width: 160,
    depth: 160,
    height: 120,
    topColor: '#241e1c',
    leftColor: '#1a1614',
    rightColor: '#120f0e',
    accentColor: '#3f3430',
  },
  {
    id: 'deco-2',
    x: 1290,
    y: 280,
    width: 170,
    depth: 150,
    height: 145,
    topColor: '#241e1c',
    leftColor: '#1a1614',
    rightColor: '#120f0e',
    accentColor: '#3f3430',
  },
  {
    id: 'deco-3',
    x: 1260,
    y: 730,
    width: 180,
    depth: 180,
    height: 130,
    topColor: '#241e1c',
    leftColor: '#1a1614',
    rightColor: '#120f0e',
    accentColor: '#f59e0b',
  },
  {
    id: 'deco-4',
    x: 620,
    y: 1290,
    width: 170,
    depth: 115,
    height: 110,
    topColor: '#241e1c',
    leftColor: '#1a1614',
    rightColor: '#120f0e',
    accentColor: '#06b6d4',
  },
  {
    id: 'deco-5',
    x: 1250,
    y: 1830,
    width: 180,
    depth: 155,
    height: 105,
    topColor: '#241e1c',
    leftColor: '#1a1614',
    rightColor: '#120f0e',
    accentColor: '#a855f7',
  },
  {
    id: 'deco-6',
    x: 360,
    y: 1830,
    width: 180,
    depth: 150,
    height: 115,
    topColor: '#241e1c',
    leftColor: '#1a1614',
    rightColor: '#120f0e',
    accentColor: '#3f3430',
  },
];

export const ALL_BUILDINGS: BuildingBox[] = [
  ...ZONES.map((z) => z.building),
  ...DECORATIVE_BUILDINGS,
];

export const CANALS: WaterCanal[] = [
  {
    x: 140,
    y: 1445,
    width: 1920,
    depth: 70,
  },
];

export const BRIDGES: Bridge[] = [
  // Road bridges over the canal
  {
    id: 'bridge-west',
    x: 416,
    y: 1440,
    width: 138,
    depth: 80,
    orientation: 'vertical',
    accentColor: '#06b6d4',
  },
  {
    id: 'bridge-central',
    x: 1031,
    y: 1440,
    width: 138,
    depth: 80,
    orientation: 'vertical',
    accentColor: '#e11d48',
  },
  {
    id: 'bridge-east',
    x: 1646,
    y: 1440,
    width: 138,
    depth: 80,
    orientation: 'vertical',
    accentColor: '#a855f7',
  },
  // Scenic park footbridges
  {
    id: 'bridge-park-west',
    x: 245,
    y: 1442,
    width: 65,
    depth: 76,
    orientation: 'vertical',
    accentColor: '#10b981',
  },
  {
    id: 'bridge-park-east',
    x: 1365,
    y: 1442,
    width: 65,
    depth: 76,
    orientation: 'vertical',
    accentColor: '#10b981',
  },
];

function seededRand(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function isInCanal(x: number, y: number, margin = 22): boolean {
  return CANALS.some(
    (c) =>
      x >= c.x - margin &&
      x <= c.x + c.width + margin &&
      y >= c.y - margin &&
      y <= c.y + c.depth + margin
  );
}

function generateTreesForPark(
  id: string,
  x: number,
  y: number,
  w: number,
  d: number,
  accentColor: string,
  count: number
): ParkTree[] {
  const trees: ParkTree[] = [];
  const palette = ['#065f46', '#047857', '#0f766e', '#115e59'];
  let attempts = 0;
  let idx = 0;

  while (trees.length < count && attempts < count * 6) {
    attempts++;
    const r1 = seededRand(x + idx * 17 + attempts * 31);
    const r2 = seededRand(y + idx * 23 + attempts * 43);
    const tx = x + 28 + r1 * Math.max(10, w - 56);
    const ty = y + 28 + r2 * Math.max(10, d - 56);

    if (isInCanal(tx, ty, 24)) continue;
    if (trees.some((t) => Math.hypot(t.x - tx, t.y - ty) < 48)) continue;

    trees.push({
      x: tx,
      y: ty,
      radius: 16 + seededRand(attempts * 7) * 8,
      height: 36 + seededRand(attempts * 11) * 18,
      canopyColor: palette[idx % palette.length],
      accentColor,
    });
    idx++;
  }
  return trees;
}

const RAW_PARKS: Omit<ParkArea, 'trees'>[] = [
  {
    id: 'park-nw-botanical',
    x: 585,
    y: 710,
    width: 165,
    depth: 370,
    accentColor: '#10b981',
  },
  {
    id: 'park-se-grand',
    x: 1195,
    y: 1290,
    width: 175,
    depth: 310,
    accentColor: '#10b981',
    hasPond: true,
  },
  {
    id: 'park-west-promenade',
    x: 165,
    y: 710,
    width: 215,
    depth: 890,
    accentColor: '#06b6d4',
  },
  {
    id: 'park-east-skyline',
    x: 1820,
    y: 710,
    width: 215,
    depth: 890,
    accentColor: '#a855f7',
  },
  {
    id: 'park-south-sakura',
    x: 640,
    y: 1815,
    width: 360,
    depth: 200,
    accentColor: '#e11d48',
  },
];

export const PARKS: ParkArea[] = RAW_PARKS.map((p) => ({
  ...p,
  trees: generateTreesForPark(
    p.id,
    p.x,
    p.y,
    p.width,
    p.depth,
    p.accentColor,
    Math.max(4, Math.floor((p.width * p.depth) / 14000))
  ),
}));

function isInsideAnyBuilding(x: number, y: number, margin = 16): boolean {
  return ALL_BUILDINGS.some(
    (b) =>
      x >= b.x - margin &&
      x <= b.x + b.width + margin &&
      y >= b.y - margin &&
      y <= b.y + b.depth + margin
  );
}

function isInsideOtherRoad(
  x: number,
  y: number,
  ownRoad: RoadSegment
): boolean {
  return ROADS.some(
    (r) =>
      r !== ownRoad &&
      x >= r.x - 10 &&
      x <= r.x + r.width + 10 &&
      y >= r.y - 10 &&
      y <= r.y + r.depth + 10
  );
}

function pickLightColor(x: number, y: number, idx: number): string {
  for (const z of ZONES) {
    if (Math.hypot(x - z.padX, y - z.padY) < 420) {
      return z.accentColor;
    }
  }
  return idx % 3 === 0 ? '#38bdf8' : '#fbbf24';
}

function generateStreetLights(): StreetLight[] {
  const lights: StreetLight[] = [];
  const spacing = 220;
  let idCounter = 0;

  for (const road of ROADS) {
    if (road.orientation === 'horizontal') {
      for (let x = road.x + 90; x <= road.x + road.width - 90; x += spacing) {
        const candidates = [
          { x, y: road.y - 12, armDx: 0, armDy: 24 },
          { x, y: road.y + road.depth + 12, armDx: 0, armDy: -24 },
        ];
        for (const c of candidates) {
          if (
            !isInsideOtherRoad(c.x, c.y, road) &&
            !isInsideAnyBuilding(c.x, c.y) &&
            !isInCanal(c.x, c.y, 12)
          ) {
            lights.push({
              id: `sl-${idCounter}`,
              x: c.x,
              y: c.y,
              height: 76,
              armDx: c.armDx,
              armDy: c.armDy,
              color: pickLightColor(c.x, c.y, idCounter),
              phase: idCounter * 0.9,
            });
            idCounter++;
          }
        }
      }
    } else {
      for (let y = road.y + 90; y <= road.y + road.depth - 90; y += spacing) {
        const candidates = [
          { x: road.x - 12, y, armDx: 24, armDy: 0 },
          { x: road.x + road.width + 12, y, armDx: -24, armDy: 0 },
        ];
        for (const c of candidates) {
          if (
            !isInsideOtherRoad(c.x, c.y, road) &&
            !isInsideAnyBuilding(c.x, c.y) &&
            !isInCanal(c.x, c.y, 12)
          ) {
            lights.push({
              id: `sl-${idCounter}`,
              x: c.x,
              y: c.y,
              height: 76,
              armDx: c.armDx,
              armDy: c.armDy,
              color: pickLightColor(c.x, c.y, idCounter),
              phase: idCounter * 0.9,
            });
            idCounter++;
          }
        }
      }
    }
  }

  return lights;
}

export const STREET_LIGHTS: StreetLight[] = generateStreetLights();
