import React from 'react';
import {
  Radio,
  CreditCard,
  Fingerprint,
  Monitor,
  Bell,
  Zap,
  ArrowUpRight,
} from 'lucide-react';
import { motion } from 'motion/react';
import { RealComponentCrop } from './RealDiagramSpotlight';

interface FloatingHardwareStageProps {
  onSelectComponent: (componentId: string) => void;
}

type AccentTone = 'green' | 'pink' | 'orange';

interface OrbitNode {
  id: string;
  name: string;
  bus: string;
  pins: string;
  accent: AccentTone;
  floatClass: string;
  delay: string;
  cropRegion?: { left: number; top: number; width: number; height: number };
  icon: React.ComponentType<{ className?: string }>;
}

const ESP32_CROP = { left: 32, top: 11, width: 37, height: 39 };

const LEFT_NODES: OrbitNode[] = [
  {
    id: 'rc522',
    name: 'MFRC522 RFID Reader',
    bus: 'VSPI · 13.56 MHz',
    pins: 'GPIO 5, 18, 19, 23, 27',
    accent: 'green',
    floatClass: 'animate-float-rotate-a',
    delay: '0s',
    cropRegion: { left: 75, top: 9, width: 22, height: 59 },
    icon: Radio,
  },
  {
    id: 'rfid-tags',
    name: 'MIFARE Classic 1K Tags',
    bus: 'ISO 14443-A',
    pins: 'Passive 4-Byte UID',
    accent: 'pink',
    floatClass: 'animate-float-rotate-b',
    delay: '-1.5s',
    cropRegion: { left: 75, top: 10, width: 22, height: 34 },
    icon: CreditCard,
  },
  {
    id: 'ttp223',
    name: 'TTP223 Touch Sensor',
    bus: 'Digital Active HIGH',
    pins: 'GPIO 4 (250 ms Guard)',
    accent: 'orange',
    floatClass: 'animate-float-rotate-a',
    delay: '-2.6s',
    cropRegion: { left: 22, top: 27, width: 10, height: 22 },
    icon: Fingerprint,
  },
];

const RIGHT_NODES: OrbitNode[] = [
  {
    id: 'lcd',
    name: '16x2 I2C LCD Display',
    bus: 'I2C · Addr 0x27',
    pins: 'GPIO 21 (SDA), 22 (SCL)',
    accent: 'pink',
    floatClass: 'animate-float-rotate-b',
    delay: '-0.8s',
    cropRegion: { left: 2, top: 65, width: 35, height: 29 },
    icon: Monitor,
  },
  {
    id: 'buzzer',
    name: 'Buzzer & Status LEDs',
    bus: 'Digital PWM / GPIO',
    pins: 'GPIO 25, 32 (G), 33 (R)',
    accent: 'green',
    floatClass: 'animate-float-rotate-a',
    delay: '-2.1s',
    cropRegion: { left: 2, top: 3, width: 13, height: 21 },
    icon: Bell,
  },
  {
    id: 'power-supply',
    name: 'Power & 10 uF Decoupling',
    bus: '5V USB -> 3.3V Rail',
    pins: 'Star Common GND + 220R',
    accent: 'orange',
    floatClass: 'animate-float-rotate-b',
    delay: '-3.3s',
    cropRegion: { left: 7, top: 31, width: 7, height: 18 },
    icon: Zap,
  },
];

const BUS_TRACES = [
  { d: 'M 0 30 C 70 30, 80 90, 145 90', color: '#00E676', dur: '2.1s', begin: '0s' },
  { d: 'M 0 90 L 145 90', color: '#FF4D9D', dur: '1.8s', begin: '0.5s' },
  { d: 'M 0 150 C 70 150, 80 90, 145 90', color: '#FF6B1A', dur: '2.3s', begin: '0.9s' },
  { d: 'M 215 90 C 280 90, 290 30, 360 30', color: '#FF4D9D', dur: '2.0s', begin: '0.2s' },
  { d: 'M 215 90 L 360 90', color: '#00E676', dur: '1.7s', begin: '0.7s' },
  { d: 'M 215 90 C 280 90, 290 150, 360 150', color: '#FF6B1A', dur: '2.4s', begin: '1.1s' },
];

