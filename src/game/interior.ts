import {
  achievements,
  educationItems,
  EducationItem,
  experienceItems,
  ExperienceItem,
  profileData,
  projects,
  ProjectItem,
  skillGroups,
} from '@/data/portfolio';
import { InputState, worldToIso, ZoneDefinition } from './types';

export type InteriorItem =
  | { kind: 'profile' }
  | { kind: 'skills' }
  | { kind: 'achievements' }
  | { kind: 'education'; education: EducationItem }
  | { kind: 'experience'; experience: ExperienceItem }
  | { kind: 'project'; project: ProjectItem };

export interface PodStand {
  id: string;
  x: number;
  y: number;
  radius: number;
  label: string;
  subtitle: string;
  color: string;
  badge: string;
  item: InteriorItem;
}

export interface InteriorRoom {
  zone: ZoneDefinition;
  width: number;
  depth: number;
  exitX: number;
  exitY: number;
  exitRadius: number;
  pods: PodStand[];
}

export interface PlayerState {
  x: number;
  y: number;
  angle: number;
  speed: number;
  walkPhase: number;
  radius: number;
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16) || 255;
  const g = parseInt(clean.substring(2, 4), 16) || 200;
  const b = parseInt(clean.substring(4, 6), 16) || 120;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function buildInteriorRoom(zone: ZoneDefinition): InteriorRoom {
  const rawPods: Omit<PodStand, 'x' | 'y'>[] = [];

  if (zone.id === 'home') {
    rawPods.push(
      {
        id: 'pod-profile',
        radius: 34,
        label: 'Profile & Bio',
        subtitle: profileData.name,
        color: zone.accentColor,
        badge: '01',
        item: { kind: 'profile' },
      },
      {
        id: 'pod-skills',
        radius: 34,
        label: 'Technical Skills',
        subtitle: `${skillGroups.length} Skill Domains`,
        color: '#38bdf8',
        badge: '02',
        item: { kind: 'skills' },
      },
      {
        id: 'pod-achievements',
        radius: 34,
        label: 'Achievements',
        subtitle: `${achievements.length} Honors & Certs`,
        color: '#fbbf24',
        badge: '03',
        item: { kind: 'achievements' },
      }
    );
  } else if (zone.id === 'education') {
    educationItems.forEach((edu, idx) => {
      rawPods.push({
        id: `pod-edu-${edu.id}`,
        radius: 36,
        label: edu.college,
        subtitle: `CGPA ${edu.cgpa}`,
        color: zone.accentColor,
        badge: `0${idx + 1}`,
        item: { kind: 'education', education: edu },
      });
    });
  } else if (zone.id === 'experience') {
    experienceItems.forEach((exp, idx) => {
      rawPods.push({
        id: `pod-exp-${exp.id}`,
        radius: 34,
        label: exp.company.replace(/ Pvt\. Ltd\.| \(Remote\)/g, ''),
        subtitle: exp.role,
        color: zone.accentColor,
        badge: `0${idx + 1}`,
        item: { kind: 'experience', experience: exp },
      });
    });
  } else if (zone.id === 'projects') {
    projects.forEach((proj, idx) => {
      rawPods.push({
        id: `pod-proj-${proj.id}`,
        radius: 32,
        label: proj.title.replace(' [On-going]', ''),
        subtitle: proj.techStack.slice(0, 2).join(' • '),
        color: zone.accentColor,
        badge: `0${idx + 1}`,
        item: { kind: 'project', project: proj },
      });
    });
  }

  const count = rawPods.length;
  const cols = count <= 3 ? count : count <= 4 ? 2 : 4;
  const rows = Math.ceil(count / cols);

  const spacingX = 190;
  const spacingY = 195;
  const width = Math.max(660, cols * spacingX + 200);
  const depth = Math.max(620, rows * spacingY + 260);

  const startX = (width - (cols - 1) * spacingX) / 2;
  const startY = 180;

  const pods: PodStand[] = rawPods.map((p, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    return {
      ...p,
      x: startX + col * spacingX,
      y: startY + row * spacingY,
    };
  });

  return {
    zone,
    width,
    depth,
    exitX: width / 2,
    exitY: depth - 70,
    exitRadius: 56,
    pods,
  };
}

