import { BuildingBox, CarState, InputState, ZoneDefinition } from './types';
import { WORLD_SIZE } from './worldConfig';

const MAX_SPEED = 430;
const BOOST_MAX_SPEED = 620;
const REVERSE_MAX_SPEED = -200;
const ACCELERATION = 520;
const BOOST_ACCELERATION = 860;
const BRAKE_DECEL = 680;
const FRICTION = 260;
const TURN_RATE = 3.1; // rad/s at optimal speed

export function updateCarPhysics(
  car: CarState,
  input: InputState,
  buildings: BuildingBox[],
  dt: number
): CarState {
  const clampedDt = Math.min(dt, 0.05);
  let { x, y, angle, speed, steerAngle } = car;
  const isBoosting = input.boost && input.up;
  const isBraking = input.down && speed > 15;

  const targetMaxSpeed = isBoosting ? BOOST_MAX_SPEED : MAX_SPEED;
  const accel = isBoosting ? BOOST_ACCELERATION : ACCELERATION;

  // Acceleration & Braking
  if (input.up) {
    speed += accel * clampedDt;
  } else if (input.down) {
    if (speed > 0) {
      speed -= BRAKE_DECEL * clampedDt;
    } else {
      speed -= accel * 0.65 * clampedDt;
    }
  } else {
    // Natural rolling friction
    if (Math.abs(speed) <= FRICTION * clampedDt) {
      speed = 0;
    } else {
      speed -= Math.sign(speed) * FRICTION * clampedDt;
    }
  }

  speed = Math.max(REVERSE_MAX_SPEED, Math.min(targetMaxSpeed, speed));

  // Steering (only turns when moving)
  const steerInput = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  steerAngle = steerInput * 0.45;

  if (Math.abs(speed) > 8) {
    const speedFactor = Math.min(1, Math.abs(speed) / 140);
    const reverseSign = speed >= 0 ? 1 : -1;
    angle += steerInput * TURN_RATE * speedFactor * reverseSign * clampedDt;
  }

  // Proposed position
  const nextX = x + Math.cos(angle) * speed * clampedDt;
  const nextY = y + Math.sin(angle) * speed * clampedDt;

  // World bounds clamping
  const margin = 80;
  let resolvedX = Math.max(margin, Math.min(WORLD_SIZE - margin, nextX));
  let resolvedY = Math.max(margin, Math.min(WORLD_SIZE - margin, nextY));

  if (resolvedX !== nextX || resolvedY !== nextY) {
    speed *= 0.6;
  }

  // Circle vs AABB collision with smooth wall-sliding
  for (const b of buildings) {
    const closestX = Math.max(b.x, Math.min(resolvedX, b.x + b.width));
    const closestY = Math.max(b.y, Math.min(resolvedY, b.y + b.depth));
    const dx = resolvedX - closestX;
    const dy = resolvedY - closestY;
    const distSq = dx * dx + dy * dy;

    if (distSq < car.radius * car.radius) {
      const dist = Math.sqrt(distSq) || 0.001;
      const overlap = car.radius - dist;
      resolvedX += (dx / dist) * overlap;
      resolvedY += (dy / dist) * overlap;
      speed *= 0.75;
    }
  }

  return {
    ...car,
    x: resolvedX,
    y: resolvedY,
    angle,
    speed,
    steerAngle,
    isBraking,
    isBoosting,
  };
}

export function getNearestZone(
  car: CarState,
  zones: ZoneDefinition[]
): ZoneDefinition | null {
  for (const zone of zones) {
    const dx = car.x - zone.padX;
    const dy = car.y - zone.padY;
    if (dx * dx + dy * dy <= zone.padRadius * zone.padRadius) {
      return zone;
    }
  }
  return null;
}
