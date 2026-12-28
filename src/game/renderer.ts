import {
  Bridge,
  BuildingBox,
  CarState,
  ParkArea,
  ParkTree,
  Particle,
  RoadSegment,
  SkidMark,
  StreetLight,
  WaterCanal,
  ZoneDefinition,
  worldToIso,
} from './types';
import { WORLD_SIZE } from './worldConfig';

export interface RenderContext {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  cameraX: number;
  cameraY: number;
  car: CarState;
  zones: ZoneDefinition[];
  roads: RoadSegment[];
  buildings: BuildingBox[];
  streetLights: StreetLight[];
  parks: ParkArea[];
  canals: WaterCanal[];
  bridges: Bridge[];
  activeZone: ZoneDefinition | null;
  particles: Particle[];
  skidMarks: SkidMark[];
  time: number;
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16) || 255;
  const g = parseInt(clean.substring(2, 4), 16) || 200;
  const b = parseInt(clean.substring(4, 6), 16) || 120;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function renderWorld(rc: RenderContext) {
  const {
    ctx,
    width,
    height,
    cameraX,
    cameraY,
    car,
    zones,
    roads,
    buildings,
    streetLights,
    parks,
    canals,
    bridges,
    activeZone,
    particles,
    skidMarks,
    time,
  } = rc;

  // 1. Background (Deep Neon Night)
  ctx.fillStyle = '#0f0c0b';
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.translate(width / 2 - cameraX, height / 2 - cameraY);

  // 2. Subtle Isometric Ground Grid
  drawGroundGrid(ctx);

  // 3. Procedural Parks & Gardens (ground turf & walkways)
  for (const park of parks) {
    drawParkArea(ctx, park);
  }

  // 4. Asphalt Roads & Neon Lane Markings
  for (const road of roads) {
    drawIsoRoad(ctx, road);
  }

  // 5. Scenic Neon Water Canal (drawn over ground/parks, under bridges)
  for (const canal of canals) {
    drawWaterCanal(ctx, canal, time);
  }

  // 6. 2.5D Bridges over the Canal
  for (const bridge of bridges) {
    drawBridge(ctx, bridge);
  }

  // 7. Street Light Ground Pools (before car & buildings)
  for (const light of streetLights) {
    drawStreetLightPool(ctx, light, cameraX, cameraY, width, height, time);
  }

  // 8. Skid Marks
  for (const skid of skidMarks) {
    const p1 = worldToIso(skid.x1, skid.y1);
    const p2 = worldToIso(skid.x2, skid.y2);
    ctx.strokeStyle = `rgba(10, 10, 12, ${skid.alpha})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }

  // 9. Glowing Parking Pads
  for (const zone of zones) {
    const isActive = activeZone?.id === zone.id;
    drawParkingPad(ctx, zone, isActive, time);
  }

  // 10. Depth-sort 2.5D Buildings + Trees + Street Light Poles + F1 Car
  type Drawable =
    | { kind: 'building'; depth: number; building: BuildingBox }
    | { kind: 'tree'; depth: number; tree: ParkTree }
    | { kind: 'light'; depth: number; light: StreetLight }
    | { kind: 'car'; depth: number };

  const allTrees = parks.flatMap((p) => p.trees);

  const drawables: Drawable[] = [
    ...buildings.map((b) => ({
      kind: 'building' as const,
      depth: b.x + b.width * 0.5 + (b.y + b.depth * 0.5),
      building: b,
    })),
    ...allTrees.map((tree) => ({
      kind: 'tree' as const,
      depth: tree.x + tree.y,
      tree,
    })),
    ...streetLights.map((l) => ({
      kind: 'light' as const,
      depth: l.x + l.y,
      light: l,
    })),
    {
      kind: 'car' as const,
      depth: car.x + car.y,
    },
  ];

  drawables.sort((a, b) => a.depth - b.depth);

  for (const item of drawables) {
    if (item.kind === 'building') {
      drawIsoBuilding(ctx, item.building, time);
    } else if (item.kind === 'tree') {
      drawParkTree(ctx, item.tree, cameraX, cameraY, width, height);
    } else if (item.kind === 'light') {
      drawStreetLightPole(ctx, item.light, cameraX, cameraY, width, height);
    } else {
      drawIsoCar(ctx, car);
    }
  }

  // 8. Particles (Boost Sparks & Exhaust)
  for (const p of particles) {
    const iso = worldToIso(p.x, p.y, p.z);
    const alpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(iso.x, iso.y, p.size * alpha + 1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 9. Synthetic Volumetric Fog & Street Light Cones
  drawVolumetricCones(ctx, streetLights, cameraX, cameraY, width, height, time);

  ctx.restore();

  // 10. Screen-space Drifting Volumetric Night Mist
  drawSyntheticFogOverlay(ctx, width, height, cameraX, cameraY, time);
}

function isIsoVisible(
  isoX: number,
  isoY: number,
  cameraX: number,
  cameraY: number,
  width: number,
  height: number,
  pad = 240
): boolean {
  return (
    Math.abs(isoX - cameraX) <= width * 0.5 + pad &&
    Math.abs(isoY - cameraY) <= height * 0.5 + pad
  );
}

function drawStreetLightPool(
  ctx: CanvasRenderingContext2D,
  light: StreetLight,
  cameraX: number,
  cameraY: number,
  width: number,
  height: number,
  time: number
) {
  const groundPos = worldToIso(light.x + light.armDx, light.y + light.armDy, 0);
  if (!isIsoVisible(groundPos.x, groundPos.y, cameraX, cameraY, width, height)) {
    return;
  }

  const flicker = 0.92 + 0.08 * Math.sin(time * 2.4 + light.phase);
  const r = 72 * flicker;

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.translate(groundPos.x, groundPos.y);
  ctx.scale(1.414, 0.707);

  const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, r);
  grad.addColorStop(0, hexToRgba(light.color, 0.24 * flicker));
  grad.addColorStop(0.45, hexToRgba(light.color, 0.09 * flicker));
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawStreetLightPole(
  ctx: CanvasRenderingContext2D,
  light: StreetLight,
  cameraX: number,
  cameraY: number,
  width: number,
  height: number
) {
  const base = worldToIso(light.x, light.y, 0);
  if (!isIsoVisible(base.x, base.y, cameraX, cameraY, width, height)) {
    return;
  }

  const top = worldToIso(light.x, light.y, light.height);
  const tip = worldToIso(light.x + light.armDx, light.y + light.armDy, light.height + 5);

  // Pole shadow
  const shadowEnd = worldToIso(light.x + 28, light.y + 18, 0);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(base.x, base.y);
  ctx.lineTo(shadowEnd.x, shadowEnd.y);
  ctx.stroke();

  // Metallic pole + overhanging arm
  ctx.strokeStyle = '#3f3a38';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(base.x, base.y);
  ctx.lineTo(top.x, top.y);
  ctx.lineTo(tip.x, tip.y);
  ctx.stroke();

  // Lamp fixture housing
  ctx.fillStyle = '#1c1917';
  ctx.beginPath();
  ctx.ellipse(tip.x, tip.y, 6, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Glowing bulb core
  ctx.fillStyle = light.color;
  ctx.beginPath();
  ctx.arc(tip.x, tip.y + 1.5, 3, 0, Math.PI * 2);
  ctx.fill();
}

function drawVolumetricCones(
  ctx: CanvasRenderingContext2D,
  streetLights: StreetLight[],
  cameraX: number,
  cameraY: number,
  width: number,
  height: number,
  time: number
) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  for (const light of streetLights) {
    const bulb = worldToIso(
      light.x + light.armDx,
      light.y + light.armDy,
      light.height + 3
    );
    if (!isIsoVisible(bulb.x, bulb.y, cameraX, cameraY, width, height, 260)) {
      continue;
    }

    const ground = worldToIso(light.x + light.armDx, light.y + light.armDy, 0);
    const flicker = 0.9 + 0.1 * Math.sin(time * 2.4 + light.phase);
    const spread = 66;

    // Volumetric cone beam from bulb down to ground
    const coneGrad = ctx.createLinearGradient(bulb.x, bulb.y, ground.x, ground.y + 12);
    coneGrad.addColorStop(0, hexToRgba(light.color, 0.22 * flicker));
    coneGrad.addColorStop(0.55, hexToRgba(light.color, 0.07 * flicker));
    coneGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(bulb.x - 4, bulb.y);
    ctx.lineTo(bulb.x + 4, bulb.y);
    ctx.lineTo(ground.x + spread, ground.y + 8);
    ctx.lineTo(ground.x - spread, ground.y + 8);
    ctx.closePath();
    ctx.fill();

    // Soft atmospheric bloom halo around bulb
    const haloGrad = ctx.createRadialGradient(bulb.x, bulb.y, 2, bulb.x, bulb.y, 34);
    haloGrad.addColorStop(0, hexToRgba(light.color, 0.35 * flicker));
    haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(bulb.x, bulb.y, 34, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawSyntheticFogOverlay(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cameraX: number,
  cameraY: number,
  time: number
) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Drifting volumetric mist bands across the night city
  const wisps = [
    { speedX: 18, speedY: 6, radius: width * 0.45, color: 'rgba(225, 29, 72, 0.045)' },
    { speedX: -14, speedY: 9, radius: width * 0.42, color: 'rgba(56, 189, 248, 0.04)' },
    { speedX: 11, speedY: -7, radius: width * 0.5, color: 'rgba(168, 85, 247, 0.035)' },
    { speedX: -20, speedY: -5, radius: width * 0.38, color: 'rgba(251, 191, 36, 0.03)' },
  ];

  wisps.forEach((w, idx) => {
    const px =
      ((width * 0.5 - cameraX * 0.15 + time * w.speedX + idx * 340) %
        (width + w.radius * 2) +
        (width + w.radius * 2)) %
        (width + w.radius * 2) -
      w.radius;
    const py =
      ((height * 0.5 - cameraY * 0.15 + time * w.speedY + idx * 230) %
        (height + w.radius * 2) +
        (height + w.radius * 2)) %
        (height + w.radius * 2) -
      w.radius;

    const grad = ctx.createRadialGradient(px, py, 10, px, py, w.radius);
    grad.addColorStop(0, w.color);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(px, py, w.radius, 0, Math.PI * 2);
    ctx.fill();
  });

  // Subtle edge vignette to deepen the night fog atmosphere
  ctx.globalCompositeOperation = 'source-over';
  const vignette = ctx.createRadialGradient(
    width * 0.5,
    height * 0.5,
    Math.min(width, height) * 0.32,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.78
  );
  vignette.addColorStop(0, 'rgba(15, 12, 11, 0)');
  vignette.addColorStop(1, 'rgba(10, 8, 8, 0.52)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  ctx.restore();
}

function drawGroundGrid(ctx: CanvasRenderingContext2D) {
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
  ctx.lineWidth = 1;
  const step = 120;

  for (let x = 0; x <= WORLD_SIZE; x += step) {
    const start = worldToIso(x, 0);
    const end = worldToIso(x, WORLD_SIZE);
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
  }

  for (let y = 0; y <= WORLD_SIZE; y += step) {
    const start = worldToIso(0, y);
    const end = worldToIso(WORLD_SIZE, y);
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
  }

  // Outer city boundary neon border
  const c1 = worldToIso(40, 40);
  const c2 = worldToIso(WORLD_SIZE - 40, 40);
  const c3 = worldToIso(WORLD_SIZE - 40, WORLD_SIZE - 40);
  const c4 = worldToIso(40, WORLD_SIZE - 40);
  ctx.strokeStyle = 'rgba(225, 29, 72, 0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(c1.x, c1.y);
  ctx.lineTo(c2.x, c2.y);
  ctx.lineTo(c3.x, c3.y);
  ctx.lineTo(c4.x, c4.y);
  ctx.closePath();
  ctx.stroke();
}

function drawParkArea(ctx: CanvasRenderingContext2D, park: ParkArea) {
  const { x, y, width: w, depth: d } = park;
  const p1 = worldToIso(x, y);
  const p2 = worldToIso(x + w, y);
  const p3 = worldToIso(x + w, y + d);
  const p4 = worldToIso(x, y + d);

  // Lush dark-emerald cyber turf
  ctx.fillStyle = '#0d1f17';
  ctx.strokeStyle = hexToRgba(park.accentColor, 0.4);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.lineTo(p3.x, p3.y);
  ctx.lineTo(p4.x, p4.y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Garden stone cross-walkways
  ctx.strokeStyle = 'rgba(214, 211, 209, 0.14)';
  ctx.lineWidth = 10;
  const h1 = worldToIso(x + 12, y + d * 0.5);
  const h2 = worldToIso(x + w - 12, y + d * 0.5);
  ctx.beginPath();
  ctx.moveTo(h1.x, h1.y);
  ctx.lineTo(h2.x, h2.y);
  ctx.stroke();

  const v1 = worldToIso(x + w * 0.5, y + 12);
  const v2 = worldToIso(x + w * 0.5, y + d - 12);
  ctx.beginPath();
  ctx.moveTo(v1.x, v1.y);
  ctx.lineTo(v2.x, v2.y);
  ctx.stroke();

  // Decorative glowing pond in Grand Park
  if (park.hasPond) {
    const pondC = worldToIso(x + w * 0.3, y + d * 0.32);
    ctx.save();
    ctx.translate(pondC.x, pondC.y);
    ctx.scale(1.414, 0.707);
    ctx.fillStyle = '#0a2b3d';
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

function drawWaterCanal(
  ctx: CanvasRenderingContext2D,
  canal: WaterCanal,
  time: number
) {
  const { x, y, width: w, depth: d } = canal;
  const p1 = worldToIso(x, y);
  const p2 = worldToIso(x + w, y);
  const p3 = worldToIso(x + w, y + d);
  const p4 = worldToIso(x, y + d);

  // Deep canal water
  ctx.fillStyle = '#092230';
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.lineTo(p3.x, p3.y);
  ctx.lineTo(p4.x, p4.y);
  ctx.closePath();
  ctx.fill();

  // Glowing cyan canal banks
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Animated shimmering water ripples
  ctx.save();
  ctx.strokeStyle = 'rgba(103, 232, 249, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([22, 28]);
  ctx.lineDashOffset = -time * 28;
  for (let offset = 18; offset < d - 12; offset += 22) {
    const a = worldToIso(x + 12, y + offset);
    const b = worldToIso(x + w - 12, y + offset);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawBridge(ctx: CanvasRenderingContext2D, bridge: Bridge) {
  const { x, y, width: w, depth: d, accentColor } = bridge;
  const zDeck = 7;

  // Under-bridge shadow on water
  const s1 = worldToIso(x, y, 0);
  const s2 = worldToIso(x + w, y, 0);
  const s3 = worldToIso(x + w, y + d, 0);
  const s4 = worldToIso(x, y + d, 0);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.moveTo(s1.x + 6, s1.y + 4);
  ctx.lineTo(s2.x + 6, s2.y + 4);
  ctx.lineTo(s3.x + 6, s3.y + 4);
  ctx.lineTo(s4.x + 6, s4.y + 4);
  ctx.closePath();
  ctx.fill();

  // Raised bridge deck
  const d1 = worldToIso(x, y, zDeck);
  const d2 = worldToIso(x + w, y, zDeck);
  const d3 = worldToIso(x + w, y + d, zDeck);
  const d4 = worldToIso(x, y + d, zDeck);

  ctx.fillStyle = '#272322';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(d1.x, d1.y);
  ctx.lineTo(d2.x, d2.y);
  ctx.lineTo(d3.x, d3.y);
  ctx.lineTo(d4.x, d4.y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glowing neon bridge parapets / handrails along left & right edges
  const rTop = 18;
  const drawRail = (rx1: number, ry1: number, rx2: number, ry2: number) => {
    const b1 = worldToIso(rx1, ry1, zDeck);
    const b2 = worldToIso(rx2, ry2, zDeck);
    const t1 = worldToIso(rx1, ry1, rTop);
    const t2 = worldToIso(rx2, ry2, rTop);

    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(t1.x, t1.y);
    ctx.lineTo(t2.x, t2.y);
    ctx.stroke();

    ctx.strokeStyle = '#52525b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(b1.x, b1.y);
    ctx.lineTo(t1.x, t1.y);
    ctx.moveTo(b2.x, b2.y);
    ctx.lineTo(t2.x, t2.y);
    ctx.stroke();
  };

  drawRail(x + 2, y, x + 2, y + d);
  drawRail(x + w - 2, y, x + w - 2, y + d);
}

function drawParkTree(
  ctx: CanvasRenderingContext2D,
  tree: ParkTree,
  cameraX: number,
  cameraY: number,
  width: number,
  height: number
) {
  const base = worldToIso(tree.x, tree.y, 0);
  if (!isIsoVisible(base.x, base.y, cameraX, cameraY, width, height, 120)) {
    return;
  }

  // Tree shadow
  ctx.save();
  ctx.translate(base.x + 6, base.y + 3);
  ctx.scale(1.414, 0.707);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
  ctx.beginPath();
  ctx.arc(0, 0, tree.radius * 0.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Trunk
  const trunkTop = worldToIso(tree.x, tree.y, tree.height * 0.45);
  ctx.strokeStyle = '#452b1f';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(base.x, base.y);
  ctx.lineTo(trunkTop.x, trunkTop.y);
  ctx.stroke();

  // Layered 2.5D canopy
  const mid = worldToIso(tree.x, tree.y, tree.height * 0.65);
  const top = worldToIso(tree.x, tree.y, tree.height * 0.95);

  ctx.fillStyle = tree.canopyColor;
  ctx.strokeStyle = hexToRgba(tree.accentColor, 0.55);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(mid.x, mid.y, tree.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#059669';
  ctx.beginPath();
  ctx.arc(top.x, top.y, tree.radius * 0.68, 0, Math.PI * 2);
  ctx.fill();
}

function drawIsoRoad(ctx: CanvasRenderingContext2D, road: RoadSegment) {
  const p1 = worldToIso(road.x, road.y);
  const p2 = worldToIso(road.x + road.width, road.y);
  const p3 = worldToIso(road.x + road.width, road.y + road.depth);
  const p4 = worldToIso(road.x, road.y + road.depth);

  // Asphalt surface
  ctx.fillStyle = '#1b1716';
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.lineTo(p3.x, p3.y);
  ctx.lineTo(p4.x, p4.y);
  ctx.closePath();
  ctx.fill();

  // Subtle curb border
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Dashed center line
  ctx.save();
  ctx.setLineDash([18, 16]);
  ctx.strokeStyle = 'rgba(225, 29, 72, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (road.orientation === 'horizontal') {
    const start = worldToIso(road.x, road.y + road.depth / 2);
    const end = worldToIso(road.x + road.width, road.y + road.depth / 2);
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
  } else {
    const start = worldToIso(road.x + road.width / 2, road.y);
    const end = worldToIso(road.x + road.width / 2, road.y + road.depth);
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
  }
  ctx.stroke();
  ctx.restore();
}

function drawParkingPad(
  ctx: CanvasRenderingContext2D,
  zone: ZoneDefinition,
  isActive: boolean,
  time: number
) {
  const pulse = 0.5 + 0.5 * Math.sin(time * 4);
  const center = worldToIso(zone.padX, zone.padY);
  const r = zone.padRadius;

  // Isometric ellipse approximation for pad
  ctx.save();
  ctx.translate(center.x, center.y);
  ctx.scale(1.414, 0.707);

  // Outer glow
  const grad = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.15);
  grad.addColorStop(0, `${zone.accentColor}${isActive ? '55' : '28'}`);
  grad.addColorStop(1, 'transparent');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2);
  ctx.fill();

  // Ring
  ctx.strokeStyle = zone.accentColor;
  ctx.lineWidth = isActive ? 4 : 2 + pulse * 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();

  // Floating Label
  ctx.font = '600 13px Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = isActive ? '#ffffff' : 'rgba(255,255,255,0.85)';
  ctx.fillText(zone.title.toUpperCase(), center.x, center.y + 4);
}

interface CachedBuildingSprite {
  canvas: HTMLCanvasElement;
  originX: number;
  originY: number;
}

const buildingSpriteCache = new Map<string, CachedBuildingSprite>();

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function getWindowFill(seed: number, accentColor: string): string {
  const r = seed % 100;
  if (r < 42) return 'rgba(10, 12, 16, 0.72)'; // unlit dark glass
  if (r < 68) return 'rgba(253, 224, 140, 0.58)'; // warm interior
  if (r < 85) return 'rgba(56, 189, 248, 0.42)'; // cool monitor glow
  return hexToRgba(accentColor, 0.58); // district neon accent
}

function buildBuildingSprite(b: BuildingBox): CachedBuildingSprite {
  const { x, y, width: w, depth: d, height: h } = b;

  const bTop = worldToIso(x, y, 0);
  const bRight = worldToIso(x + w, y, 0);
  const bBottom = worldToIso(x + w, y + d, 0);
  const bLeft = worldToIso(x, y + d, 0);

  const rTop = worldToIso(x, y, h);
  const rRight = worldToIso(x + w, y, h);
  const rBottom = worldToIso(x + w, y + d, h);
  const rLeft = worldToIso(x, y + d, h);

  const pad = 6;
  const minX = Math.floor(bLeft.x - pad);
  const maxX = Math.ceil(bRight.x + pad);
  const minY = Math.floor(rTop.y - pad);
  const maxY = Math.ceil(bBottom.y + pad);

  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, maxX - minX);
  canvas.height = Math.max(1, maxY - minY);
  const octx = canvas.getContext('2d')!;
  octx.translate(-minX, -minY);

  // Left visible face (x -> x+w at y+d)
  octx.fillStyle = b.leftColor;
  octx.beginPath();
  octx.moveTo(bLeft.x, bLeft.y);
  octx.lineTo(bBottom.x, bBottom.y);
  octx.lineTo(rBottom.x, rBottom.y);
  octx.lineTo(rLeft.x, rLeft.y);
  octx.closePath();
  octx.fill();

  // Procedural isometric windows on Left face
  const colStep = 24;
  const rowStep = 22;
  const winW = 12;
  const winH = 11;

  for (let wx = x + 16; wx <= x + w - 16 - winW; wx += colStep) {
    for (let wz = 18; wz <= h - 16 - winH; wz += rowStep) {
      const seed = hashSeed(`${b.id}:L:${wx}:${wz}`);
      const p1 = worldToIso(wx, y + d, wz);
      const p2 = worldToIso(wx + winW, y + d, wz);
      const p3 = worldToIso(wx + winW, y + d, wz + winH);
      const p4 = worldToIso(wx, y + d, wz + winH);

      octx.fillStyle = getWindowFill(seed, b.accentColor);
      octx.beginPath();
      octx.moveTo(p1.x, p1.y);
      octx.lineTo(p2.x, p2.y);
      octx.lineTo(p3.x, p3.y);
      octx.lineTo(p4.x, p4.y);
      octx.closePath();
      octx.fill();
    }
  }

  // Right visible face (y -> y+d at x+w)
  octx.fillStyle = b.rightColor;
  octx.beginPath();
  octx.moveTo(bBottom.x, bBottom.y);
  octx.lineTo(bRight.x, bRight.y);
  octx.lineTo(rRight.x, rRight.y);
  octx.lineTo(rBottom.x, rBottom.y);
  octx.closePath();
  octx.fill();

  // Procedural isometric windows on Right face
  for (let wy = y + 16; wy <= y + d - 16 - winW; wy += colStep) {
    for (let wz = 18; wz <= h - 16 - winH; wz += rowStep) {
      const seed = hashSeed(`${b.id}:R:${wy}:${wz}`);
      const p1 = worldToIso(x + w, wy, wz);
      const p2 = worldToIso(x + w, wy + winW, wz);
      const p3 = worldToIso(x + w, wy + winW, wz + winH);
      const p4 = worldToIso(x + w, wy, wz + winH);

      octx.fillStyle = getWindowFill(seed, b.accentColor);
      octx.beginPath();
      octx.moveTo(p1.x, p1.y);
      octx.lineTo(p2.x, p2.y);
      octx.lineTo(p3.x, p3.y);
      octx.lineTo(p4.x, p4.y);
      octx.closePath();
      octx.fill();
    }
  }

  // Roof face
  octx.fillStyle = b.topColor;
  octx.beginPath();
  octx.moveTo(rTop.x, rTop.y);
  octx.lineTo(rRight.x, rRight.y);
  octx.lineTo(rBottom.x, rBottom.y);
  octx.lineTo(rLeft.x, rLeft.y);
  octx.closePath();
  octx.fill();

  // Neon roof trim
  octx.strokeStyle = b.accentColor;
  octx.lineWidth = b.zoneId ? 2.5 : 1.2;
  octx.stroke();

  return { canvas, originX: minX, originY: minY };
}

function drawIsoBuilding(
  ctx: CanvasRenderingContext2D,
  b: BuildingBox,
  time: number
) {
  let sprite = buildingSpriteCache.get(b.id);
  if (!sprite) {
    sprite = buildBuildingSprite(b);
    buildingSpriteCache.set(b.id, sprite);
  }

  ctx.drawImage(sprite.canvas, sprite.originX, sprite.originY);

  // Glowing district sign on roof
  if (b.label) {
    const center = worldToIso(b.x + b.width * 0.5, b.y + b.depth * 0.5, b.height + 18);
    const bob = Math.sin(time * 2.5) * 4;
    ctx.save();
    ctx.font = '700 13px Roboto, sans-serif';
    ctx.textAlign = 'center';
    const textW = ctx.measureText(b.label).width + 20;

    ctx.fillStyle = 'rgba(15, 12, 11, 0.85)';
    ctx.strokeStyle = b.accentColor;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(center.x - textW / 2, center.y - 14 + bob, textW, 24, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.fillText(b.label, center.x, center.y + 3 + bob);
    ctx.restore();
  }
}

function drawIsoCar(ctx: CanvasRenderingContext2D, car: CarState) {
  const cos = Math.cos(car.angle);
  const sin = Math.sin(car.angle);

  const toWorld = (lx: number, ly: number) => ({
    x: car.x + lx * cos - ly * sin,
    y: car.y + lx * sin + ly * cos,
  });

  const pt = (lx: number, ly: number, z = 0) => {
    const w = toWorld(lx, ly);
    return worldToIso(w.x, w.y, z);
  };

  const drawPoly = (
    pts: { x: number; y: number }[],
    fill: string,
    stroke?: string,
    lineWidth = 1
  ) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.closePath();
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  };

  const drawWheel = (
    cx: number,
    cy: number,
    wLen: number,
    wWid: number,
    wH: number,
    steer = 0
  ) => {
    const sc = Math.cos(steer);
    const ss = Math.sin(steer);
    const wpt = (dx: number, dy: number, z: number) =>
      pt(cx + dx * sc - dy * ss, cy + dx * ss + dy * sc, z);

    // Tire shadow
    drawPoly(
      [
        wpt(-wLen, -wWid, 0),
        wpt(wLen, -wWid, 0),
        wpt(wLen, wWid, 0),
        wpt(-wLen, wWid, 0),
      ],
      'rgba(0, 0, 0, 0.5)'
    );

    // Tire sidewall/body
    drawPoly(
      [
        wpt(-wLen, -wWid, 2),
        wpt(wLen, -wWid, 2),
        wpt(wLen, wWid, 2),
        wpt(-wLen, wWid, 2),
      ],
      '#18181b'
    );

    // Tire top tread
    drawPoly(
      [
        wpt(-wLen, -wWid, wH),
        wpt(wLen, -wWid, wH),
        wpt(wLen, wWid, wH),
        wpt(-wLen, wWid, wH),
      ],
      '#27272a',
      '#e11d48',
      0.9
    );
  };

  // 1. Nosecone Headlight / Track Illumination Cone
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const noseL = pt(31, -4, 5);
  const noseR = pt(31, 4, 5);
  const beamL = pt(205, -42, 0);
  const beamR = pt(205, 42, 0);
  const beamGrad = ctx.createLinearGradient(
    (noseL.x + noseR.x) / 2,
    (noseL.y + noseR.y) / 2,
    (beamL.x + beamR.x) / 2,
    (beamL.y + beamR.y) / 2
  );
  beamGrad.addColorStop(0, 'rgba(255, 245, 210, 0.3)');
  beamGrad.addColorStop(1, 'rgba(255, 245, 210, 0)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(noseL.x, noseL.y);
  ctx.lineTo(beamL.x, beamL.y);
  ctx.lineTo(beamR.x, beamR.y);
  ctx.lineTo(noseR.x, noseR.y);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 2. Underbody Shadow
  drawPoly(
    [
      pt(-29, -12, 0),
      pt(12, -13, 0),
      pt(33, -4, 0),
      pt(33, 4, 0),
      pt(12, 13, 0),
      pt(-29, 12, 0),
    ],
    'rgba(0, 0, 0, 0.55)'
  );

  // 3. Carbon Floor & Suspension Wishbones
  drawPoly(
    [
      pt(-26, -12, 3),
      pt(8, -11, 3),
      pt(14, -5, 3),
      pt(14, 5, 3),
      pt(8, 11, 3),
      pt(-26, 12, 3),
    ],
    '#18181b',
    '#3f3f46',
    1
  );

  ctx.strokeStyle = '#52525b';
  ctx.lineWidth = 2;
  const wishbones: [number, number, number, number][] = [
    [16, -4, 18, -15],
    [16, 4, 18, 15],
    [-19, -5, -19, -15],
    [-19, 5, -19, 15],
  ];
  for (const [x1, y1, x2, y2] of wishbones) {
    const a = pt(x1, y1, 5);
    const b = pt(x2, y2, 5);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  // 4. Open Wheels (Rear wide slicks + Front steering slicks)
  drawWheel(-19, -15.5, 6.5, 4.2, 10, 0);
  drawWheel(-19, 15.5, 6.5, 4.2, 10, 0);
  drawWheel(18, -15, 5.5, 3.6, 9, car.steerAngle);
  drawWheel(18, 15, 5.5, 3.6, 9, car.steerAngle);

  // 5. Wide Sculpted Front Wing + Endplates
  drawPoly(
    [
      pt(26, -16, 4),
      pt(32, -14, 4),
      pt(35, 0, 4),
      pt(32, 14, 4),
      pt(26, 16, 4),
    ],
    '#18181b',
    '#e11d48',
    1.2
  );
  // Front wing endplates
  drawPoly(
    [pt(25, -16.5, 3), pt(32, -16.5, 3), pt(32, -15, 7), pt(25, -15, 7)],
    '#e11d48'
  );
  drawPoly(
    [pt(25, 16.5, 3), pt(32, 16.5, 3), pt(32, 15, 7), pt(25, 15, 7)],
    '#e11d48'
  );

  // 6. Main F1 Monocoque & Sidepods
  const bodyColor = car.isBoosting ? '#fb7185' : '#e11d48';
  // Lower sidepod skirt
  drawPoly(
    [
      pt(-24, -10.5, 4),
      pt(8, -10, 4),
      pt(12, -4.5, 4),
      pt(32, -2.5, 4),
      pt(32, 2.5, 4),
      pt(12, 4.5, 4),
      pt(8, 10, 4),
      pt(-24, 10.5, 4),
    ],
    '#881337'
  );
  // Upper sculpted livery body
  drawPoly(
    [
      pt(-24, -9.5, 9),
      pt(7, -9.5, 9),
      pt(12, -4, 9),
      pt(33, -2, 6.5),
      pt(33, 2, 6.5),
      pt(12, 4, 9),
      pt(7, 9.5, 9),
      pt(-24, 9.5, 9),
    ],
    bodyColor,
    '#fda4af',
    1.2
  );

  // Racing center stripe
  drawPoly(
    [
      pt(10, -1.3, 9.5),
      pt(32, -0.9, 6.8),
      pt(32, 0.9, 6.8),
      pt(10, 1.3, 9.5),
    ],
    '#f8fafc'
  );

  // 7. Open Cockpit, Driver Helmet & Halo
  drawPoly(
    [pt(-5, -4, 9.5), pt(7, -3.5, 9.5), pt(7, 3.5, 9.5), pt(-5, 4, 9.5)],
    '#09090b'
  );

  // Driver Helmet
  const helmet = pt(0, 0, 12.5);
  ctx.fillStyle = '#f8fafc';
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(helmet.x, helmet.y, 4.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Helmet Visor
  const visor = pt(2.2, 0, 12.5);
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(visor.x, visor.y, 2.2, 0, Math.PI * 2);
  ctx.fill();

  // Halo Safety Bar
  const hCenter = pt(7.5, 0, 13);
  const hLeft = pt(-3, -3.8, 12);
  const hRight = pt(-3, 3.8, 12);
  ctx.strokeStyle = '#27272a';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(hLeft.x, hLeft.y);
  ctx.lineTo(hCenter.x, hCenter.y);
  ctx.lineTo(hRight.x, hRight.y);
  ctx.stroke();

  // 8. Airbox & Engine Cover Shark Fin
  drawPoly(
    [pt(-23, -2, 11), pt(-4, -2.5, 14), pt(-4, 2.5, 14), pt(-23, 2, 11)],
    '#be123c',
    '#fda4af',
    0.9
  );

  // 9. Wide Rear Wing + Endplates + F1 Rain/Brake Light
  drawPoly(
    [pt(-30, -14, 15), pt(-24, -14, 15), pt(-24, 14, 15), pt(-30, 14, 15)],
    '#18181b',
    bodyColor,
    1.3
  );
  // Rear wing endplates
  drawPoly(
    [pt(-30, -14.5, 8), pt(-24, -14.5, 8), pt(-24, -13.5, 16), pt(-30, -13.5, 16)],
    bodyColor
  );
  drawPoly(
    [pt(-30, 14.5, 8), pt(-24, 14.5, 8), pt(-24, 13.5, 16), pt(-30, 13.5, 16)],
    bodyColor
  );

  // F1 Center Rain / Brake Light
  const rainLight = pt(-27, 0, 8.5);
  ctx.fillStyle = car.isBraking ? '#ff2e2e' : '#991b1b';
  ctx.beginPath();
  ctx.arc(rainLight.x, rainLight.y, car.isBraking ? 4 : 2.4, 0, Math.PI * 2);
  ctx.fill();

  // ERS / DRS Boost Flame
  if (car.isBoosting) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const ex = pt(-34, 0, 7);
    const flameGrad = ctx.createRadialGradient(ex.x, ex.y, 1, ex.x, ex.y, 14);
    flameGrad.addColorStop(0, 'rgba(56, 189, 248, 0.95)');
    flameGrad.addColorStop(0.5, 'rgba(251, 113, 133, 0.6)');
    flameGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = flameGrad;
    ctx.beginPath();
    ctx.arc(ex.x, ex.y, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
