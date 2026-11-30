import React, { useState } from 'react';
import { Wifi, WifiOff, ArrowRight, Database, Cloud } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

type DiagramTab =
  | 'hardware'
  | 'software'
  | 'network'
  | 'dataflow'
  | 'firmware-flow'
  | 'offline-flow';

const DIAGRAM_TABS: { id: DiagramTab; label: string; summary: string }[] = [
  {
    id: 'hardware',
    label: '1. Hardware Architecture (Report Page 1 & 4)',
    summary: 'Physical buses (VSPI, 100 kHz I2C, GPIO) and 5V/3.3V decoupled power rails anchored on ESP32-WROOM-32.',
  },
  {
    id: 'software',
    label: '2. Dual-Core Software Stack (Report Page 1 & 15)',
    summary: 'FreeRTOS Core 1 real-time I/O and Core 0 networking, LittleFS flash queue, and Async/HTTP WebServer.',
  },
  {
    id: 'network',
    label: '3. Network & API Architecture (Report Page 5, 10–14)',
    summary: 'Station + Captive Portal fallback (192.168.4.1), local REST dashboard (:80), and LockService Google Apps Script.',
  },
  {
    id: 'dataflow',
    label: '4. Attendance Data Flow (Report Page 6)',
    summary: 'Deterministic sub-120ms local read/feedback followed by HTTPS JSON upload or LittleFS NDJSON buffering.',
  },
  {
    id: 'firmware-flow',
    label: '5. Firmware Execution Flow (Report Pages 16–19)',
    summary: 'setup() hardware enumeration transitioning into loop() touch polling, MFRC522 read, and logAttendance().',
  },
  {
    id: 'offline-flow',
    label: '6. Offline LittleFS Queue Flow (Report Pages 6, 11, 19)',
    summary: 'Append-only NDJSON writes to /offline_queue.json during Wi-Fi outages and automatic replay on reconnect.',
  },
];

