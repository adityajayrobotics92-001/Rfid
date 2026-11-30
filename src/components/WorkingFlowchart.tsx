import React, { useEffect, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, RotateCcw, Cpu, Wifi, Volume2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { WORKING_STEPS } from '../data/projectData';

export const WorkingFlowchart: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev >= WORKING_STEPS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const current = WORKING_STEPS[activeStepIndex];
  const progressPercent = ((activeStepIndex + 1) / WORKING_STEPS.length) * 100;

  return (
    <div className="space-y-6">
      {/* Controls Bar + Animated Progress Line */}
      <div className="rounded-xl border border-white/12 glass-surface glass-sheen overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#00E676] to-[#16A34A] px-4 py-2 text-xs font-semibold text-black hover:from-[#33EB91] hover:to-[#22C55E] transition-colors whitespace-nowrap shrink-0"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? 'Pause Cycle' : 'Play 12-Step Cycle'}
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.94 }}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveStepIndex((i) => Math.max(0, i - 1));
              }}
              disabled={activeStepIndex === 0}
              aria-label="Previous step"
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-[#050706] px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-zinc-900 disabled:opacity-40 transition-colors"
            >
              <SkipBack className="h-3.5 w-3.5" />
              Prev
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.94 }}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveStepIndex((i) => Math.min(WORKING_STEPS.length - 1, i + 1));
              }}
              disabled={activeStepIndex === WORKING_STEPS.length - 1}
              aria-label="Next step"
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-[#050706] px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-zinc-900 disabled:opacity-40 transition-colors"
            >
              Next
              <SkipForward className="h-3.5 w-3.5" />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.94 }}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveStepIndex(0);
              }}
              aria-label="Reset simulation"
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-[#050706] px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-900 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </motion.button>
          </div>

          <div className="font-mono text-xs text-orange-300 tabular-nums">
            Stage {current.step} of {WORKING_STEPS.length} · {current.sourcePage}
          </div>
        </div>
        <div className="h-1 w-full bg-zinc-900">
          <motion.div
            animate={{ width: `${progressPercent}%` }}
            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
            className="h-full bg-gradient-to-r from-[#00E676] via-[#84CC16] to-[#FF6B1A]"
          />
        </div>
      </div>

      {/* Clickable 12-Step Pipeline Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {WORKING_STEPS.map((item, idx) => {
          const active = idx === activeStepIndex;
          const completed = idx < activeStepIndex;
          const stepTone = idx % 3 === 0 ? 'text-[#34F585]' : idx % 3 === 1 ? 'text-pink-400' : 'text-orange-400';
          return (
            <motion.button
              key={item.step}
              type="button"
              whileHover={{ y: -3, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setIsPlaying(false);
                setActiveStepIndex(idx);
              }}
              className={`relative text-left rounded-xl border p-3.5 transition-colors ${
                active
                  ? 'border-[#00E676]'
                  : completed
                  ? 'border-orange-500/40 glass-surface text-zinc-200'
                  : 'border-white/10 glass-surface glass-sheen text-zinc-400 hover:border-pink-400/50 hover:text-zinc-200'
              }`}
            >
              {active && (
                <motion.div
                  layoutId="workingStepActiveBg"
                  transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#00E676]/18 via-pink-500/14 to-orange-500/15 pointer-events-none"
                />
              )}
              <div className="relative z-10 flex items-center justify-between gap-2 mb-1.5">
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    active ? 'text-[#34F585]' : completed ? 'text-orange-400' : stepTone
                  }`}
                >
                  STEP {String(item.step).padStart(2, '0')}
                </span>
                {active && <span className="text-[11px] font-mono text-[#34F585]">ACTIVE</span>}
                {completed && !active && <span className="text-[11px] font-mono text-orange-400">DONE</span>}
              </div>
              <div className="relative z-10 text-xs font-semibold text-zinc-100 leading-snug">{item.title}</div>
            </motion.button>
          );
        })}
      </div>

      {/* Detailed Stage Inspector */}
      <div className="rounded-xl border border-white/12 glass-surface glass-sheen p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] as const }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            <div className="lg:col-span-7 space-y-4">
              <div>
                <div className="text-xs font-mono text-orange-300 mb-1">
                  Step {current.step} · {current.sourcePage}
                </div>
                <h3 className="text-xl font-semibold text-white">{current.title}</h3>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="text-xs font-semibold text-zinc-400 mb-1">Simple Explanation</div>
                  <p className="text-sm text-zinc-200 leading-relaxed">{current.simpleSummary}</p>
                </div>
                <div>
                  <div className="text-xs font-semibold text-zinc-400 mb-1">Internal Firmware Operation</div>
                  <p className="text-sm text-zinc-300 leading-relaxed font-mono bg-[#050706] border border-zinc-800 rounded-lg p-3.5">
                    {current.internalProcess}
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <div className="text-xs font-semibold text-zinc-400 mb-2">Active Subsystems</div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-mono text-[#34F585]">
                  {current.activeSubsystems.map((sub, i) => (
                    <React.Fragment key={sub}>
                      <span>{sub}</span>
                      {i < current.activeSubsystems.length - 1 && <span className="text-zinc-600">·</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            {/* Hardware Telemetry Readout with Floating LCD Preview */}
            <div className="lg:col-span-5 space-y-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-4 lg:pt-0 lg:pl-6 perspective-stage">
              <div className="text-xs font-semibold text-pink-300">Hardware Telemetry Preview</div>

              <div className="animate-float-rotate-a rounded-lg border border-[#00E676]/45 bg-[#06180E]/85 backdrop-blur-md p-4 font-mono shadow-[0_12px_28px_rgba(0,230,118,0.12)]">
                <div className="text-[11px] text-[#34F585]/80 mb-1.5">16x2 I2C LCD (0x27)</div>
                <div className="text-sm sm:text-base text-emerald-200 tracking-wider whitespace-pre">
                  {current.lcdPreview[0]}
                </div>
                <div className="text-sm sm:text-base text-[#34F585] tracking-wider whitespace-pre">
                  {current.lcdPreview[1]}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-zinc-800 bg-[#050706] p-3">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400 mb-1">
                    <Cpu className="h-3.5 w-3.5 text-[#00E676]" />
                    LED Status
                  </div>
                  <div className="text-xs font-mono font-semibold text-zinc-100">
                    {current.ledState === 'Green'
                      ? '● GREEN ON (GPIO 32)'
                      : current.ledState === 'Red'
                      ? '▲ RED ON (GPIO 33)'
                      : current.ledState === 'Blue Wi-Fi'
                      ? '● WIFI LINKING'
                      : '○ STANDBY'}
                  </div>
                </div>

                <div className="rounded-lg border border-zinc-800 bg-[#050706] p-3">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400 mb-1">
                    <Volume2 className="h-3.5 w-3.5 text-orange-400" />
                    Active Buzzer
                  </div>
                  <div className="text-xs font-mono font-semibold text-zinc-100">{current.buzzerState}</div>
                </div>
              </div>

              <div className="rounded-lg border border-zinc-800 bg-[#050706] p-3 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <Wifi className="h-3.5 w-3.5 text-[#00E676]" />
                  Cloud Pipeline
                </span>
                <span className="text-xs font-mono text-orange-300">
                  {current.step >= 11 ? 'HTTPS POST Active' : 'Local Edge Stage'}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
