"use client";

import Link from 'next/link';
import { CarState, InputState, ZoneDefinition, ZoneId } from '@/game/types';
import { WORLD_SIZE, ZONES } from '@/game/worldConfig';
import { profileData } from '@/data/portfolio';
import { Button } from '@/components/ui/button';
import {
  Compass,
  Gauge,
  LayoutGrid,
  RotateCcw,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Zap,
} from 'lucide-react';

interface GameHUDProps {
  car: CarState;
  activeZone: ZoneDefinition | null;
  onOpenZone: (zone: ZoneDefinition) => void;
  onQuickTravel: (zoneId: ZoneId) => void;
  onResetCar: () => void;
  onTouchInput: (key: keyof InputState, pressed: boolean) => void;
}

export default function GameHUD({
  car,
  activeZone,
  onOpenZone,
  onQuickTravel,
  onResetCar,
  onTouchInput,
}: GameHUDProps) {
  const speedKmh = Math.round(Math.abs(car.speed) * 0.28);

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-4 sm:p-6">
      {/* Top Bar */}
      <div className="flex items-start justify-between gap-4">
        {/* Top-Left: Driver Badge & Speedometer */}
        <div className="pointer-events-auto flex flex-col gap-2">
          <div className="bg-[#161210]/85 backdrop-blur-md border border-white/10 rounded-xl px-4 py-2.5 shadow-lg">
            <div className="text-lg lobster text-white leading-tight">
              {profileData.name}
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
              <span className="inline-flex items-center gap-1 text-rose-400 font-medium">
                <Gauge className="w-3.5 h-3.5" />
                {speedKmh} km/h
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-cyan-400" />
                {activeZone ? activeZone.district : 'Cruising Neon City'}
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 bg-[#161210]/75 backdrop-blur-md border border-white/10 rounded-lg px-3 py-1.5 text-[11px] text-gray-300">
            <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-white">WASD</kbd>
            <span>or</span>
            <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-white">Arrows</kbd>
            <span>Drive</span>
            <span className="text-white/25">|</span>
            <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-white">Space</kbd>
            <span>Boost</span>
            <span className="text-white/25">|</span>
            <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-white">Enter</kbd>
            <span>Open</span>
          </div>
        </div>

        {/* Top-Right: Actions & Classic Mode Toggle */}
        <div className="pointer-events-auto flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={onResetCar}
            className="bg-[#161210]/85 backdrop-blur-md border border-white/10 hover:bg-white/10 text-gray-200"
            title="Reset Car to Central Plaza"
          >
            <RotateCcw className="w-4 h-4 sm:mr-1.5" />
            <span className="hidden sm:inline">Reset</span>
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-primary hover:bg-primary/90 text-white shadow-lg"
          >
            <Link href="/?mode=classic">
              <LayoutGrid className="w-4 h-4 sm:mr-1.5" />
              <span>Classic View</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-end justify-between gap-4">
        {/* Bottom-Left: Touch Controls (visible on touch/mobile or small viewports) */}
        <div className="pointer-events-auto flex md:hidden items-end gap-3 select-none">
          <div className="flex gap-1.5">
            <button
              type="button"
              onPointerDown={() => onTouchInput('left', true)}
              onPointerUp={() => onTouchInput('left', false)}
              onPointerLeave={() => onTouchInput('left', false)}
              className="w-12 h-12 rounded-xl bg-[#161210]/85 border border-white/15 flex items-center justify-center active:bg-primary/50"
              aria-label="Steer Left"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <button
              type="button"
              onPointerDown={() => onTouchInput('right', true)}
              onPointerUp={() => onTouchInput('right', false)}
              onPointerLeave={() => onTouchInput('right', false)}
              className="w-12 h-12 rounded-xl bg-[#161210]/85 border border-white/15 flex items-center justify-center active:bg-primary/50"
              aria-label="Steer Right"
            >
              <ArrowRight className="w-5 h-5 text-white" />
            </button>
          </div>
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onPointerDown={() => {
                onTouchInput('up', true);
                onTouchInput('boost', true);
              }}
              onPointerUp={() => {
                onTouchInput('up', false);
                onTouchInput('boost', false);
              }}
              onPointerLeave={() => {
                onTouchInput('up', false);
                onTouchInput('boost', false);
              }}
              className="w-12 h-10 rounded-xl bg-rose-600/80 border border-rose-400/40 flex items-center justify-center active:bg-rose-500"
              aria-label="Boost"
            >
              <Zap className="w-4 h-4 text-white" />
            </button>
            <div className="flex gap-1.5">
              <button
                type="button"
                onPointerDown={() => onTouchInput('down', true)}
                onPointerUp={() => onTouchInput('down', false)}
                onPointerLeave={() => onTouchInput('down', false)}
                className="w-12 h-12 rounded-xl bg-[#161210]/85 border border-white/15 flex items-center justify-center active:bg-white/20"
                aria-label="Brake or Reverse"
              >
                <ArrowDown className="w-5 h-5 text-white" />
              </button>
              <button
                type="button"
                onPointerDown={() => onTouchInput('up', true)}
                onPointerUp={() => onTouchInput('up', false)}
                onPointerLeave={() => onTouchInput('up', false)}
                className="w-12 h-12 rounded-xl bg-[#161210]/85 border border-white/15 flex items-center justify-center active:bg-primary/50"
                aria-label="Accelerate"
              >
                <ArrowUp className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Center: Parking Pad Proximity Prompt */}
        <div className="flex-1 flex justify-center">
          {activeZone && (
            <button
              type="button"
              onClick={() => onOpenZone(activeZone)}
              className="pointer-events-auto animate-bounce bg-[#161210]/95 backdrop-blur-md border-2 px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
              style={{ borderColor: activeZone.accentColor }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: activeZone.accentColor }}
              />
              <span>
                Open {activeZone.title}{' '}
                <span className="hidden sm:inline text-gray-400 font-normal">
                  (Press Enter)
                </span>
              </span>
            </button>
          )}
        </div>

        {/* Bottom-Right: Interactive Neon Minimap */}
        <div className="pointer-events-auto bg-[#161210]/90 backdrop-blur-md border border-white/15 rounded-xl p-2.5 shadow-2xl w-44 sm:w-52">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 px-1">
            <span>City GPS</span>
            <span>Click to Travel</span>
          </div>
          <div className="relative w-full aspect-square bg-[#0f0c0b] rounded-lg border border-white/10 overflow-hidden">
            {/* Road grid lines */}
            <div className="absolute inset-x-0 top-[28%] h-1 bg-white/10" />
            <div className="absolute inset-x-0 top-[55%] h-1 bg-white/10" />
            <div className="absolute inset-x-0 top-[76%] h-1 bg-white/10" />
            <div className="absolute inset-y-0 left-[23%] w-1 bg-white/10" />
            <div className="absolute inset-y-0 left-[50%] w-1 bg-white/10" />
            <div className="absolute inset-y-0 left-[77%] w-1 bg-white/10" />

            {/* Zone Quick-Travel Pins */}
            {ZONES.map((zone) => {
              const leftPct = (zone.padX / WORLD_SIZE) * 100;
              const topPct = (zone.padY / WORLD_SIZE) * 100;
              const isHere = activeZone?.id === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => onQuickTravel(zone.id)}
                  title={`Drive to ${zone.title}`}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center"
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full border-2 border-white shadow transition-transform group-hover:scale-125 ${
                      isHere ? 'scale-125 ring-2 ring-white/60' : ''
                    }`}
                    style={{ backgroundColor: zone.accentColor }}
                  />
                  <span className="mt-0.5 text-[9px] font-semibold text-white/90 bg-black/70 px-1 rounded whitespace-nowrap">
                    {zone.id === 'home' ? 'Home' : zone.title}
                  </span>
                </button>
              );
            })}

            {/* Live Player Car Dot */}
            <div
              className="absolute w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_8px_#fff] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              style={{
                left: `${(car.x / WORLD_SIZE) * 100}%`,
                top: `${(car.y / WORLD_SIZE) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
