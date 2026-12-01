import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  X,
  MessageSquareText,
  Maximize2,
  Cpu,
  Wifi,
  ShieldCheck,
  Database,
  Code2,
  Layers,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PRESENTATION_SLIDES } from '../data/projectData';
import { REAL_CIRCUIT_DIAGRAM_PATH } from './RealDiagramSpotlight';

interface PresentationModeProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PresentationMode: React.FC<PresentationModeProps> = ({ isOpen, onClose }) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [showNotes, setShowNotes] = useState(true);

  const goNext = () => {
    setDirection(1);
    setSlideIdx((prev) => Math.min(PRESENTATION_SLIDES.length - 1, prev + 1));
  };

  const goPrev = () => {
    setDirection(-1);
    setSlideIdx((prev) => Math.max(0, prev - 1));
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goNext();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const slide = PRESENTATION_SLIDES[slideIdx];
  const progress = ((slideIdx + 1) / PRESENTATION_SLIDES.length) * 100;

  const renderSlideVisual = () => {
    switch (slide.diagramType) {
      case 'circuit':
        return (
          <div className="rounded-xl border border-zinc-800 bg-[#050706] p-3 space-y-2">
            <img
              src={REAL_CIRCUIT_DIAGRAM_PATH}
              alt="Actual ESP32 RFID Smart Attendance Circuit Diagram"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[260px] object-contain rounded-lg"
            />
            <div className="text-[11px] font-mono text-zinc-400 text-center">
              Master Hardware Schematic (Report Figure 2.1)
            </div>
          </div>
        );
      case 'bin':
        return (
          <div className="rounded-xl border border-zinc-800 black-gradient-card p-5 space-y-3">
            <div className="text-xs font-mono text-[#34F585]">4 MB Flash Partitions &amp; Binary Flow</div>
            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              <div className="rounded-lg border border-zinc-800 bg-[#050706] p-2.5 text-zinc-100">app0: 1,280 KB</div>
              <div className="rounded-lg border border-zinc-800 bg-[#050706] p-2.5 text-zinc-100">app1: 1,280 KB</div>
              <div className="rounded-lg border border-[#00E676]/45 bg-[#050706] p-2.5 text-[#34F585]">littlefs: 1,472 KB</div>
              <div className="rounded-lg border border-zinc-800 bg-[#050706] p-2.5 text-zinc-300">nvs: 20 KB</div>
            </div>
            <div className="text-xs font-mono text-orange-300 pt-1">
              Report: v1.0 · Brief BIN: RFID_Attendance_System_ESP32_v3.0.0.bin
            </div>
          </div>
        );
      case 'api':
        return (
          <div className="rounded-xl border border-zinc-800 black-gradient-card p-5 font-mono text-xs space-y-2">
            <div className="text-[#34F585] font-semibold mb-2">Embedded WebServer REST Endpoints (Port 80)</div>
            {[
              'GET  /api/status   → Uptime, heap, RSSI & queue depth',
              'GET  /api/logs     → 50-entry SRAM circular ring buffer',
              'POST /api/enroll   → Map Card UID to student directory',
              'POST /api/clear    → Flush local SRAM log buffer',
              'POST /api/config   → Update Wi-Fi & Google Web App URL',
            ].map((line) => (
              <div key={line} className="rounded bg-[#050706] border border-zinc-800 px-3 py-2 text-zinc-200">
                {line}
              </div>
            ))}
          </div>
        );
      case 'sheets':
        return (
          <div className="rounded-xl border border-zinc-800 black-gradient-card p-5 space-y-3">
            <div className="text-xs font-mono text-orange-300">Serverless Google Cloud Pipeline</div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-100">
              <span className="rounded bg-[#050706] border border-zinc-800 px-3 py-2">ESP32</span>
              <span className="text-[#00E676]">→</span>
              <span className="rounded bg-[#050706] border border-zinc-800 px-3 py-2">HTTPS POST JSON</span>
              <span className="text-orange-400">→</span>
              <span className="rounded bg-[#050706] border border-zinc-800 px-3 py-2">Code.gs + LockService</span>
              <span className="text-[#00E676]">→</span>
              <span className="rounded bg-[#00E676]/15 border border-[#00E676]/45 px-3 py-2 text-[#34F585]">Attendance_Logs</span>
            </div>
          </div>
        );
      default: {
        const Icon =
          slide.diagramType === 'offline'
            ? Database
            : slide.diagramType === 'firmware'
            ? Code2
            : slide.diagramType === 'future'
            ? ShieldCheck
            : slide.diagramType === 'hardware'
            ? Cpu
            : slide.diagramType === 'working'
            ? Layers
            : Wifi;
        return (
          <div className="rounded-xl border border-white/12 glass-surface p-8 flex flex-col items-center justify-center text-center space-y-4 min-h-[210px]">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Icon className="h-14 w-14 text-orange-400" />
            </motion.div>
            <div className="text-sm font-semibold text-white">{slide.subtitle}</div>
            {(slide.id === 1 || slide.id === 12) && (
              <div className="w-full max-w-md rounded-xl border border-cyan-400/35 bg-black/50 p-3.5 text-left space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="rounded-lg border border-cyan-400/45 bg-cyan-500/10 px-3 py-2">
                    <div className="text-[10px] font-mono text-cyan-300">Project Developer</div>
                    <div className="text-xs font-bold text-white tracking-wide mt-0.5">Himnesh Yadav</div>
                  </div>
                  <div className="rounded-lg border border-blue-400/45 bg-blue-500/10 px-3 py-2">
                    <div className="text-[10px] font-mono text-sky-300">Project Developer</div>
                    <div className="text-xs font-bold text-white tracking-wide mt-0.5">Shourya Singh Rajput</div>
                  </div>
                </div>
                <div className="rounded-md border border-white/10 bg-black/35 px-3 py-1.5 flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-zinc-400">Technical Guide &amp; Project Contributor</span>
                  <span className="font-medium text-zinc-200">Aditya Jain</span>
                </div>
              </div>
            )}
            <div className="text-xs font-mono text-zinc-400">
              Slide {slide.id} of {PRESENTATION_SLIDES.length} · Robotics Exhibition Deck
            </div>
          </div>
        );
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-gradient-to-br from-[#030504] via-[#070B08] to-[#110905] text-zinc-100 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Exhibition Presentation Mode"
        >
          <div className="flex items-center justify-between gap-4 border-b border-zinc-800 px-5 sm:px-8 py-4">
            <div className="flex flex-wrap items-center gap-3">
              <Maximize2 className="h-4 w-4 text-[#00E676]" />
              <span className="font-display text-sm sm:text-base font-semibold text-white">
                Exhibition Presentation Mode
              </span>
              <span className="font-mono text-xs text-orange-300 tabular-nums">
                {slideIdx + 1} / {PRESENTATION_SLIDES.length}
              </span>
              <span className="hidden sm:inline text-zinc-600">|</span>
              <span className="hidden md:inline text-xs font-mono text-cyan-300">
                Developers: Himnesh Yadav &amp; Shourya Singh Rajput · Guide &amp; Contributor: Aditya Jain
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <motion.button
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={() => setShowNotes((s) => !s)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  showNotes
                    ? 'border-orange-500/50 bg-orange-500/15 text-orange-300'
                    : 'border-zinc-800 text-zinc-300 hover:bg-zinc-900'
                }`}
              >
                <MessageSquareText className="h-3.5 w-3.5" />
                Speaker Notes
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-900"
              >
                <X className="h-3.5 w-3.5" />
                Exit (Esc)
              </motion.button>
            </div>
          </div>

          <div className="h-1 w-full bg-zinc-900">
            <motion.div
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', stiffness: 220, damping: 28 }}
              className="h-full bg-gradient-to-r from-[#00E676] via-[#84CC16] to-[#FF6B1A]"
            />
          </div>

          <div className="flex-1 overflow-y-auto px-5 sm:px-10 py-8 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, x: direction * 36, scale: 0.98, filter: 'blur(4px)' }}
                animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: direction * -36, scale: 0.98, filter: 'blur(4px)' }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] as const }}
                className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <div className="text-xs font-mono text-orange-400 mb-1.5">
                      Slide {String(slide.id).padStart(2, '0')}
                    </div>
                    <h2 className="text-2xl sm:text-4xl font-bold text-white leading-tight">{slide.title}</h2>
                    <p className="text-base sm:text-lg text-[#34F585] mt-2">{slide.subtitle}</p>
                  </div>

                  <ul className="space-y-3 pt-2">
                    {slide.bulletPoints.map((pt, idx) => (
                      <motion.li
                        key={pt}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.06, duration: 0.2 }}
                        className="flex items-start gap-3 text-sm sm:text-base text-zinc-200 leading-relaxed"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-orange-400 shrink-0" />
                        <span>{pt}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5">{renderSlideVisual()}</div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="border-t border-zinc-800 bg-[#060907] px-5 sm:px-8 py-4 space-y-3">
            <AnimatePresence>
              {showNotes && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="max-w-5xl mx-auto rounded-lg border border-zinc-800 black-gradient-card px-4 py-3 text-xs sm:text-sm text-zinc-300"
                >
                  <span className="font-mono text-[#34F585] font-semibold mr-2">Speaker Notes:</span>
                  {slide.speakerNotes}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
              <motion.button
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={goPrev}
                disabled={slideIdx === 0}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-200 hover:bg-zinc-900 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous Slide
              </motion.button>

              <div className="hidden md:flex items-center gap-1.5">
                {PRESENTATION_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setDirection(idx >= slideIdx ? 1 : -1);
                      setSlideIdx(idx);
                    }}
                    aria-label={`Go to slide ${s.id}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === slideIdx
                        ? 'w-6 bg-gradient-to-r from-[#00E676] to-[#FF6B1A]'
                        : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                    }`}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={goNext}
                disabled={slideIdx === PRESENTATION_SLIDES.length - 1}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#00E676] to-[#16A34A] px-4 py-2 text-xs font-semibold text-black hover:from-[#33EB91] hover:to-[#22C55E] disabled:opacity-40"
              >
                Next Slide
                <ChevronRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
