import React, { useRef, useState } from 'react';
import { Fingerprint, CreditCard, Wifi, WifiOff, Volume2, VolumeX, RefreshCw, Database } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface SimLogEntry {
  id: number;
  time: string;
  uid: string;
  student: string;
  direction: 'Check-In' | 'Check-Out';
  delivery: 'Synced to Sheet' | 'Queued (/offline_queue.json)';
}

const SAMPLE_CARDS = [
  { uid: '5A C2 89 1F', student: 'SK Raihan (Report Sample)' },
  { uid: '3B 8F 12 A4', student: 'Alex Rivera (Report Sample)' },
  { uid: 'F1 04 77 9C', student: 'Sarah Jenkins (Report Sample)' },
];

export const TouchCheckInSim: React.FC = () => {
  const [mode, setMode] = useState<'Check-In' | 'Check-Out'>('Check-In');
  const [touchSignalHigh, setTouchSignalHigh] = useState(false);
  const [touchPulseKey, setTouchPulseKey] = useState(0);
  const [rfPulseKey, setRfPulseKey] = useState(0);
  const [debounceLocked, setDebounceLocked] = useState(false);
  const [wifiOnline, setWifiOnline] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [lcdLines, setLcdLines] = useState<[string, string]>(['Mode: Check-In  ', 'Tap RFID Card.. ']);
  const [ledStatus, setLedStatus] = useState<'idle' | 'green' | 'red'>('idle');
  const [logs, setLogs] = useState<SimLogEntry[]>([]);
  const [offlineQueue, setOfflineQueue] = useState<SimLogEntry[]>([]);
  const lastTouchRef = useRef<number>(0);

  const playBeep = (freq = 2200, duration = 0.08) => {
    if (!soundEnabled || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = freq;
      gain.gain.value = 0.05;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore blocked audio
    }
  };

  const handleTouchPad = () => {
    const now = Date.now();
    setTouchSignalHigh(true);
    setTouchPulseKey((k) => k + 1);
    window.setTimeout(() => setTouchSignalHigh(false), 260);

    // Matches TOUCH_DEBOUNCE_MS = 250 in Report Page 16
    if (now - lastTouchRef.current < 250) {
      setDebounceLocked(true);
      window.setTimeout(() => setDebounceLocked(false), 250);
      return;
    }

    lastTouchRef.current = now;
    const nextMode = mode === 'Check-In' ? 'Check-Out' : 'Check-In';
    setMode(nextMode);
    setLcdLines([`Mode: ${nextMode.padEnd(10, ' ')}`, 'Tap RFID Card.. ']);
    playBeep(1850, 0.04);
  };

  const handleCardTap = (card: { uid: string; student: string }) => {
    setRfPulseKey((k) => k + 1);
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const entry: SimLogEntry = {
      id: Date.now(),
      time: timestamp,
      uid: card.uid,
      student: card.student,
      direction: mode,
      delivery: wifiOnline ? 'Synced to Sheet' : 'Queued (/offline_queue.json)',
    };

    setLogs((prev) => [entry, ...prev].slice(0, 8));
    if (!wifiOnline) {
      setOfflineQueue((prev) => [...prev, entry]);
      setLedStatus('red');
      setLcdLines([`Card:${card.uid.slice(0, 10)} `, 'Saved to Offline']);
      playBeep(1200, 0.14);
    } else {
      setLedStatus('green');
      setLcdLines([card.student.split(' (')[0].padEnd(16, ' ').slice(0, 16), `${mode} OK     `]);
      playBeep(2400, 0.08);
    }

    window.setTimeout(() => {
      setLedStatus('idle');
      setLcdLines([`Mode: ${mode.padEnd(10, ' ')}`, 'Tap RFID Card.. ']);
    }, 1800);
  };

  const handleToggleWifi = () => {
    const nextOnline = !wifiOnline;
    setWifiOnline(nextOnline);
    if (nextOnline && offlineQueue.length > 0) {
      const syncedIds = new Set(offlineQueue.map((q) => q.id));
      setLogs((prev) =>
        prev.map((item) => (syncedIds.has(item.id) ? { ...item, delivery: 'Synced to Sheet' } : item))
      );
      setOfflineQueue([]);
      setLedStatus('green');
      setLcdLines(['WiFi Restored!  ', 'Queue Synced OK ']);
      playBeep(2600, 0.09);
      window.setTimeout(() => {
        setLedStatus('idle');
        setLcdLines([`Mode: ${mode.padEnd(10, ' ')}`, 'Tap RFID Card.. ']);
      }, 1800);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-white/12 glass-surface glass-sheen p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
          <div>
            <div className="text-xs font-mono bg-gradient-to-r from-[#34F585] via-pink-400 to-orange-400 bg-clip-text text-transparent">
              Interactive Exhibition Simulation
            </div>
            <h3 className="text-lg font-semibold text-white">
              Virtual TTP223 Touch Switch, RFID Tap &amp; LittleFS Offline Simulator
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <motion.button
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={handleToggleWifi}
              className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                wifiOnline
                  ? 'border-[#00E676]/45 bg-[#00E676]/12 text-[#34F585]'
                  : 'border-orange-500/50 bg-orange-500/12 text-orange-300'
              }`}
            >
              {wifiOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
              {wifiOnline ? 'Wi-Fi: Connected' : 'Wi-Fi: Disconnected (Offline Mode)'}
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#050706] px-3 py-2 text-xs text-zinc-300 hover:bg-zinc-900 transition-colors"
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-orange-400" /> : <VolumeX className="h-3.5 w-3.5" />}
              {soundEnabled ? 'Buzzer Audio ON' : 'Buzzer Audio Muted'}
            </motion.button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl border border-white/12 bg-black/35 backdrop-blur-md p-4 space-y-3 perspective-stage">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-200">1. TTP223 Capacitive Touch Pad (GPIO 4)</span>
                <span className="font-mono text-[11px] text-pink-300">
                  {touchSignalHigh ? 'GPIO 4 = HIGH (3.3V)' : 'GPIO 4 = LOW (0V)'}
                </span>
              </div>

              <div className="animate-float-rotate-a">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  type="button"
                  onClick={handleTouchPad}
                  className={`relative overflow-hidden w-full rounded-xl border py-5 px-4 flex flex-col items-center justify-center gap-2 transition-colors ${
                    touchSignalHigh
                      ? 'border-[#00E676] bg-gradient-to-br from-[#00E676]/25 via-pink-500/15 to-orange-500/20 text-white'
                      : 'border-white/15 glass-surface glass-sheen text-zinc-100 hover:border-pink-400/70'
                  }`}
                >
                  {touchPulseKey > 0 && (
                    <motion.span
                      key={touchPulseKey}
                      initial={{ scale: 0.3, opacity: 0.65 }}
                      animate={{ scale: 2.2, opacity: 0 }}
                      transition={{ duration: 0.55, ease: 'easeOut' }}
                      className="pointer-events-none absolute w-24 h-24 rounded-full border-2 border-[#00E676]"
                    />
                  )}
                  <Fingerprint className="h-9 w-9 text-pink-400" />
                  <span className="text-sm font-semibold">Touch to Toggle Mode</span>
                  <span className="font-mono text-xs text-[#34F585]">Active Mode: {mode}</span>
                </motion.button>
              </div>

              <AnimatePresence>
                {debounceLocked && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs font-mono text-orange-300"
                  >
                    Debounce guard active (TOUCH_DEBOUNCE_MS = 250ms cooldown).
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="rounded-xl border border-white/12 bg-black/35 backdrop-blur-md p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-zinc-200">
                <span>2. Tap a Sample 13.56 MHz RFID Card (Report Page 10)</span>
                {rfPulseKey > 0 && (
                  <motion.span
                    key={rfPulseKey}
                    initial={{ opacity: 1, scale: 0.85 }}
                    animate={{ opacity: 0, scale: 1.15 }}
                    transition={{ duration: 0.6 }}
                    className="font-mono text-[10px] text-[#34F585]"
                  >
                    RF READ
                  </motion.span>
                )}
              </div>
              <div className="space-y-2">
                {SAMPLE_CARDS.map((card, idx) => {
                  const iconColor =
                    idx === 0 ? 'text-[#00E676]' : idx === 1 ? 'text-pink-400' : 'text-orange-400';
                  const hoverColor =
                    idx === 0
                      ? 'hover:border-[#00E676]'
                      : idx === 1
                      ? 'hover:border-pink-400'
                      : 'hover:border-orange-400';
                  return (
                    <motion.button
                      key={card.uid}
                      type="button"
                      whileHover={{ x: 4, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleCardTap(card)}
                      className={`w-full rounded-lg border border-white/12 glass-surface glass-sheen ${hoverColor} px-3.5 py-2.5 flex items-center justify-between text-left transition-colors`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className="animate-float-rotate-b inline-flex shrink-0"
                          style={{ animationDelay: `${idx * -1.1}s` }}
                        >
                          <CreditCard className={`h-4 w-4 ${iconColor}`} />
                        </span>
                        <span>
                          <span className="block text-xs font-medium text-zinc-100">{card.student}</span>
                          <span className="block font-mono text-[11px] text-orange-300">UID: {card.uid}</span>
                        </span>
                      </span>
                      <span className="text-xs font-mono text-[#34F585]">Tap Card</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 perspective-stage">
              <div className="sm:col-span-2 animate-float-rotate-a">
                <motion.div
                  key={`${lcdLines[0]}-${lcdLines[1]}`}
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.18 }}
                  className="rounded-xl border border-[#00E676]/45 bg-[#06180E]/85 backdrop-blur-lg p-4 font-mono shadow-[0_14px_32px_rgba(0,230,118,0.14)]"
                >
                  <div className="text-[11px] text-[#34F585]/80 mb-1.5">16x2 I2C LCD (0x27)</div>
                  <div className="text-base sm:text-lg text-emerald-200 tracking-wider whitespace-pre">
                    {lcdLines[0]}
                  </div>
                  <div className="text-base sm:text-lg text-[#34F585] tracking-wider whitespace-pre">
                    {lcdLines[1]}
                  </div>
                </motion.div>
              </div>

              <div className="animate-float-rotate-b rounded-xl border border-white/12 glass-surface glass-sheen p-4 flex flex-col justify-between">
                <div className="text-xs text-pink-300 font-semibold">LED Indicators</div>
                <div className="space-y-2 font-mono text-xs mt-2">
                  <motion.div
                    animate={ledStatus === 'green' ? { scale: [1, 1.05, 1] } : { scale: 1 }}
                    transition={{ duration: 0.35 }}
                    className={ledStatus === 'green' ? 'text-[#34F585] font-semibold' : 'text-zinc-500'}
                  >
                    {ledStatus === 'green' ? '● GREEN ON (G32)' : '○ GREEN OFF'}
                  </motion.div>
                  <motion.div
                    animate={ledStatus === 'red' ? { scale: [1, 1.05, 1] } : { scale: 1 }}
                    transition={{ duration: 0.35 }}
                    className={ledStatus === 'red' ? 'text-orange-400 font-semibold' : 'text-zinc-500'}
                  >
                    {ledStatus === 'red' ? '▲ OFFLINE / ALERT (G33)' : '○ RED OFF'}
                  </motion.div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/12 bg-black/35 backdrop-blur-md p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Database className="h-4 w-4 text-orange-400" />
                <div>
                  <div className="text-xs font-semibold text-zinc-200">
                    LittleFS Queue (<code>/offline_queue.json</code>):{' '}
                    <span className="font-mono text-[#34F585] tabular-nums">{offlineQueue.length}</span> pending record(s)
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    Disconnect Wi-Fi above, scan cards, then reconnect Wi-Fi to simulate reconnect sync.
                  </div>
                </div>
              </div>
              {logs.length > 0 && (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => {
                    setLogs([]);
                    setOfflineQueue([]);
                  }}
                  className="inline-flex items-center gap-1 rounded-md border border-zinc-800 px-2.5 py-1.5 text-[11px] text-zinc-300 hover:bg-zinc-900"
                >
                  <RefreshCw className="h-3 w-3" />
                  Clear Sim Log
                </motion.button>
              )}
            </div>

            <div className="rounded-xl border border-zinc-800 bg-[#050706] overflow-hidden">
              <div className="border-b border-zinc-800 px-4 py-2.5 flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-300">Illustrative Simulation Output Log</span>
                <span className="text-[11px] font-mono text-zinc-500">Demo Only</span>
              </div>
              {logs.length === 0 ? (
                <div className="p-6 text-center text-xs text-zinc-500">
                  Tap the TTP223 touch pad or scan a sample card to observe the simulated Check-In / Check-Out workflow.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-zinc-800 text-zinc-400 font-mono">
                      <tr>
                        <th className="py-2 px-3">Time</th>
                        <th className="py-2 px-3">UID</th>
                        <th className="py-2 px-3">Direction</th>
                        <th className="py-2 px-3">Delivery</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/60 font-mono">
                      <AnimatePresence initial={false}>
                        {logs.map((entry) => (
                          <motion.tr
                            key={entry.id}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.22 }}
                          >
                            <td className="py-2 px-3 text-zinc-400 tabular-nums">{entry.time}</td>
                            <td className="py-2 px-3 text-[#34F585]">{entry.uid}</td>
                            <td className="py-2 px-3 text-zinc-100">{entry.direction}</td>
                            <td
                              className={`py-2 px-3 ${
                                entry.delivery === 'Synced to Sheet' ? 'text-[#34F585]' : 'text-orange-300'
                              }`}
                            >
                              {entry.delivery}
                            </td>
                          </motion.tr>
                        ))}
                      </AnimatePresence>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