export const ArchitectureDiagrams: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DiagramTab>('hardware');
  const [offlineScenario, setOfflineScenario] = useState<'online' | 'disconnected' | 'reconnecting'>('online');

  const currentTab = DIAGRAM_TABS.find((t) => t.id === activeTab) ?? DIAGRAM_TABS[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {DIAGRAM_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <motion.button
              key={tab.id}
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveTab(tab.id)}
              className={`relative rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'border-[#00E676] text-black font-semibold'
                  : 'border-zinc-800 black-gradient-card text-zinc-300 hover:border-orange-500/50 hover:text-white'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="architectureTabPill"
                  transition={{ type: 'spring', stiffness: 330, damping: 28 }}
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00E676] via-pink-400 to-orange-400"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </motion.button>
          );
        })}
      </div>

      <div className="rounded-xl border border-white/12 glass-surface glass-sheen p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <h3 className="text-lg font-semibold text-white">{currentTab.label}</h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">{currentTab.summary}</p>
          </div>
          {activeTab === 'offline-flow' && (
            <div className="flex flex-wrap items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => setOfflineScenario('online')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium border ${
                  offlineScenario === 'online'
                    ? 'border-[#00E676] bg-[#00E676]/15 text-[#34F585]'
                    : 'border-zinc-800 text-zinc-300'
                }`}
              >
                <Wifi className="h-3.5 w-3.5" />
                Wi-Fi Online
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => setOfflineScenario('disconnected')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium border ${
                  offlineScenario === 'disconnected'
                    ? 'border-orange-500 bg-orange-500/15 text-orange-300'
                    : 'border-zinc-800 text-zinc-300'
                }`}
              >
                <WifiOff className="h-3.5 w-3.5" />
                Wi-Fi Dropped
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => setOfflineScenario('reconnecting')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium border ${
                  offlineScenario === 'reconnecting'
                    ? 'border-[#00E676] bg-gradient-to-r from-[#00E676]/15 to-orange-500/15 text-white'
                    : 'border-zinc-800 text-zinc-300'
                }`}
              >
                <Cloud className="h-3.5 w-3.5" />
                Reconnect &amp; Sync
              </motion.button>
            </div>
          )}
        </div>

        <div className="w-full overflow-x-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
            >
              {activeTab === 'hardware' && (
                <svg viewBox="0 0 860 360" className="w-full min-w-[640px] h-auto" role="img" aria-label="Hardware Block Diagram">
                  <defs>
                    <linearGradient id="blkBg" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#070C09" />
                      <stop offset="55%" stopColor="#050606" />
                      <stop offset="100%" stopColor="#120B07" />
                    </linearGradient>
                    <linearGradient id="greenOrangeStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00E676" />
                      <stop offset="50%" stopColor="#FF4D9D" />
                      <stop offset="100%" stopColor="#FF6B1A" />
                    </linearGradient>
                  </defs>
                  <rect width="860" height="360" rx="8" fill="url(#blkBg)" />
                  <rect x="30" y="45" width="210" height="84" rx="8" fill="#0B110D" stroke="#00E676" strokeWidth="1.5" />
                  <text x="135" y="75" textAnchor="middle" fill="#4ADE80" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">MFRC522 RFID (3.3V)</text>
                  <text x="135" y="96" textAnchor="middle" fill="#E4E4E7" fontSize="10" fontFamily="JetBrains Mono, monospace">VSPI: G5, G18, G19, G23</text>
                  <text x="135" y="113" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">RST: GPIO 27 · 13.56 MHz</text>

                  <rect x="30" y="155" width="210" height="72" rx="8" fill="#130B10" stroke="#FF4D9D" strokeWidth="1.5" />
                  <text x="135" y="185" textAnchor="middle" fill="#F472B6" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">TTP223 Touch Sensor</text>
                  <text x="135" y="206" textAnchor="middle" fill="#4ADE80" fontSize="10" fontFamily="JetBrains Mono, monospace">Active HIGH → GPIO 4</text>

                  <rect x="30" y="252" width="210" height="72" rx="8" fill="#120C08" stroke="#FF6B1A" strokeWidth="1.5" />
                  <text x="135" y="282" textAnchor="middle" fill="#FB923C" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">5V Input &amp; Decoupling</text>
                  <text x="135" y="303" textAnchor="middle" fill="#E4E4E7" fontSize="10" fontFamily="JetBrains Mono, monospace">3.3V LDO + Cap + Star GND</text>

                  <rect x="325" y="85" width="210" height="190" rx="12" fill="#0C120E" stroke="url(#greenOrangeStroke)" strokeWidth="2.4" />
                  <text x="430" y="150" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontFamily="Outfit, sans-serif" fontWeight="700">ESP32-WROOM-32</text>
                  <text x="430" y="175" textAnchor="middle" fill="#4ADE80" fontSize="11" fontFamily="JetBrains Mono, monospace">Dual-Core 240MHz · Wi-Fi</text>
                  <text x="430" y="198" textAnchor="middle" fill="#F472B6" fontSize="10" fontFamily="JetBrains Mono, monospace">4 MB Flash (1,472KB LittleFS)</text>
                  <text x="430" y="218" textAnchor="middle" fill="#FDBA74" fontSize="10" fontFamily="JetBrains Mono, monospace">Embedded WebServer (:80)</text>

                  <rect x="620" y="45" width="210" height="84" rx="8" fill="#130B10" stroke="#FF4D9D" strokeWidth="1.5" />
                  <text x="725" y="75" textAnchor="middle" fill="#F472B6" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">16x2 I2C LCD (0x27)</text>
                  <text x="725" y="96" textAnchor="middle" fill="#E4E4E7" fontSize="10" fontFamily="JetBrains Mono, monospace">SDA: G21 · SCL: G22</text>
                  <text x="725" y="113" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">5V VIN · 3.3V Pull-Ups</text>

                  <rect x="620" y="155" width="210" height="72" rx="8" fill="#0B110D" stroke="#00E676" strokeWidth="1.5" />
                  <text x="725" y="185" textAnchor="middle" fill="#4ADE80" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">Green &amp; Red LEDs</text>
                  <text x="725" y="206" textAnchor="middle" fill="#E4E4E7" fontSize="10" fontFamily="JetBrains Mono, monospace">G32 &amp; G33 (220R Both)</text>

                  <rect x="620" y="252" width="210" height="72" rx="8" fill="#120C08" stroke="#FF6B1A" strokeWidth="1.5" />
                  <text x="725" y="282" textAnchor="middle" fill="#FB923C" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">Active Buzzer (85 dBA)</text>
                  <text x="725" y="303" textAnchor="middle" fill="#E4E4E7" fontSize="10" fontFamily="JetBrains Mono, monospace">GPIO 25 · Isolated GND</text>

                  <path d="M 240 87 H 325" stroke="#00E676" strokeWidth="2.2" className="animate-packet-flow" />
                  <path d="M 240 191 H 325" stroke="#FF4D9D" strokeWidth="2.2" className="animate-packet-flow" />
                  <path d="M 240 288 H 282 V 230 H 325" fill="none" stroke="#FF6B1A" strokeWidth="2.2" className="animate-packet-flow" />
                  <path d="M 535 125 H 577 V 87 H 620" fill="none" stroke="#FF4D9D" strokeWidth="2.2" className="animate-packet-flow" />
                  <path d="M 535 191 H 620" stroke="#00E676" strokeWidth="2.2" className="animate-packet-flow" />
                  <path d="M 535 235 H 577 V 288 H 620" fill="none" stroke="#FF6B1A" strokeWidth="2.2" className="animate-packet-flow" />
                </svg>
              )}

              {activeTab === 'software' && (
                <svg viewBox="0 0 860 360" className="w-full min-w-[640px] h-auto" role="img" aria-label="Dual-Core Software Architecture">
                  <defs>
                    <linearGradient id="swBg" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#070C09" />
                      <stop offset="100%" stopColor="#120B07" />
                    </linearGradient>
                  </defs>
                  <rect width="860" height="360" rx="8" fill="url(#swBg)" />
                  <rect x="50" y="28" width="370" height="146" rx="8" fill="#0B110D" stroke="#00E676" strokeWidth="1.6" />
                  <text x="235" y="54" textAnchor="middle" fill="#4ADE80" fontSize="13" fontFamily="Outfit, sans-serif" fontWeight="700">
                    Core 1: Real-Time I/O (Report Page 1 &amp; 15)
                  </text>
                  <text x="235" y="80" textAnchor="middle" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    vTaskRFIDPoll (20 Hz / 50 ms · Priority 3)
                  </text>
                  <text x="235" y="102" textAnchor="middle" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    vTaskTouchUI (50 Hz / 20 ms · Priority 2)
                  </text>
                  <text x="235" y="126" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    PCF8574 LCD Driver · LEDs &amp; Buzzer (&lt;100ms)
                  </text>
                  <text x="235" y="148" textAnchor="middle" fill="#4ADE80" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    Pushes AttendanceRecord_t → xQueueAttendanceEvents
                  </text>

                  <path d="M 420 101 H 440" stroke="#00E676" strokeWidth="2.5" className="animate-packet-flow" />

                  <rect x="440" y="28" width="370" height="146" rx="8" fill="#120C08" stroke="#FF6B1A" strokeWidth="1.6" />
                  <text x="625" y="54" textAnchor="middle" fill="#FB923C" fontSize="13" fontFamily="Outfit, sans-serif" fontWeight="700">
                    Core 0: Network &amp; Flash (Report Page 1 &amp; 15)
                  </text>
                  <text x="625" y="80" textAnchor="middle" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    vTaskCloudSync (Event-Driven · 8192B Stack)
                  </text>
                  <text x="625" y="102" textAnchor="middle" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    vTaskWebServer (Port 80 · Gzipped UI &lt;24KB)
                  </text>
                  <text x="625" y="126" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    WiFi STA + Captive Portal AP (192.168.4.1)
                  </text>
                  <text x="625" y="148" textAnchor="middle" fill="#FDBA74" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    LittleFS NDJSON Queue (/offline_queue.json)
                  </text>

                  <rect x="50" y="196" width="760" height="68" rx="8" fill="#0B0E0C" stroke="#3F3F46" strokeWidth="1.4" />
                  <text x="430" y="224" textAnchor="middle" fill="#F4F4F5" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                    4 MB SPI Flash Partition Map (Report Page 11)
                  </text>
                  <text x="430" y="246" textAnchor="middle" fill="#A1A1AA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                    app0 (1,280 KB) · app1 (1,280 KB) · littlefs (1,472 KB) · nvs (20 KB)
                  </text>

                  <rect x="50" y="282" width="760" height="50" rx="8" fill="#080A09" stroke="#27272A" strokeWidth="1.2" />
                  <text x="430" y="312" textAnchor="middle" fill="#A1A1AA" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    Task Watchdog Timer (TWDT 8-sec reset) · Arduino-ESP32 Core · FreeRTOS Kernel
                  </text>
                </svg>
              )}

              {activeTab === 'network' && (
                <svg viewBox="0 0 860 340" className="w-full min-w-[640px] h-auto" role="img" aria-label="Network Architecture Diagram">
                  <defs>
                    <linearGradient id="netBg" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#070C09" />
                      <stop offset="100%" stopColor="#120B07" />
                    </linearGradient>
                  </defs>
                  <rect width="860" height="340" rx="8" fill="url(#netBg)" />
                  <rect x="40" y="105" width="200" height="130" rx="10" fill="#0B110D" stroke="#00E676" strokeWidth="2" />
                  <text x="140" y="150" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontFamily="Outfit, sans-serif" fontWeight="700">ESP32 Terminal</text>
                  <text x="140" y="174" textAnchor="middle" fill="#4ADE80" fontSize="10.5" fontFamily="JetBrains Mono, monospace">WebServer :80 (Gzip)</text>
                  <text x="140" y="194" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">WiFiClientSecure</text>

                  <rect x="315" y="115" width="170" height="110" rx="10" fill="#0C0E0D" stroke="#52525B" strokeWidth="1.5" />
                  <text x="400" y="158" textAnchor="middle" fill="#F4F4F5" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">2.4 GHz Wi-Fi</text>
                  <text x="400" y="180" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">STA or AP 192.168.4.1</text>

                  <rect x="565" y="38" width="255" height="112" rx="10" fill="#120C08" stroke="#FF6B1A" strokeWidth="1.5" />
                  <text x="692" y="68" textAnchor="middle" fill="#FB923C" fontSize="13" fontFamily="Outfit, sans-serif" fontWeight="700">Admin Web Dashboard</text>
                  <text x="692" y="90" textAnchor="middle" fill="#E4E4E7" fontSize="9.5" fontFamily="JetBrains Mono, monospace">GET /api/status · /api/logs (2s)</text>
                  <text x="692" y="108" textAnchor="middle" fill="#E4E4E7" fontSize="9.5" fontFamily="JetBrains Mono, monospace">POST /api/enroll · /clear · /config</text>
                  <text x="692" y="128" textAnchor="middle" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace">HTTP Basic Auth + SHA-256 (p.10)</text>

                  <rect x="565" y="190" width="255" height="112" rx="10" fill="#0B110D" stroke="#00E676" strokeWidth="1.5" />
                  <text x="692" y="220" textAnchor="middle" fill="#4ADE80" fontSize="13" fontFamily="Outfit, sans-serif" fontWeight="700">Google Apps Script</text>
                  <text x="692" y="242" textAnchor="middle" fill="#E4E4E7" fontSize="10" fontFamily="JetBrains Mono, monospace">HTTPS POST + LockService (10s)</text>
                  <text x="692" y="264" textAnchor="middle" fill="#4ADE80" fontSize="11" fontFamily="JetBrains Mono, monospace">→ Attendance_Logs + Student_List</text>

                  <path d="M 240 170 H 315" stroke="#00E676" strokeWidth="2.5" className="animate-packet-flow" />
                  <path d="M 485 145 L 565 95" stroke="#FF6B1A" strokeWidth="2.2" className="animate-packet-flow" />
                  <path d="M 485 195 L 565 245" stroke="#00E676" strokeWidth="2.2" className="animate-packet-flow" />
                </svg>
              )}

              {activeTab === 'dataflow' && (
                <svg viewBox="0 0 880 240" className="w-full min-w-[640px] h-auto" role="img" aria-label="Attendance Data Flow">
                  <defs>
                    <linearGradient id="dfBg" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#070C09" />
                      <stop offset="100%" stopColor="#120B07" />
                    </linearGradient>
                  </defs>
                  <rect width="880" height="240" rx="8" fill="url(#dfBg)" />
                  {[
                    { x: 25, title: '1. RFID Tag', sub: '22 ms Typical (p.6)', color: '#00E676' },
                    { x: 195, title: '2. RC522 VSPI', sub: 'UID Hex String', color: '#FF4D9D' },
                    { x: 365, title: '3. Local UI', sub: '45 ms LCD/LED/Beep', color: '#FF6B1A' },
                    { x: 535, title: '4. HTTPS / Cache', sub: '380 ms TLS / 14 ms FS', color: '#FF4D9D' },
                    { x: 705, title: '5. Google Sheet', sub: '210 ms LockService', color: '#00E676' },
                  ].map((box, i) => (
                    <g key={box.title}>
                      <rect x={box.x} y="65" width="145" height="105" rx="10" fill="#0B0E0C" stroke={box.color} strokeWidth="1.8" />
                      <text x={box.x + 72} y="108" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontFamily="Outfit, sans-serif" fontWeight="700">
                        {box.title}
                      </text>
                      <text x={box.x + 72} y="132" textAnchor="middle" fill="#D4D4D8" fontSize="10" fontFamily="JetBrains Mono, monospace">
                        {box.sub}
                      </text>
                      {i < 4 && (
                        <path
                          d={`M ${box.x + 145} 118 H ${box.x + 170}`}
                          stroke={box.color}
                          strokeWidth="2.5"
                          className="animate-packet-flow"
                        />
                      )}
                    </g>
                  ))}
                </svg>
              )}

              {activeTab === 'firmware-flow' && (
                <svg viewBox="0 0 880 320" className="w-full min-w-[640px] h-auto" role="img" aria-label="Firmware Execution Flow">
                  <defs>
                    <linearGradient id="fwBg" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#070C09" />
                      <stop offset="100%" stopColor="#120B07" />
                    </linearGradient>
                  </defs>
                  <rect width="880" height="320" rx="8" fill="url(#fwBg)" />
                  <rect x="40" y="34" width="190" height="74" rx="8" fill="#0B110D" stroke="#00E676" strokeWidth="1.5" />
                  <text x="135" y="65" textAnchor="middle" fill="#4ADE80" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">setup() (Page 17)</text>
                  <text x="135" y="86" textAnchor="middle" fill="#E4E4E7" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Pins · LCD · SPI · LittleFS · WiFi</text>

                  <rect x="280" y="34" width="190" height="74" rx="8" fill="#120C08" stroke="#FF6B1A" strokeWidth="1.5" />
                  <text x="375" y="65" textAnchor="middle" fill="#FB923C" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">loop() Touch (Page 18)</text>
                  <text x="375" y="86" textAnchor="middle" fill="#E4E4E7" fontSize="9.5" fontFamily="JetBrains Mono, monospace">GPIO 4 · 250ms Debounce · 30ms Chirp</text>

                  <rect x="520" y="34" width="175" height="74" rx="8" fill="#0B110D" stroke="#00E676" strokeWidth="1.5" />
                  <text x="607" y="65" textAnchor="middle" fill="#4ADE80" fontSize="11.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">Card Present?</text>
                  <text x="607" y="86" textAnchor="middle" fill="#E4E4E7" fontSize="9.5" fontFamily="JetBrains Mono, monospace">PICC_ReadCardSerial()</text>

                  <rect x="520" y="160" width="175" height="80" rx="8" fill="#0B110D" stroke="#22C55E" strokeWidth="1.5" />
                  <text x="607" y="192" textAnchor="middle" fill="#4ADE80" fontSize="11.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">Local Feedback</text>
                  <text x="607" y="213" textAnchor="middle" fill="#E4E4E7" fontSize="9.5" fontFamily="JetBrains Mono, monospace">LCD + G32 LED + 2×70ms Beeps</text>

                  <rect x="220" y="160" width="240" height="80" rx="8" fill="#120C08" stroke="#FF6B1A" strokeWidth="1.5" />
                  <text x="340" y="192" textAnchor="middle" fill="#FB923C" fontSize="11.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">logAttendance() (Page 19)</text>
                  <text x="340" y="213" textAnchor="middle" fill="#E4E4E7" fontSize="9.5" fontFamily="JetBrains Mono, monospace">HTTP 200/302 or /offline_queue.json</text>

                  <path d="M 230 71 H 280" stroke="#00E676" strokeWidth="2.2" className="animate-packet-flow" />
                  <path d="M 470 71 H 520" stroke="#FF6B1A" strokeWidth="2.2" className="animate-packet-flow" />
                  <path d="M 607 108 V 160" stroke="#00E676" strokeWidth="2.2" className="animate-packet-flow" />
                  <path d="M 520 200 H 460" stroke="#FF6B1A" strokeWidth="2.2" className="animate-packet-flow" />
                  <path d="M 340 160 V 108" stroke="#FF6B1A" strokeWidth="2.2" className="animate-packet-flow" />
                </svg>
              )}

              {activeTab === 'offline-flow' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <motion.div
                      animate={{ scale: offlineScenario === 'online' ? 1.02 : 0.98, opacity: offlineScenario === 'online' ? 1 : 0.55 }}
                      transition={{ duration: 0.2 }}
                      className={`rounded-xl border p-4 ${
                        offlineScenario === 'online'
                          ? 'border-[#00E676] bg-[#00E676]/10'
                          : 'border-zinc-800 black-gradient-card'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs font-mono text-[#34F585] mb-1.5">
                        <Wifi className="h-4 w-4" />
                        Path 1: Wi-Fi Online
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        Card scanned → StaticJsonDocument&lt;256&gt; built → HTTPS POST succeeds (HTTP 200/302) → LCD prints resolved student name (Report Page 19).
                      </p>
                    </motion.div>

                    <motion.div
                      animate={{ scale: offlineScenario === 'disconnected' ? 1.02 : 0.98, opacity: offlineScenario === 'disconnected' ? 1 : 0.55 }}
                      transition={{ duration: 0.2 }}
                      className={`rounded-xl border p-4 ${
                        offlineScenario === 'disconnected'
                          ? 'border-orange-500 bg-orange-500/12'
                          : 'border-zinc-800 black-gradient-card'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs font-mono text-orange-300 mb-1.5">
                        <Database className="h-4 w-4" />
                        Path 2: Wi-Fi Dropped / 429 / 500
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        queueOfflineRecord() appends NDJSON entry into <code>/offline_queue.json</code> (14 ms flash write) → LCD prints &ldquo;Saved to Offline&rdquo; (Page 6, 19).
                      </p>
                    </motion.div>

                    <motion.div
                      animate={{ scale: offlineScenario === 'reconnecting' ? 1.02 : 0.98, opacity: offlineScenario === 'reconnecting' ? 1 : 0.55 }}
                      transition={{ duration: 0.2 }}
                      className={`rounded-xl border p-4 ${
                        offlineScenario === 'reconnecting'
                          ? 'border-[#00E676] bg-gradient-to-br from-[#00E676]/12 to-orange-500/12'
                          : 'border-zinc-800 black-gradient-card'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs font-mono text-emerald-200 mb-1.5">
                        <ArrowRight className="h-4 w-4 text-orange-400" />
                        Path 3: Reconnect &amp; Atomic Drain
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        Per Report Sections 3.6 &amp; 5.7 (Pages 6, 11), background task replays queued records sequentially and uses atomic <code>/queue.tmp</code> renaming to truncate cleanly.
                      </p>
                    </motion.div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
