import React, { useState } from 'react';
import { Code2, AlertCircle, CheckCircle2, ArrowRightLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FIRMWARE_SECTIONS } from '../data/projectData';

const KEYWORDS = new Set([
  'void',
  'bool',
  'int',
  'byte',
  'const',
  'unsigned',
  'long',
  'if',
  'else',
  'return',
  'for',
  'while',
  'true',
  'false',
  'HIGH',
  'LOW',
  'INPUT',
  'OUTPUT',
  'FILE_APPEND',
  'WIFI_STA',
  'WL_CONNECTED',
  'HTTPC_STRICT_FOLLOW_REDIRECTS',
  'String',
  'File',
  'StaticJsonDocument',
  'MFRC522',
  'LiquidCrystal_I2C',
  'WebServer',
  'WiFiClientSecure',
  'HTTPClient',
]);

function highlightLine(line: string): React.ReactNode {
  const commentIndex = line.indexOf('//');
  const codePart = commentIndex >= 0 ? line.slice(0, commentIndex) : line;
  const commentPart = commentIndex >= 0 ? line.slice(commentIndex) : '';

  if (codePart.trim().startsWith('#')) {
    const [directive, ...rest] = codePart.trim().split(/\s+/);
    return (
      <>
        <span className="text-orange-400 font-semibold">{directive}</span>{' '}
        <span className="text-[#34F585]">{rest.join(' ')}</span>
        {commentPart && <span className="text-zinc-500 italic"> {commentPart}</span>}
      </>
    );
  }

  const tokens = codePart.split(/(\s+|[(){}[\];,.<>=+\-!*?:"]|"[^"]*")/g).filter(Boolean);
  return (
    <>
      {tokens.map((tok, i) => {
        if (tok.startsWith('"') && tok.endsWith('"')) {
          return (
            <span key={i} className="text-[#34F585]">
              {tok}
            </span>
          );
        }
        if (KEYWORDS.has(tok)) {
          return (
            <span key={i} className="text-orange-400 font-semibold">
              {tok}
            </span>
          );
        }
        if (/^(0x[0-9a-fA-F]+|\d+)$/.test(tok)) {
          return (
            <span key={i} className="text-amber-300">
              {tok}
            </span>
          );
        }
        if (
          /^(PICC_IsNewCardPresent|PICC_ReadCardSerial|PICC_HaltA|PCD_StopCrypto1|PCD_Init|digitalRead|digitalWrite|pinMode|millis|delay|begin|init|backlight|createChar|setCursor|print|clear|POST|addHeader|setFollowRedirects|setTimeout|getString|serializeJson|deserializeJson|open|printf|close|toUpperCase|trim|substring|status|mode|localIP|toString|end|setInsecure)$/.test(
            tok
          )
        ) {
          return (
            <span key={i} className="text-emerald-200">
              {tok}
            </span>
          );
        }
        return (
          <span key={i} className="text-zinc-200">
            {tok}
          </span>
        );
      })}
      {commentPart && <span className="text-zinc-500 italic">{commentPart}</span>}
    </>
  );
}

export const CodeExplainer: React.FC = () => {
  const [selectedId, setSelectedId] = useState(FIRMWARE_SECTIONS[0].id);
  const [selectedLine, setSelectedLine] = useState<number>(1);

  const section = FIRMWARE_SECTIONS.find((s) => s.id === selectedId) ?? FIRMWARE_SECTIONS[0];
  const lines = section.codeExcerpt.split('\n');
  const activeExplanation = section.lineExplanations.find((l) => l.lineNumber === selectedLine);

  return (
    <div className="space-y-6">
      {/* Provenance Notice */}
      <div className="rounded-xl border border-orange-500/35 bg-gradient-to-r from-orange-500/10 to-[#00E676]/5 p-4 flex items-start gap-3">
        <AlertCircle className="h-5 w-5 text-orange-400 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <span className="font-semibold text-orange-300">Verbatim PDF Report Source Code (Pages 16–19): </span>
          All firmware snippets below come directly from Report Sections 7.4–7.7 (Hardware/Firmware v1.0). Placeholder Wi-Fi credentials on Page 16 are redacted for security, and helper bodies called but omitted from Pages 16–19 (such as <code>updateIdleDisplay()</code>, <code>server.on()</code> REST routes, and LittleFS queue replay) are explicitly noted rather than fabricated.
        </div>
      </div>

      {/* Function / Section Navigation */}
      <div className="flex flex-wrap gap-2">
        {FIRMWARE_SECTIONS.map((item) => {
          const active = item.id === selectedId;
          return (
            <motion.button
              key={item.id}
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setSelectedId(item.id);
                setSelectedLine(item.lineExplanations[0]?.lineNumber ?? 1);
              }}
              className={`relative rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'border-[#00E676] text-black font-semibold'
                  : 'border-zinc-800 black-gradient-card text-zinc-300 hover:border-orange-500/50 hover:text-white'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="codeSectionActivePill"
                  transition={{ type: 'spring', stiffness: 330, damping: 28 }}
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00E676] via-pink-400 to-orange-400"
                />
              )}
              <span className="relative z-10">
                {item.id}. {item.title.replace(/^[A-K]\.\s*/, '')}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Main Split Code Viewer + Explanation Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={section.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch"
        >
          <div className="xl:col-span-7 rounded-xl border border-white/12 glass-surface overflow-hidden flex flex-col">
            <div className="border-b border-white/10 bg-black/35 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-[#00E676]" />
                <span className="text-xs font-mono font-semibold text-zinc-100">{section.codeTitle}</span>
              </div>
              <span
                className={`text-[11px] font-mono ${
                  section.provenance === 'Verbatim from PDF Report' ? 'text-[#34F585]' : 'text-orange-300'
                }`}
              >
                {section.provenance}
              </span>
            </div>

            <div className="p-4 overflow-x-auto flex-1 font-mono text-xs sm:text-[13px] leading-6">
              {lines.map((line, idx) => {
                const lineNum = idx + 1;
                const isSelected = lineNum === selectedLine;
                const hasNote = section.lineExplanations.some((l) => l.lineNumber === lineNum);
                return (
                  <button
                    key={lineNum}
                    type="button"
                    onClick={() => setSelectedLine(lineNum)}
                    className={`relative w-full text-left flex items-start gap-4 px-2.5 py-0.5 rounded transition-colors ${
                      isSelected ? 'bg-[#00E676]/14' : 'hover:bg-zinc-900/60'
                    }`}
                  >
                    <span
                      className={`w-6 text-right select-none tabular-nums shrink-0 ${
                        isSelected ? 'text-[#34F585] font-semibold' : hasNote ? 'text-zinc-400' : 'text-zinc-600'
                      }`}
                    >
                      {lineNum}
                    </span>
                    <span className="whitespace-pre">{line.length > 0 ? highlightLine(line) : ' '}</span>
                  </button>
                );
              })}
            </div>

            <div className="border-t border-zinc-800 black-gradient-card px-4 py-3">
              <div className="text-[11px] font-mono text-orange-300 mb-1">
                Line {selectedLine} Explanation (Click any line above to inspect)
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${section.id}-${selectedLine}`}
                  initial={{ opacity: 0, x: 6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{ duration: 0.14 }}
                  className="text-xs sm:text-sm text-zinc-200"
                >
                  {activeExplanation
                    ? activeExplanation.explanation
                    : 'Structural brace, blank separator, or sequential line inside the report code block.'}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Structured Documentation Panel */}
          <div className="xl:col-span-5 rounded-xl border border-white/12 glass-surface glass-sheen p-5 space-y-5">
            <div>
              <div className="text-xs font-mono text-pink-300 mb-1">{section.provenanceDetail}</div>
              <h3 className="text-lg font-semibold text-white">{section.title}</h3>
            </div>

            <div className="space-y-3">
              <div>
                <div className="text-xs font-semibold text-zinc-400 mb-1">Simple English Explanation</div>
                <p className="text-sm text-zinc-100 leading-relaxed">{section.simpleExplanation}</p>
              </div>
              <div>
                <div className="text-xs font-semibold text-zinc-400 mb-1">Technical Explanation</div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{section.technicalExplanation}</p>
              </div>
              <div>
                <div className="text-xs font-semibold text-zinc-400 mb-1">Role in Complete Project</div>
                <p className="text-xs sm:text-sm text-zinc-300">{section.roleInProject}</p>
              </div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-[#050706] p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                <ArrowRightLeft className="h-3.5 w-3.5 text-orange-400" />
                Inputs &amp; Outputs
              </div>
              <div className="text-xs text-zinc-300">
                <span className="text-zinc-400">Input: </span>
                {section.inputsOutputs.inputs}
              </div>
              <div className="text-xs text-zinc-300">
                <span className="text-zinc-400">Output: </span>
                {section.inputsOutputs.outputs}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-zinc-400 mb-2">Key Functions &amp; Concepts</div>
              <div className="space-y-2">
                {section.keyFunctions.map((fn) => (
                  <div key={fn.name} className="rounded-lg border border-zinc-800 bg-[#050706] p-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <code className="text-xs font-semibold text-[#34F585]">{fn.name}</code>
                      <span className="font-mono text-[11px] text-orange-300">{fn.signature}</span>
                    </div>
                    <p className="text-xs text-zinc-300 mt-1">{fn.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#00E676]/35 bg-[#00E676]/10 p-3 text-xs text-emerald-200 flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#00E676] shrink-0 mt-0.5" />
              <span>
                <strong className="font-semibold">Simple Analogy:</strong> {section.simpleExample}
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
