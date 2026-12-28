"use client";

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CarState,
  InputState,
  Particle,
  SkidMark,
  ZoneDefinition,
  ZoneId,
  worldToIso,
} from '@/game/types';
import {
  ALL_BUILDINGS,
  BRIDGES,
  CANALS,
  CAR_SPAWN,
  PARKS,
  ROADS,
  STREET_LIGHTS,
  ZONES,
} from '@/game/worldConfig';
import { getNearestZone, updateCarPhysics } from '@/game/physics';
import { renderWorld } from '@/game/renderer';
import {
  buildInteriorRoom,
  createInitialPlayer,
  getNearestPod,
  InteriorRoom,
  isPlayerAtExit,
  PlayerState,
  PodStand,
  renderInterior,
  updatePlayerPhysics,
} from '@/game/interior';
import { GamepadTracker } from '@/game/gamepad';
import GameHUD from './GameHUD';
import ItemDetailModal from './ItemDetailModal';

function createInitialCar(): CarState {
  return {
    x: CAR_SPAWN.x,
    y: CAR_SPAWN.y,
    angle: CAR_SPAWN.angle,
    speed: 0,
    steerAngle: 0,
    isBraking: false,
    isBoosting: false,
    radius: 20,
  };
}

export default function CarGameExperience() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const carRef = useRef<CarState>(createInitialCar());
  const inputRef = useRef<InputState>({
    up: false,
    down: false,
    left: false,
    right: false,
    boost: false,
  });
  const particlesRef = useRef<Particle[]>([]);
  const skidMarksRef = useRef<SkidMark[]>([]);
  const cameraRef = useRef<{ x: number; y: number } | null>(null);

  const interiorRoomRef = useRef<InteriorRoom | null>(null);
  const playerRef = useRef<PlayerState | null>(null);
  const gamepadTrackerRef = useRef<GamepadTracker>(new GamepadTracker());
  const gamepadConnectedRef = useRef(false);

  const [hudCar, setHudCar] = useState<CarState>(carRef.current);
  const [activeZone, setActiveZone] = useState<ZoneDefinition | null>(null);
  const [interiorRoom, setInteriorRoom] = useState<InteriorRoom | null>(null);
  const [activePod, setActivePod] = useState<PodStand | null>(null);
  const [atExit, setAtExit] = useState(false);
  const [openPod, setOpenPod] = useState<PodStand | null>(null);
  const [gamepadConnected, setGamepadConnected] = useState(false);

  const activeZoneRef = useRef<ZoneDefinition | null>(null);
  activeZoneRef.current = activeZone;

  const activePodRef = useRef<PodStand | null>(null);
  activePodRef.current = activePod;

  const atExitRef = useRef(false);
  atExitRef.current = atExit;

  const openPodRef = useRef<PodStand | null>(null);
  openPodRef.current = openPod;

  const enterZoneInterior = useCallback((zone: ZoneDefinition) => {
    const room = buildInteriorRoom(zone);
    const player = createInitialPlayer(room);
    interiorRoomRef.current = room;
    playerRef.current = player;
    cameraRef.current = worldToIso(player.x, player.y);
    setInteriorRoom(room);
    setActivePod(null);
    setAtExit(false);
    setOpenPod(null);
  }, []);

  const exitInterior = useCallback(() => {
    interiorRoomRef.current = null;
    playerRef.current = null;
    cameraRef.current = worldToIso(carRef.current.x, carRef.current.y);
    setInteriorRoom(null);
    setActivePod(null);
    setAtExit(false);
    setOpenPod(null);
  }, []);

  const handleResetCar = useCallback(() => {
    carRef.current = createInitialCar();
    setHudCar(carRef.current);
    exitInterior();
  }, [exitInterior]);

  const handleQuickTravel = useCallback(
    (zoneId: ZoneId) => {
      const target = ZONES.find((z) => z.id === zoneId);
      if (!target) return;

      carRef.current = {
        ...carRef.current,
        x: target.padX,
        y: target.padY,
        angle: target.spawnAngle,
        speed: 0,
      };
      setHudCar(carRef.current);
      setActiveZone(target);
      enterZoneInterior(target);
    },
    [enterZoneInterior]
  );

  const handleTouchInput = useCallback(
    (key: keyof InputState, pressed: boolean) => {
      inputRef.current[key] = pressed;
    },
    []
  );

  // Keyboard Listeners
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (openPodRef.current) {
          setOpenPod(null);
        } else if (interiorRoomRef.current) {
          exitInterior();
        }
        return;
      }

      if (e.key === 'Enter' || e.key === 'e' || e.key === 'E') {
        if (openPodRef.current) return;

        if (interiorRoomRef.current) {
          if (activePodRef.current) {
            e.preventDefault();
            setOpenPod(activePodRef.current);
          } else if (atExitRef.current) {
            e.preventDefault();
            exitInterior();
          }
          return;
        }

        if (activeZoneRef.current) {
          e.preventDefault();
          enterZoneInterior(activeZoneRef.current);
        }
        return;
      }

      if (openPodRef.current) return;

      switch (e.key.toLowerCase()) {
        case 'w':
        case 'arrowup':
          inputRef.current.up = true;
          break;
        case 's':
        case 'arrowdown':
          inputRef.current.down = true;
          break;
        case 'a':
        case 'arrowleft':
          inputRef.current.left = true;
          break;
        case 'd':
        case 'arrowright':
          inputRef.current.right = true;
          break;
        case ' ':
          e.preventDefault();
          inputRef.current.boost = true;
          break;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      switch (e.key.toLowerCase()) {
        case 'w':
        case 'arrowup':
          inputRef.current.up = false;
          break;
        case 's':
        case 'arrowdown':
          inputRef.current.down = false;
          break;
        case 'a':
        case 'arrowleft':
          inputRef.current.left = false;
          break;
        case 'd':
        case 'arrowright':
          inputRef.current.right = false;
          break;
        case ' ':
          inputRef.current.boost = false;
          break;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [enterZoneInterior, exitInterior]);

  // Main Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTime = performance.now();
    let hudSyncAcc = 0;

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const loop = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const gp = gamepadTrackerRef.current.poll();
      if (gp.connected !== gamepadConnectedRef.current) {
        gamepadConnectedRef.current = gp.connected;
        setGamepadConnected(gp.connected);
      }

      if (gp.actions.backPressed) {
        if (openPodRef.current) {
          setOpenPod(null);
        } else if (interiorRoomRef.current) {
          exitInterior();
        }
      } else if (gp.actions.confirmPressed && !openPodRef.current) {
        if (interiorRoomRef.current) {
          if (activePodRef.current) {
            setOpenPod(activePodRef.current);
          } else if (atExitRef.current) {
            exitInterior();
          }
        } else if (activeZoneRef.current) {
          enterZoneInterior(activeZoneRef.current);
        }
      } else if (gp.actions.resetPressed && !interiorRoomRef.current && !openPodRef.current) {
        handleResetCar();
      }

      const mergedInput: InputState = {
        up: inputRef.current.up || gp.input.up,
        down: inputRef.current.down || gp.input.down,
        left: inputRef.current.left || gp.input.left,
        right: inputRef.current.right || gp.input.right,
        boost: inputRef.current.boost || gp.input.boost,
      };

      const room = interiorRoomRef.current;
      const player = playerRef.current;

      if (room && player) {
        const nextPlayer = openPodRef.current
          ? { ...player, speed: 0 }
          : updatePlayerPhysics(player, mergedInput, room, dt);
        playerRef.current = nextPlayer;

        const targetIso = worldToIso(nextPlayer.x, nextPlayer.y, 16);
        if (!cameraRef.current) {
          cameraRef.current = { ...targetIso };
        } else {
          const lerp = 1 - Math.exp(-9 * dt);
          cameraRef.current.x += (targetIso.x - cameraRef.current.x) * lerp;
          cameraRef.current.y += (targetIso.y - cameraRef.current.y) * lerp;
        }

        const nearestPod = getNearestPod(nextPlayer, room);
        if (nearestPod?.id !== activePodRef.current?.id) {
          setActivePod(nearestPod);
        }

        const exitCheck = isPlayerAtExit(nextPlayer, room);
        if (exitCheck !== atExitRef.current) {
          setAtExit(exitCheck);
        }

        renderInterior(
          ctx,
          window.innerWidth,
          window.innerHeight,
          cameraRef.current.x,
          cameraRef.current.y,
          room,
          nextPlayer,
          nearestPod,
          exitCheck,
          now / 1000
        );
      } else {
        const prevCar = carRef.current;
        const nextCar = updateCarPhysics(
          prevCar,
          mergedInput,
          ALL_BUILDINGS,
          dt
        );
        carRef.current = nextCar;

        if (nextCar.isBoosting && Math.abs(nextCar.speed) > 120) {
          const backX = nextCar.x - Math.cos(nextCar.angle) * 24;
          const backY = nextCar.y - Math.sin(nextCar.angle) * 24;
          particlesRef.current.push({
            x: backX + (Math.random() - 0.5) * 8,
            y: backY + (Math.random() - 0.5) * 8,
            z: 6,
            vx: -Math.cos(nextCar.angle) * 60 + (Math.random() - 0.5) * 40,
            vy: -Math.sin(nextCar.angle) * 60 + (Math.random() - 0.5) * 40,
            vz: 15 + Math.random() * 20,
            life: 0.35,
            maxLife: 0.35,
            size: 3.5,
            color: Math.random() > 0.5 ? '#fb7185' : '#f59e0b',
          });
        }

        if (
          (nextCar.isBraking ||
            (Math.abs(nextCar.steerAngle) > 0.2 && Math.abs(nextCar.speed) > 260)) &&
          Math.hypot(nextCar.x - prevCar.x, nextCar.y - prevCar.y) > 0.5
        ) {
          skidMarksRef.current.push({
            x1: prevCar.x,
            y1: prevCar.y,
            x2: nextCar.x,
            y2: nextCar.y,
            alpha: 0.35,
          });
          if (skidMarksRef.current.length > 160) {
            skidMarksRef.current.shift();
          }
        }

        particlesRef.current = particlesRef.current.filter((p) => {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.z += p.vz * dt;
          p.life -= dt;
          return p.life > 0;
        });

        const targetIso = worldToIso(
          nextCar.x + Math.cos(nextCar.angle) * Math.min(nextCar.speed * 0.12, 55),
          nextCar.y + Math.sin(nextCar.angle) * Math.min(nextCar.speed * 0.12, 55)
        );
        if (!cameraRef.current) {
          cameraRef.current = { ...targetIso };
        } else {
          const lerp = 1 - Math.exp(-8 * dt);
          cameraRef.current.x += (targetIso.x - cameraRef.current.x) * lerp;
          cameraRef.current.y += (targetIso.y - cameraRef.current.y) * lerp;
        }

        const nearest = getNearestZone(nextCar, ZONES);
        if (nearest?.id !== activeZoneRef.current?.id) {
          setActiveZone(nearest);
        }

        hudSyncAcc += dt;
        if (hudSyncAcc >= 0.066) {
          hudSyncAcc = 0;
          setHudCar(nextCar);
        }

        renderWorld({
          ctx,
          width: window.innerWidth,
          height: window.innerHeight,
          cameraX: cameraRef.current.x,
          cameraY: cameraRef.current.y,
          car: nextCar,
          zones: ZONES,
          roads: ROADS,
          buildings: ALL_BUILDINGS,
          streetLights: STREET_LIGHTS,
          parks: PARKS,
          canals: CANALS,
          bridges: BRIDGES,
          activeZone: nearest,
          particles: particlesRef.current,
          skidMarks: skidMarksRef.current,
          time: now / 1000,
        });
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [enterZoneInterior, exitInterior, handleResetCar]);

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden bg-[#0f0c0b]">
      <canvas ref={canvasRef} className="block w-full h-full" />

      <GameHUD
        mode={interiorRoom ? 'interior' : 'city'}
        car={hudCar}
        activeZone={activeZone}
        interiorRoom={interiorRoom}
        activePod={activePod}
        atExit={atExit}
        gamepadConnected={gamepadConnected}
        onEnterZone={enterZoneInterior}
        onExitInterior={exitInterior}
        onInspectPod={setOpenPod}
        onQuickTravel={handleQuickTravel}
        onResetCar={handleResetCar}
        onTouchInput={handleTouchInput}
      />

      <ItemDetailModal
        pod={openPod}
        onClose={() => setOpenPod(null)}
      />
    </div>
  );
}