export function createInitialPlayer(room: InteriorRoom): PlayerState {
  return {
    x: room.exitX,
    y: room.exitY - 75,
    angle: -Math.PI / 2,
    speed: 0,
    walkPhase: 0,
    radius: 16,
  };
}

export function updatePlayerPhysics(
  player: PlayerState,
  input: InputState,
  room: InteriorRoom,
  dt: number
): PlayerState {
  const clampedDt = Math.min(dt, 0.05);

  // Convert directional inputs into isometric screen-intuitive movement:
  // Up (W/Up) -> (-x, -y) in world (up on screen)
  // Down (S/Down) -> (+x, +y) in world (down on screen)
  // Left (A/Left) -> (-x, +y) in world (left on screen)
  // Right (D/Right) -> (+x, -y) in world (right on screen)
  let screenX = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  let screenY = (input.down ? 1 : 0) - (input.up ? 1 : 0);

  let vx = 0;
  let vy = 0;
  let angle = player.angle;
  let speed = 0;
  let walkPhase = player.walkPhase;

  if (screenX !== 0 || screenY !== 0) {
    const wx = screenX + screenY;
    const wy = screenY - screenX;
    const len = Math.hypot(wx, wy) || 1;
    const moveSpeed = input.boost ? 310 : 210;
    vx = (wx / len) * moveSpeed;
    vy = (wy / len) * moveSpeed;
    speed = moveSpeed;
    angle = Math.atan2(vy, vx);
    walkPhase += clampedDt * (input.boost ? 14 : 10);
  }

  let nextX = player.x + vx * clampedDt;
  let nextY = player.y + vy * clampedDt;

  // Room wall bounds
  const margin = 42;
  nextX = Math.max(margin, Math.min(room.width - margin, nextX));
  nextY = Math.max(margin, Math.min(room.depth - margin, nextY));

  // Pod stand circle-vs-circle collision
  for (const pod of room.pods) {
    const dx = nextX - pod.x;
    const dy = nextY - pod.y;
    const minDist = player.radius + pod.radius * 0.65;
    const distSq = dx * dx + dy * dy;
    if (distSq < minDist * minDist) {
      const dist = Math.sqrt(distSq) || 0.001;
      const push = minDist - dist;
      nextX += (dx / dist) * push;
      nextY += (dy / dist) * push;
    }
  }

  return {
    ...player,
    x: nextX,
    y: nextY,
    angle,
    speed,
    walkPhase,
  };
}

export function getNearestPod(
  player: PlayerState,
  room: InteriorRoom
): PodStand | null {
  let closest: PodStand | null = null;
  let minDist = 76;
  for (const pod of room.pods) {
    const d = Math.hypot(player.x - pod.x, player.y - pod.y);
    if (d <= minDist) {
      minDist = d;
      closest = pod;
    }
  }
  return closest;
}

export function isPlayerAtExit(
  player: PlayerState,
  room: InteriorRoom
): boolean {
  return (
    Math.hypot(player.x - room.exitX, player.y - room.exitY) <= room.exitRadius
  );
}

