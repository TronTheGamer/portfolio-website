import {
  BuildingBox,
  CarState,
  Particle,
  RoadSegment,
  SkidMark,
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
  activeZone: ZoneDefinition | null;
  particles: Particle[];
  skidMarks: SkidMark[];
  time: number;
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

  // 4. Skid Marks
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

  // 5. Glowing Parking Pads
  for (const zone of zones) {
    const isActive = activeZone?.id === zone.id;
    drawParkingPad(ctx, zone, isActive, time);
  }

  // 6. Depth-sort 2.5D Buildings + Car by isometric depth (x + y)
  type Drawable =
    | { kind: 'building'; depth: number; building: BuildingBox }
    | { kind: 'car'; depth: number };

  const drawables: Drawable[] = buildings.map((b) => ({
    kind: 'building',
    depth: b.x + b.width * 0.5 + (b.y + b.depth * 0.5),
    building: b,
  }));

  drawables.push({
    kind: 'car',
    depth: car.x + car.y,
  });

  drawables.sort((a, b) => a.depth - b.depth);

  for (const item of drawables) {
    if (item.kind === 'building') {
      drawIsoBuilding(ctx, item.building, time);
    } else {
      drawIsoCar(ctx, car);
    }
  }

  // 7. Particles (Boost Sparks & Exhaust)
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

function drawIsoBuilding(
  ctx: CanvasRenderingContext2D,
  b: BuildingBox,
  time: number
) {
  const { x, y, width: w, depth: d, height: h } = b;

  // Base corners
  const bTop = worldToIso(x, y, 0);
  const bRight = worldToIso(x + w, y, 0);
  const bBottom = worldToIso(x + w, y + d, 0);
  const bLeft = worldToIso(x, y + d, 0);

  // Roof corners
  const rTop = worldToIso(x, y, h);
  const rRight = worldToIso(x + w, y, h);
  const rBottom = worldToIso(x + w, y + d, h);
  const rLeft = worldToIso(x, y + d, h);

  // Left visible face (x -> x+w at y+d)
  ctx.fillStyle = b.leftColor;
  ctx.beginPath();
  ctx.moveTo(bLeft.x, bLeft.y);
  ctx.lineTo(bBottom.x, bBottom.y);
  ctx.lineTo(rBottom.x, rBottom.y);
  ctx.lineTo(rLeft.x, rLeft.y);
  ctx.closePath();
  ctx.fill();

  // Right visible face (y -> y+d at x+w)
  ctx.fillStyle = b.rightColor;
  ctx.beginPath();
  ctx.moveTo(bBottom.x, bBottom.y);
  ctx.lineTo(bRight.x, bRight.y);
  ctx.lineTo(rRight.x, rRight.y);
  ctx.lineTo(rBottom.x, rBottom.y);
  ctx.closePath();
  ctx.fill();

  // Roof face
  ctx.fillStyle = b.topColor;
  ctx.beginPath();
  ctx.moveTo(rTop.x, rTop.y);
  ctx.lineTo(rRight.x, rRight.y);
  ctx.lineTo(rBottom.x, rBottom.y);
  ctx.lineTo(rLeft.x, rLeft.y);
  ctx.closePath();
  ctx.fill();

  // Neon roof trim
  ctx.strokeStyle = b.accentColor;
  ctx.lineWidth = b.zoneId ? 2.5 : 1.2;
  ctx.stroke();

  // Glowing district sign on roof
  if (b.label) {
    const center = worldToIso(x + w * 0.5, y + d * 0.5, h + 18);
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
