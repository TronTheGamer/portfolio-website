import {
  BuildingBox,
  CarState,
  Particle,
  RoadSegment,
  SkidMark,
  StreetLight,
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

  // 3. Asphalt Roads & Neon Lane Markings
  for (const road of roads) {
    drawIsoRoad(ctx, road);
  }

  // 4. Street Light Ground Pools (before car & buildings)
  for (const light of streetLights) {
    drawStreetLightPool(ctx, light, cameraX, cameraY, width, height, time);
  }

  // 5. Skid Marks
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

  // 6. Glowing Parking Pads
  for (const zone of zones) {
    const isActive = activeZone?.id === zone.id;
    drawParkingPad(ctx, zone, isActive, time);
  }

  // 7. Depth-sort 2.5D Buildings + Street Light Poles + Car by isometric depth (x + y)
  type Drawable =
    | { kind: 'building'; depth: number; building: BuildingBox }
    | { kind: 'light'; depth: number; light: StreetLight }
    | { kind: 'car'; depth: number };

  const drawables: Drawable[] = [
    ...buildings.map((b) => ({
      kind: 'building' as const,
      depth: b.x + b.width * 0.5 + (b.y + b.depth * 0.5),
      building: b,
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
  const len = 24;
  const wid = 13;
  const cos = Math.cos(car.angle);
  const sin = Math.sin(car.angle);

  const toWorld = (lx: number, ly: number) => ({
    x: car.x + lx * cos - ly * sin,
    y: car.y + lx * sin + ly * cos,
  });

  // Headlight cones (additive glow)
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const fl = worldToIso(toWorld(len, -wid * 0.6).x, toWorld(len, -wid * 0.6).y, 6);
  const fr = worldToIso(toWorld(len, wid * 0.6).x, toWorld(len, wid * 0.6).y, 6);
  const beamL = worldToIso(toWorld(len + 170, -wid * 3.5).x, toWorld(len + 170, -wid * 3.5).y, 0);
  const beamR = worldToIso(toWorld(len + 170, wid * 3.5).x, toWorld(len + 170, wid * 3.5).y, 0);

  const beamGrad = ctx.createLinearGradient(
    (fl.x + fr.x) / 2,
    (fl.y + fr.y) / 2,
    (beamL.x + beamR.x) / 2,
    (beamL.y + beamR.y) / 2
  );
  beamGrad.addColorStop(0, 'rgba(255, 245, 210, 0.28)');
  beamGrad.addColorStop(1, 'rgba(255, 245, 210, 0)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(fl.x, fl.y);
  ctx.lineTo(beamL.x, beamL.y);
  ctx.lineTo(beamR.x, beamR.y);
  ctx.lineTo(fr.x, fr.y);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Car shadow
  const s1 = worldToIso(toWorld(-len, -wid).x, toWorld(-len, -wid).y, 0);
  const s2 = worldToIso(toWorld(len, -wid).x, toWorld(len, -wid).y, 0);
  const s3 = worldToIso(toWorld(len, wid).x, toWorld(len, wid).y, 0);
  const s4 = worldToIso(toWorld(-len, wid).x, toWorld(-len, wid).y, 0);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.beginPath();
  ctx.moveTo(s1.x, s1.y + 4);
  ctx.lineTo(s2.x, s2.y + 4);
  ctx.lineTo(s3.x, s3.y + 4);
  ctx.lineTo(s4.x, s4.y + 4);
  ctx.closePath();
  ctx.fill();

  // Car chassis (elevated)
  const c1 = worldToIso(toWorld(-len, -wid).x, toWorld(-len, -wid).y, 10);
  const c2 = worldToIso(toWorld(len, -wid).x, toWorld(len, -wid).y, 10);
  const c3 = worldToIso(toWorld(len, wid).x, toWorld(len, wid).y, 10);
  const c4 = worldToIso(toWorld(-len, wid).x, toWorld(-len, wid).y, 10);

  // Lower skirt
  ctx.fillStyle = '#881337';
  ctx.beginPath();
  ctx.moveTo(s1.x, s1.y);
  ctx.lineTo(s2.x, s2.y);
  ctx.lineTo(s3.x, s3.y);
  ctx.lineTo(s4.x, s4.y);
  ctx.closePath();
  ctx.fill();

  // Main body top
  ctx.fillStyle = car.isBoosting ? '#fb7185' : '#e11d48';
  ctx.strokeStyle = '#fda4af';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(c1.x, c1.y);
  ctx.lineTo(c2.x, c2.y);
  ctx.lineTo(c3.x, c3.y);
  ctx.lineTo(c4.x, c4.y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cabin / Windshield
  const w1 = worldToIso(toWorld(-10, -wid * 0.65).x, toWorld(-10, -wid * 0.65).y, 17);
  const w2 = worldToIso(toWorld(8, -wid * 0.65).x, toWorld(8, -wid * 0.65).y, 17);
  const w3 = worldToIso(toWorld(8, wid * 0.65).x, toWorld(8, wid * 0.65).y, 17);
  const w4 = worldToIso(toWorld(-10, wid * 0.65).x, toWorld(-10, wid * 0.65).y, 17);

  ctx.fillStyle = '#18181b';
  ctx.beginPath();
  ctx.moveTo(w1.x, w1.y);
  ctx.lineTo(w2.x, w2.y);
  ctx.lineTo(w3.x, w3.y);
  ctx.lineTo(w4.x, w4.y);
  ctx.closePath();
  ctx.fill();

  // Taillights
  const tl = worldToIso(toWorld(-len, -wid * 0.6).x, toWorld(-len, -wid * 0.6).y, 9);
  const tr = worldToIso(toWorld(-len, wid * 0.6).x, toWorld(-len, wid * 0.6).y, 9);
  ctx.fillStyle = car.isBraking ? '#ff2e2e' : '#991b1b';
  ctx.beginPath();
  ctx.arc(tl.x, tl.y, car.isBraking ? 4 : 2.5, 0, Math.PI * 2);
  ctx.arc(tr.x, tr.y, car.isBraking ? 4 : 2.5, 0, Math.PI * 2);
  ctx.fill();
}