export function renderInterior(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cameraX: number,
  cameraY: number,
  room: InteriorRoom,
  player: PlayerState,
  activePod: PodStand | null,
  atExit: boolean,
  time: number
) {
  ctx.fillStyle = '#0b0908';
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.translate(width / 2 - cameraX, height / 2 - cameraY);

  const accent = room.zone.accentColor;

  // 1. Isometric Room Floor
  const f0 = worldToIso(0, 0);
  const f1 = worldToIso(room.width, 0);
  const f2 = worldToIso(room.width, room.depth);
  const f3 = worldToIso(0, room.depth);

  ctx.fillStyle = '#171312';
  ctx.beginPath();
  ctx.moveTo(f0.x, f0.y);
  ctx.lineTo(f1.x, f1.y);
  ctx.lineTo(f2.x, f2.y);
  ctx.lineTo(f3.x, f3.y);
  ctx.closePath();
  ctx.fill();

  // Floor tile grid
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.lineWidth = 1;
  const tile = 64;
  for (let x = tile; x < room.width; x += tile) {
    const a = worldToIso(x, 0);
    const b = worldToIso(x, room.depth);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  for (let y = tile; y < room.depth; y += tile) {
    const a = worldToIso(0, y);
    const b = worldToIso(room.width, y);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  // 2. Back Walls (x=0 and y=0)
  const wallH = 120;
  const w0 = worldToIso(0, 0, wallH);
  const w1 = worldToIso(room.width, 0, wallH);
  const w3 = worldToIso(0, room.depth, wallH);

  // Back-Right wall (y = 0)
  ctx.fillStyle = '#201a18';
  ctx.beginPath();
  ctx.moveTo(f0.x, f0.y);
  ctx.lineTo(f1.x, f1.y);
  ctx.lineTo(w1.x, w1.y);
  ctx.lineTo(w0.x, w0.y);
  ctx.closePath();
  ctx.fill();

  // Back-Left wall (x = 0)
  ctx.fillStyle = '#261f1c';
  ctx.beginPath();
  ctx.moveTo(f0.x, f0.y);
  ctx.lineTo(f3.x, f3.y);
  ctx.lineTo(w3.x, w3.y);
  ctx.lineTo(w0.x, w0.y);
  ctx.closePath();
  ctx.fill();

  // Neon wall trim strip
  const t0 = worldToIso(0, 0, 22);
  const t1 = worldToIso(room.width, 0, 22);
  const t3 = worldToIso(0, room.depth, 22);
  ctx.strokeStyle = hexToRgba(accent, 0.75);
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(t3.x, t3.y);
  ctx.lineTo(t0.x, t0.y);
  ctx.lineTo(t1.x, t1.y);
  ctx.stroke();

  // 3. Exit Door Mat
  const exitIso = worldToIso(room.exitX, room.exitY);
  ctx.save();
  ctx.translate(exitIso.x, exitIso.y);
  ctx.scale(1.414, 0.707);
  ctx.fillStyle = atExit ? 'rgba(225, 29, 72, 0.35)' : 'rgba(225, 29, 72, 0.16)';
  ctx.strokeStyle = atExit ? '#ffffff' : '#e11d48';
  ctx.lineWidth = atExit ? 3 : 2;
  ctx.beginPath();
  ctx.arc(0, 0, room.exitRadius * 0.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.font = '700 12px Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = atExit ? '#ffffff' : '#fda4af';
  ctx.fillText('EXIT TO CITY', exitIso.x, exitIso.y + 4);

  // 4. Depth-sort Pod Stands and Playable Person
  type Drawable =
    | { kind: 'pod'; depth: number; pod: PodStand }
    | { kind: 'player'; depth: number };

  const drawables: Drawable[] = [
    ...room.pods.map((pod) => ({
      kind: 'pod' as const,
      depth: pod.x + pod.y,
      pod,
    })),
    {
      kind: 'player' as const,
      depth: player.x + player.y,
    },
  ];

  drawables.sort((a, b) => a.depth - b.depth);

  for (const d of drawables) {
    if (d.kind === 'pod') {
      drawPodStand(ctx, d.pod, activePod?.id === d.pod.id, time);
    } else {
      drawPlayablePerson(ctx, player);
    }
  }

  ctx.restore();
}

function drawPodStand(
  ctx: CanvasRenderingContext2D,
  pod: PodStand,
  isActive: boolean,
  time: number
) {
  const base = worldToIso(pod.x, pod.y, 0);
  const top = worldToIso(pod.x, pod.y, 30);
  const holo = worldToIso(pod.x, pod.y, 58 + Math.sin(time * 3 + pod.x) * 5);

  // Floor interaction ring
  ctx.save();
  ctx.translate(base.x, base.y);
  ctx.scale(1.414, 0.707);
  ctx.fillStyle = hexToRgba(pod.color, isActive ? 0.28 : 0.1);
  ctx.strokeStyle = isActive ? '#ffffff' : hexToRgba(pod.color, 0.7);
  ctx.lineWidth = isActive ? 3 : 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, pod.radius * 1.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Pedestal base
  ctx.fillStyle = '#272220';
  ctx.beginPath();
  ctx.arc(0, 0, pod.radius * 0.65, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Pedestal column
  ctx.fillStyle = '#1f1b19';
  ctx.strokeStyle = pod.color;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(base.x - 16, top.y, 32, base.y - top.y, 6);
  ctx.fill();
  ctx.stroke();

  // Pedestal top cap
  ctx.save();
  ctx.translate(top.x, top.y);
  ctx.scale(1.414, 0.707);
  ctx.fillStyle = hexToRgba(pod.color, 0.85);
  ctx.beginPath();
  ctx.arc(0, 0, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Holographic light beam
  const beam = ctx.createLinearGradient(top.x, top.y, holo.x, holo.y - 16);
  beam.addColorStop(0, hexToRgba(pod.color, 0.35));
  beam.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(top.x - 14, top.y);
  ctx.lineTo(top.x + 14, top.y);
  ctx.lineTo(holo.x + 20, holo.y - 12);
  ctx.lineTo(holo.x - 20, holo.y - 12);
  ctx.closePath();
  ctx.fill();

  // Floating Holo Badge
  ctx.save();
  ctx.fillStyle = isActive ? pod.color : '#161210';
  ctx.strokeStyle = pod.color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(holo.x, holo.y, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.font = '700 11px Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(pod.badge, holo.x, holo.y + 4);

  // Label pill below pedestal
  ctx.font = '600 12px Roboto, sans-serif';
  const label = pod.label.length > 24 ? `${pod.label.slice(0, 22)}…` : pod.label;
  const tw = ctx.measureText(label).width + 16;
  ctx.fillStyle = 'rgba(15, 12, 11, 0.88)';
  ctx.strokeStyle = isActive ? '#ffffff' : hexToRgba(pod.color, 0.65);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(base.x - tw / 2, base.y + 14, tw, 22, 5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.fillText(label, base.x, base.y + 29);
  ctx.restore();
}

function drawPlayablePerson(ctx: CanvasRenderingContext2D, player: PlayerState) {
  const ground = worldToIso(player.x, player.y, 0);
  const swing = player.speed > 5 ? Math.sin(player.walkPhase) * 6 : 0;
  const bob = player.speed > 5 ? Math.abs(Math.cos(player.walkPhase)) * 3 : 0;

  // Ground shadow
  ctx.save();
  ctx.translate(ground.x, ground.y + 2);
  ctx.scale(1.414, 0.707);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Legs
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(ground.x - 4, ground.y - 14 - bob);
  ctx.lineTo(ground.x - 4 - swing * 0.4, ground.y - 1);
  ctx.moveTo(ground.x + 4, ground.y - 14 - bob);
  ctx.lineTo(ground.x + 4 + swing * 0.4, ground.y - 1);
  ctx.stroke();

  // Torso (Crimson cyber jacket)
  ctx.fillStyle = '#e11d48';
  ctx.strokeStyle = '#fda4af';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(ground.x - 8, ground.y - 32 - bob, 16, 19, 5);
  ctx.fill();
  ctx.stroke();

  // Arms
  ctx.strokeStyle = '#be123c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(ground.x - 9, ground.y - 29 - bob);
  ctx.lineTo(ground.x - 11 + swing * 0.45, ground.y - 17 - bob);
  ctx.moveTo(ground.x + 9, ground.y - 29 - bob);
  ctx.lineTo(ground.x + 11 - swing * 0.45, ground.y - 17 - bob);
  ctx.stroke();

  // Head
  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  ctx.arc(ground.x, ground.y - 39 - bob, 7.5, 0, Math.PI * 2);
  ctx.fill();

  // Visor / Hair facing direction
  const isoDir = worldToIso(Math.cos(player.angle), Math.sin(player.angle), 0);
  const dirLen = Math.hypot(isoDir.x, isoDir.y) || 1;
  const vx = (isoDir.x / dirLen) * 3.5;
  const vy = (isoDir.y / dirLen) * 2.5;
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(ground.x + vx, ground.y - 39 - bob + vy, 3.5, 0, Math.PI * 2);
  ctx.fill();
}