const TONE_STYLES: Record<
  AccentTone,
  { cardBorder: string; iconWrap: string; busText: string; hoverTitle: string; hoverArrow: string }
> = {
  green: {
    cardBorder: 'border-[#00E676]/28 hover:border-[#00E676]/85',
    iconWrap: 'border-[#00E676]/50 bg-[#00E676]/15 text-[#34F585]',
    busText: 'text-[#34F585]',
    hoverTitle: 'group-hover:text-[#34F585]',
    hoverArrow: 'group-hover:text-[#34F585]',
  },
  pink: {
    cardBorder: 'border-pink-500/28 hover:border-pink-400/85',
    iconWrap: 'border-pink-500/50 bg-pink-500/15 text-pink-400',
    busText: 'text-pink-300',
    hoverTitle: 'group-hover:text-pink-300',
    hoverArrow: 'group-hover:text-pink-400',
  },
  orange: {
    cardBorder: 'border-orange-500/28 hover:border-orange-400/85',
    iconWrap: 'border-orange-500/50 bg-orange-500/15 text-orange-400',
    busText: 'text-orange-300',
    hoverTitle: 'group-hover:text-orange-300',
    hoverArrow: 'group-hover:text-orange-400',
  },
};

export const FloatingHardwareStage: React.FC<FloatingHardwareStageProps> = ({
  onSelectComponent,
}) => {
  const renderNode = (node: OrbitNode, index: number) => {
    const Icon = node.icon;
    const tone = TONE_STYLES[node.accent];

    return (
      <div key={node.id} className="perspective-stage">
        <div className={node.floatClass} style={{ animationDelay: node.delay }}>
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] as const }}
            whileHover={{ y: -8, scale: 1.045 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelectComponent(node.id)}
            className={`w-full text-left rounded-xl border p-3.5 glass-surface glass-sheen transition-colors group ${tone.cardBorder}`}
          >
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                {node.cropRegion ? (
                  <div
                    className={`h-11 w-11 rounded-lg border p-0.5 shrink-0 overflow-hidden bg-white/95 flex items-center justify-center ${tone.iconWrap}`}
                  >
                    <RealComponentCrop
                      region={node.cropRegion}
                      alt={node.name}
                      className={
                        (node.cropRegion.width / node.cropRegion.height) * (16 / 9) >= 1
                          ? 'w-full rounded'
                          : 'h-full rounded'
                      }
                    />
                  </div>
                ) : (
                  <div
                    className={`h-10 w-10 rounded-lg border backdrop-blur-md flex items-center justify-center shrink-0 ${tone.iconWrap}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                )}
                <div className="min-w-0">
                  <div className={`text-xs font-semibold text-white truncate transition-colors ${tone.hoverTitle}`}>
                    {node.name}
                  </div>
                  <div className={`font-mono text-[11px] truncate ${tone.busText}`}>{node.bus}</div>
                </div>
              </div>
              <ArrowUpRight className={`h-3.5 w-3.5 text-zinc-400 transition-colors shrink-0 ${tone.hoverArrow}`} />
            </div>
            <div className="mt-2 pt-2 border-t border-white/10 font-mono text-[10px] text-zinc-300 truncate">
              {node.pins}
            </div>
          </motion.button>
        </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }}
      className="rounded-2xl border border-white/12 glass-surface glass-sheen-auto p-5 sm:p-7 space-y-6 relative overflow-hidden"
    >
      {/* Internal refractive green, pink & orange orbs visible behind the floating glass nodes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-1/5 h-48 w-48 rounded-full bg-[#00E676]/18 blur-3xl animate-ambient-float"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-48 w-48 rounded-full bg-[#FF4D9D]/18 blur-3xl animate-ambient-float"
        style={{ animationDelay: '-3s' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 right-1/5 h-48 w-48 rounded-full bg-[#FF6B1A]/18 blur-3xl animate-ambient-float"
        style={{ animationDelay: '-6s' }}
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs font-mono bg-gradient-to-r from-[#34F585] via-pink-400 to-orange-400 bg-clip-text text-transparent">
            Interactive 3D Floating &amp; Rotating Hardware Stage
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Click Any Floating Component to Inspect Its Wiring &amp; Specs
          </h2>
        </div>
        <span className="font-mono text-[11px] text-pink-300">
          3D Levitating ESP32 · Orbital Hardware Ring
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center relative z-10">
        {/* Left Floating & Rotating Glass Peripherals */}
        <div className="lg:col-span-4 space-y-4 relative z-10">
          {LEFT_NODES.map((node, idx) => renderNode(node, idx))}
        </div>

        {/* Center 3D Floating & Rotating ESP32-WROOM-32 Core + Counter-Rotating Orbital Rings */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center relative py-8">
          <svg
            aria-hidden="true"
            viewBox="0 0 360 220"
            className="hidden lg:block w-full h-56 pointer-events-none overflow-visible"
          >
            {BUS_TRACES.map((trace, i) => (
              <g key={i}>
                <path
                  d={trace.d}
                  stroke={trace.color}
                  strokeOpacity={0.68}
                  strokeWidth="1.75"
                  fill="none"
                  className="animate-packet-flow"
                  transform="translate(0, 20)"
                />
                <circle r="3.8" fill={trace.color} transform="translate(0, 20)">
                  <animateMotion dur={trace.dur} begin={trace.begin} repeatCount="indefinite" path={trace.d} />
                </circle>
              </g>
            ))}
          </svg>

          {/* Outer Spinning Telemetry Orbit Rings around the ESP32 */}
          <div className="lg:absolute lg:inset-0 flex items-center justify-center perspective-stage">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-60 w-60 rounded-full border border-dashed border-[#00E676]/45 animate-orbit-spin"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-52 w-52 rounded-full border border-dotted border-pink-400/50 animate-orbit-reverse"
            />

            {/* 3D Floating + Multi-Axis Rotating Real ESP32 Board Card */}
            <div className="animate-float-rotate-3d w-full max-w-[238px] relative z-10">
              <motion.button
                type="button"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 240, damping: 20 }}
                onClick={() => onSelectComponent('esp32')}
                className="relative w-full rounded-2xl border border-pink-400/60 glass-surface glass-sheen p-3.5 text-center shadow-[0_24px_56px_rgba(255,77,157,0.22)] hover:border-[#00E676] transition-colors cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="animate-rf-ripple pointer-events-none absolute -inset-1.5 rounded-2xl border border-[#00E676]/50"
                />
                <div className="rounded-xl border border-white/15 bg-white/95 p-1.5 mb-2.5 overflow-hidden shadow-inner">
                  <RealComponentCrop
                    region={ESP32_CROP}
                    alt="Floating rotating ESP32-WROOM-32 board from project schematic"
                    className="w-full"
                  />
                </div>
                <div className="font-mono text-[10px] text-pink-300">Dual-Core 240 MHz MCU</div>
                <div className="text-sm font-bold text-white mt-0.5">ESP32-WROOM-32</div>
                <div className="font-mono text-[10px] text-orange-300 mt-1">
                  Core 0: Wi-Fi · Core 1: SPI / I2C
                </div>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Right Floating & Rotating Glass Peripherals */}
        <div className="lg:col-span-4 space-y-4 relative z-10">
          {RIGHT_NODES.map((node, idx) => renderNode(node, idx + 3))}
        </div>
      </div>
    </motion.div>
  );
};
