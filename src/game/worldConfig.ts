import { BuildingBox, RoadSegment, StreetLight, ZoneDefinition } from './types';

export const WORLD_SIZE = 2200;
export const CAR_SPAWN = {
  x: 1100,
  y: 1260,
  angle: -Math.PI * 0.5, // facing up-right/north-ish toward Central Plaza
};

export const ZONES: ZoneDefinition[] = [
  {
    id: 'home',
    title: 'Profile & Summary',
    district: 'Central Plaza',
    subtitle: 'About Yaduraj Jagadeesan',
    padX: 1100,
    padY: 1220,
    padRadius: 85,
    accentColor: '#e11d48', // Crimson
    spawnAngle: -Math.PI / 2,
    building: {
      id: 'bldg-home',
      x: 990,
      y: 930,
      width: 220,
      depth: 180,
      height: 150,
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
    padX: 500,
    padY: 620,
    padRadius: 85,
    accentColor: '#06b6d4', // Cyan
    spawnAngle: -Math.PI / 2,
    building: {
      id: 'bldg-education',
      x: 370,
      y: 320,
      width: 260,
      depth: 200,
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
    padX: 1700,
    padY: 620,
    padRadius: 85,
    accentColor: '#f59e0b', // Amber
    spawnAngle: -Math.PI / 2,
    building: {
      id: 'bldg-experience',
      x: 1580,
      y: 280,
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
    padX: 1700,
    padY: 1680,
    padRadius: 85,
    accentColor: '#a855f7', // Violet
    spawnAngle: -Math.PI / 2,
    building: {
      id: 'bldg-projects',
      x: 1570,
      y: 1380,
      width: 260,
      depth: 200,
      height: 175,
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
  // Main horizontal avenue (North)
  { x: 350, y: 550, width: 1500, depth: 140, orientation: 'horizontal' },
  // Main horizontal avenue (Central)
  { x: 350, y: 1150, width: 1500, depth: 140, orientation: 'horizontal' },
  // Main horizontal avenue (South)
  { x: 350, y: 1610, width: 1500, depth: 140, orientation: 'horizontal' },
  // West vertical avenue
  { x: 430, y: 550, width: 140, depth: 1200, orientation: 'vertical' },
  // Central vertical avenue
  { x: 1030, y: 550, width: 140, depth: 1200, orientation: 'vertical' },
  // East vertical avenue
  { x: 1630, y: 550, width: 140, depth: 1200, orientation: 'vertical' },
];

export const DECORATIVE_BUILDINGS: BuildingBox[] = [
  {
    id: 'deco-1',
    x: 700,
    y: 260,
    width: 150,
    depth: 150,
    height: 120,
    topColor: '#241e1c',
    leftColor: '#1a1614',
    rightColor: '#120f0e',
    accentColor: '#3f3430',
  },
  {
    id: 'deco-2',
    x: 1320,
    y: 260,
    width: 160,
    depth: 140,
    height: 145,
    topColor: '#241e1c',
    leftColor: '#1a1614',
    rightColor: '#120f0e',
    accentColor: '#3f3430',
  },
  {
    id: 'deco-3',
    x: 680,
    y: 780,
    width: 180,
    depth: 180,
    height: 110,
    topColor: '#241e1c',
    leftColor: '#1a1614',
    rightColor: '#120f0e',
    accentColor: '#e11d48',
  },
  {
    id: 'deco-4',
    x: 1340,
    y: 780,
    width: 170,
    depth: 170,
    height: 135,
    topColor: '#241e1c',
    leftColor: '#1a1614',
    rightColor: '#120f0e',
    accentColor: '#f59e0b',
  },
  {
    id: 'deco-5',
    x: 680,
    y: 1380,
    width: 180,
    depth: 160,
    height: 130,
    topColor: '#241e1c',
    leftColor: '#1a1614',
    rightColor: '#120f0e',
    accentColor: '#06b6d4',
  },
  {
    id: 'deco-6',
    x: 1330,
    y: 1820,
    width: 170,
    depth: 140,
    height: 95,
    topColor: '#241e1c',
    leftColor: '#1a1614',
    rightColor: '#120f0e',
    accentColor: '#a855f7',
  },
  {
    id: 'deco-7',
    x: 340,
    y: 1400,
    width: 160,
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
        // Top curb & bottom curb
        const candidates = [
          { x, y: road.y - 12, armDx: 0, armDy: 24 },
          { x, y: road.y + road.depth + 12, armDx: 0, armDy: -24 },
        ];
        for (const c of candidates) {
          if (!isInsideOtherRoad(c.x, c.y, road) && !isInsideAnyBuilding(c.x, c.y)) {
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
        // Left curb & right curb
        const candidates = [
          { x: road.x - 12, y, armDx: 24, armDy: 0 },
          { x: road.x + road.width + 12, y, armDx: -24, armDy: 0 },
        ];
        for (const c of candidates) {
          if (!isInsideOtherRoad(c.x, c.y, road) && !isInsideAnyBuilding(c.x, c.y)) {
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

