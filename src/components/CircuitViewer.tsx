import React, { useRef, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, AlertTriangle, CheckCircle2, Info, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CIRCUIT_GROUPS, DIAGRAM_VS_REPORT_DISCREPANCIES, GPIO_PIN_TABLE } from '../data/projectData';
import { REAL_CIRCUIT_DIAGRAM_PATH, RealComponentCrop } from './RealDiagramSpotlight';
import type { CircuitGroup } from '../types/documentation';

export const CircuitViewer: React.FC = () => {
  const [selectedGroupId, setSelectedGroupId] = useState<CircuitGroup['id']>('A');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [showHotspots, setShowHotspots] = useState(true);
  const dragStart = useRef({ x: 0, y: 0 });

  const selectedGroup = CIRCUIT_GROUPS.find((g) => g.id === selectedGroupId) ?? CIRCUIT_GROUPS[0];

  const handleZoomIn = () => setZoom((z) => Math.min(2.75, Number((z + 0.25).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))));
  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div className="space-y-8">
      {/* Frosted Glass Viewer Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/12 glass-surface glass-sheen p-3.5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-mono text-zinc-200 font-semibold">
            Actual Master Circuit Diagram (Report Figure 2.1, Page 3)
          </span>
          <motion.button
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => setShowHotspots((h) => !h)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              showHotspots
                ? 'border-[#00E676]/60 bg-[#00E676]/12 text-[#34F585]'
                : 'border-zinc-800 text-zinc-300 hover:bg-zinc-900'
            }`}
          >
            {showHotspots ? 'Highlight Regions: ON' : 'Highlight Regions: OFF'}
          </motion.button>
          <motion.a
            whileTap={{ scale: 0.96 }}
            href={REAL_CIRCUIT_DIAGRAM_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#050706] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-orange-500/50 transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5 text-orange-400" />
            Open Full Image
          </motion.a>
        </div>

        {/* Zoom / Pan Controls */}
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out circuit"
            className="rounded-lg border border-zinc-800 bg-[#050706] p-2 text-zinc-300 hover:bg-zinc-900 transition-colors"
          >
            <ZoomOut className="h-4 w-4" />
          </motion.button>
          <span className="font-mono text-xs text-zinc-300 tabular-nums w-12 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <motion.button
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in circuit"
            className="rounded-lg border border-zinc-800 bg-[#050706] p-2 text-zinc-300 hover:bg-zinc-900 transition-colors"
          >
            <ZoomIn className="h-4 w-4" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={handleResetView}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#050706] px-3 py-2 text-xs text-zinc-300 hover:bg-zinc-900 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </motion.button>
        </div>
      </div>

      {/* Group Selector Tabs (A-F) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {CIRCUIT_GROUPS.map((group, idx) => {
          const active = selectedGroupId === group.id;
          const tone = idx % 3 === 0 ? 'green' : idx % 3 === 1 ? 'pink' : 'orange';
          const borderClass =
            tone === 'green'
              ? active
                ? 'border-[#00E676] text-white'
                : 'border-[#00E676]/20 glass-surface glass-sheen text-zinc-300 hover:border-[#00E676]/60'
              : tone === 'pink'
              ? active
                ? 'border-pink-400 text-white'
                : 'border-pink-500/20 glass-surface glass-sheen text-zinc-300 hover:border-pink-400/60'
              : active
              ? 'border-orange-400 text-white'
              : 'border-orange-500/20 glass-surface glass-sheen text-zinc-300 hover:border-orange-400/60';
          const labelClass =
            tone === 'green'
              ? 'text-[#34F585]'
              : tone === 'pink'
              ? 'text-pink-400'
              : 'text-orange-400';

          return (
            <motion.button
              key={group.id}
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedGroupId(group.id)}
              className={`relative rounded-xl border p-3 text-left transition-colors ${borderClass}`}
            >
              {active && (
                <motion.div
                  layoutId="circuitGroupActiveBg"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#00E676]/18 via-pink-500/15 to-orange-500/15 pointer-events-none"
                />
              )}
              <div className="relative z-10 flex items-center justify-between mb-1">
                <span className={`font-mono text-xs font-semibold ${labelClass}`}>
                  Group {group.id}
                </span>
              </div>
              <div className="relative z-10 text-xs font-medium leading-snug text-zinc-100">{group.componentName}</div>
            </motion.button>
          );
        })}
      </div>

      {/* Main Split: Real Zoomable Circuit Diagram + Selected Connection Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        <div
          className="xl:col-span-8 relative overflow-hidden rounded-xl border border-zinc-800 bg-[#050706] min-h-[460px] select-none cursor-grab active:cursor-grabbing flex items-center justify-center"
          onMouseDown={(e) => {
            setIsDragging(true);
            dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
          }}
          onMouseMove={(e) => {
            if (!isDragging) return;
            setPan({ x: e.clientX - dragStart.current.x, y: e.clientY - dragStart.current.y });
          }}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
        >
          <div className="absolute top-3 left-3 z-10 rounded-md bg-[#090C0A]/90 border border-zinc-800 px-2.5 py-1 text-[11px] font-mono text-zinc-300">
            Drag to pan · Click any highlighted zone on the actual schematic or Group tabs A–F
          </div>

          <div
            className="relative inline-block transition-transform duration-150 ease-out p-4"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'center center',
            }}
          >
            <div className="relative">
              <img
                src={REAL_CIRCUIT_DIAGRAM_PATH}
                alt="Actual Master Hardware Circuit Diagram for ESP32 RFID Attendance System"
                referrerPolicy="no-referrer"
                draggable={false}
                className="max-w-full max-h-[540px] w-auto h-auto rounded-lg border border-zinc-800 block"
              />

              {showHotspots &&
                CIRCUIT_GROUPS.map((group) => {
                  const active = selectedGroupId === group.id;
                  return (
                    <motion.button
                      key={group.id}
                      type="button"
                      animate={active ? { scale: [1, 1.015, 1] } : { scale: 1 }}
                      transition={active ? { duration: 2, repeat: Infinity, ease: 'easeInOut' } : undefined}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedGroupId(group.id);
                      }}
                      title={group.title}
                      aria-label={`Select ${group.title}`}
                      className={`absolute rounded-md transition-colors cursor-pointer ${
                        active
                          ? 'border-2 border-[#00E676] bg-[#00E676]/18 shadow-[0_0_24px_rgba(0,230,118,0.28)]'
                          : 'border border-orange-400/45 bg-black/15 hover:border-[#00E676] hover:bg-[#00E676]/10'
                      }`}
                      style={{
                        left: `${group.hotspot.left}%`,
                        top: `${group.hotspot.top}%`,
                        width: `${group.hotspot.width}%`,
                        height: `${group.hotspot.height}%`,
                      }}
                    >
                      <span
                        className={`absolute -top-5 left-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold whitespace-nowrap ${
                          active
                            ? 'bg-gradient-to-r from-[#00E676] to-[#FF6B1A] text-black'
                            : 'bg-zinc-900/95 text-orange-300 border border-orange-500/40'
                        }`}
                      >
                        {group.id}
                      </span>
                    </motion.button>
                  );
                })}
            </div>
          </div>
        </div>

        {/* Selected Component Detail Frosted Glass Card with Floating 3D Cutout */}
        <div className="xl:col-span-4 rounded-xl border border-white/12 glass-surface glass-sheen p-6 flex flex-col justify-between space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedGroup.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.22 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                <div>
                  <div className="text-xs font-mono text-pink-300">
                    Selected Wiring Group {selectedGroup.id}
                  </div>
                  <h3 className="text-lg font-semibold text-white mt-0.5">{selectedGroup.componentName}</h3>
                </div>
                <div className="perspective-stage shrink-0">
                  <div className="animate-float-rotate-3d h-16 w-20 rounded-xl border border-white/20 bg-white/95 p-1 shadow-[0_12px_28px_rgba(0,230,118,0.2)] flex items-center justify-center overflow-hidden">
                    <RealComponentCrop
                      region={selectedGroup.hotspot}
                      alt={selectedGroup.componentName}
                      className={
                        (selectedGroup.hotspot.width / selectedGroup.hotspot.height) * (16 / 9) >= 1.25
                          ? 'w-full rounded'
                          : 'h-full rounded'
                      }
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-zinc-400 mb-1.5">GPIO Connections</div>
                <ul className="space-y-1 font-mono text-xs text-emerald-200">
                  {selectedGroup.gpioConnections.map((line) => (
                    <li key={line} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#00E676] shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-xs font-semibold text-zinc-400 mb-1.5">Power Connections</div>
                <ul className="space-y-1 font-mono text-xs text-orange-300">
                  {selectedGroup.powerConnections.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-xs font-semibold text-zinc-400 mb-1.5">Signal &amp; Integrity Notes</div>
                <ul className="space-y-1 text-xs text-zinc-300">
                  {selectedGroup.signalConnections.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-xs font-semibold text-zinc-400 mb-1">Function</div>
                <p className="text-sm text-zinc-100 leading-relaxed">{selectedGroup.functionSummary}</p>
              </div>

              <div>
                <div className="text-xs font-semibold text-zinc-400 mb-1">Verification Reference</div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{selectedGroup.explanation}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="rounded-lg border border-zinc-800 bg-[#050706] p-3.5 flex items-start gap-2.5 text-xs text-zinc-300">
            <Info className="h-4 w-4 text-[#00E676] shrink-0 mt-0.5" />
            <span>
              Non-strapping GPIOs only (4, 5, 18, 19, 21, 22, 23, 25, 27, 32, 33). RC522 strictly uses 3.3V and Star Common GND.
            </span>
          </div>
        </div>
      </div>

      {/* Discrepancy Audit Table: Circuit Diagram vs PDF Engineering Report */}
      <div id="circuit-discrepancies" className="space-y-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-orange-400 shrink-0" />
          <h3 className="text-lg font-semibold text-white">
            Circuit Diagram vs. Engineering Report Audit Findings
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-zinc-400">
          Direct cross-check between the uploaded Circuit Diagram PNG and the 20-page PDF Engineering Report (preserving both sources transparently without silent edits).
        </p>
        <div className="overflow-x-auto rounded-xl border border-white/12 glass-surface glass-sheen">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-white/10 bg-black/40 text-xs font-mono text-zinc-300">
              <tr>
                <th className="py-3 px-4">Item</th>
                <th className="py-3 px-4">Circuit Diagram (PNG)</th>
                <th className="py-3 px-4">PDF Report</th>
                <th className="py-3 px-4">Engineering Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {DIAGRAM_VS_REPORT_DISCREPANCIES.map((d) => (
                <tr key={d.topic} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4 font-semibold text-orange-300">{d.topic}</td>
                  <td className="py-3 px-4 text-zinc-200">{d.circuitDiagramValue}</td>
                  <td className="py-3 px-4 text-zinc-200">{d.pdfReportValue}</td>
                  <td className="py-3 px-4 text-zinc-300">{d.impactAndNote}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed GPIO Pin Mapping Table */}
      <div id="circuit-gpio-table" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-semibold text-white">Complete Hardware Pin Allocation Table (Report Page 4 &amp; Schematic)</h3>
          <span className="text-xs font-mono text-pink-300">13 Verified Connections</span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/12 glass-surface glass-sheen">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-white/10 bg-black/40 text-xs font-mono text-zinc-400">
              <tr>
                <th className="py-3 px-4">Module</th>
                <th className="py-3 px-4">Module Pin</th>
                <th className="py-3 px-4">ESP32 Pin</th>
                <th className="py-3 px-4">Bus / Signal</th>
                <th className="py-3 px-4">Voltage</th>
                <th className="py-3 px-4">Notes</th>
                <th className="py-3 px-4">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/70">
              {GPIO_PIN_TABLE.map((row) => (
                <tr key={`${row.module}-${row.modulePin}`} className="hover:bg-zinc-900/50 transition-colors">
                  <td className="py-2.5 px-4 font-medium text-zinc-100 whitespace-nowrap">{row.module}</td>
                  <td className="py-2.5 px-4 font-mono text-zinc-300 whitespace-nowrap">{row.modulePin}</td>
                  <td className="py-2.5 px-4 font-mono font-semibold text-[#34F585] whitespace-nowrap tabular-nums">
                    {row.esp32Gpio}
                  </td>
                  <td className="py-2.5 px-4 text-zinc-300 whitespace-nowrap">{row.busOrSignal}</td>
                  <td className="py-2.5 px-4 font-mono text-xs text-orange-300 whitespace-nowrap">{row.voltageLevel}</td>
                  <td className="py-2.5 px-4 text-zinc-300">{row.notes}</td>
                  <td className="py-2.5 px-4 font-mono text-[11px] text-zinc-400 whitespace-nowrap">{row.sourceRef}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
