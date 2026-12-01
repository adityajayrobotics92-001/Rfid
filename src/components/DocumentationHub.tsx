import React, { useState } from 'react';
import { Printer, FileCheck2, Upload, HardDrive, AlertCircle, FileText, ExternalLink, Download } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HARDWARE_COMPONENTS, GPIO_PIN_TABLE, TEST_CASES } from '../data/projectData';
import { REAL_CIRCUIT_DIAGRAM_PATH, REAL_PDF_REPORT_PATH } from './RealDiagramSpotlight';

interface BinInspectResult {
  fileName: string;
  sizeBytes: number;
  sha256: string;
  firstBytesHex: string;
}

export const DocumentationHub: React.FC = () => {
  const [binMeta, setBinMeta] = useState<BinInspectResult | null>(null);
  const [inspectError, setInspectError] = useState('');
  const [showPdfEmbed, setShowPdfEmbed] = useState(false);

  const handleInspectBin = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setInspectError('');
    try {
      const buffer = await file.arrayBuffer();
      const bytes = new Uint8Array(buffer);
      const firstBytesHex = Array.from(bytes.slice(0, 16))
        .map((b) => b.toString(16).padStart(2, '0').toUpperCase())
        .join(' ');
      let sha256 = 'Unavailable in insecure browser context';
      if (window.crypto?.subtle) {
        const hashBuffer = await window.crypto.subtle.digest('SHA-256', buffer);
        sha256 = Array.from(new Uint8Array(hashBuffer))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
      }
      setBinMeta({
        fileName: file.name,
        sizeBytes: file.size,
        sha256,
        firstBytesHex,
      });
    } catch {
      setInspectError('Unable to read the selected binary file.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Real Uploaded Engineering Report & Circuit Diagram Downloads */}
      <motion.div
        whileHover={{ y: -3 }}
        transition={{ duration: 0.2 }}
        className="rounded-xl border border-white/12 glass-surface glass-sheen p-5 space-y-4 no-print"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <FileText className="h-5 w-5 text-[#00E676] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base font-semibold text-white">
                Official Project Engineering Report (20 Pages) &amp; Circuit Diagram
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                Access the attached 20-page Engineering Report PDF and Master Electrical Wiring Schematic used as primary technical references.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={REAL_PDF_REPORT_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#00E676] to-[#16A34A] px-3.5 py-2 text-xs font-semibold text-black hover:from-[#33EB91] hover:to-[#22C55E] transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open 20-Page PDF Report
            </motion.a>
            <motion.a
              whileTap={{ scale: 0.97 }}
              href={REAL_PDF_REPORT_PATH}
              download="RFID_Attendance_System_ESP32_Project_Report.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#050706] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-orange-500/50 transition-colors"
            >
              <Download className="h-3.5 w-3.5 text-orange-400" />
              Download PDF
            </motion.a>
            <motion.a
              whileTap={{ scale: 0.97 }}
              href={REAL_CIRCUIT_DIAGRAM_PATH}
              download="RFID_Attendance_System_ESP32_Circuit_Diagram.png"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#050706] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-[#00E676]/50 transition-colors"
            >
              <Download className="h-3.5 w-3.5 text-[#00E676]" />
              Download Circuit PNG
            </motion.a>
            <motion.button
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => setShowPdfEmbed((s) => !s)}
              className="rounded-lg border border-zinc-800 bg-[#050706] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:bg-zinc-900 transition-colors"
            >
              {showPdfEmbed ? 'Hide Inline PDF' : 'Preview PDF Inline'}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {showPdfEmbed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-lg border border-zinc-800 overflow-hidden bg-[#050706]"
            >
              <iframe
                src={REAL_PDF_REPORT_PATH}
                title="RFID Attendance System 20-Page Engineering Report PDF"
                className="w-full h-[640px]"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Print Toolbar */}
      <motion.div
        whileHover={{ y: -3 }}
        transition={{ duration: 0.2 }}
        className="rounded-xl border border-white/12 glass-surface glass-sheen p-5 flex flex-wrap items-center justify-between gap-4 no-print"
      >
        <div className="space-y-1">
          <h3 className="text-base font-semibold text-white">Print-Friendly Web Documentation Export</h3>
          <p className="text-xs sm:text-sm text-zinc-400">
            Use your browser Print dialog (&ldquo;Save as PDF&rdquo;) to export all interactive tables, pinouts, and audit notes cleanly.
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg border border-orange-500/45 bg-orange-500/12 px-4 py-2.5 text-xs font-semibold text-orange-300 hover:bg-orange-500/22 transition-colors whitespace-nowrap shrink-0"
        >
          <Printer className="h-4 w-4" />
          Print / Save Page as PDF
        </motion.button>
      </motion.div>

      {/* Local BIN Checksum Inspector */}
      <motion.div
        whileHover={{ y: -3 }}
        transition={{ duration: 0.2 }}
        className="rounded-xl border border-white/12 glass-surface glass-sheen p-5 space-y-4 no-print"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <HardDrive className="h-5 w-5 text-orange-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-white">
                Local Firmware Binary Metadata Inspector (RFID_Attendance_System_ESP32_v3.0.0.bin)
              </h4>
              <p className="text-xs text-zinc-400 mt-0.5">
                Inspect exact byte size, SHA-256 checksum, and ESP32 magic header byte (0xE9) of your local .bin file in-browser without claiming source decompilation.
              </p>
            </div>
          </div>

          <label className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#050706] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-[#00E676]/60 cursor-pointer whitespace-nowrap shrink-0 transition-transform active:scale-95">
            <Upload className="h-3.5 w-3.5 text-[#00E676]" />
            <span>Select .bin File</span>
            <input type="file" accept=".bin" onChange={handleInspectBin} className="sr-only" />
          </label>
        </div>

        {inspectError && (
          <p className="text-xs text-orange-400 flex items-center gap-1.5">
            <AlertCircle className="h-3.5 w-3.5" />
            {inspectError}
          </p>
        )}

        <AnimatePresence>
          {binMeta && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-lg border border-zinc-800 bg-[#050706] p-4 font-mono text-xs"
            >
              <div>
                <span className="text-zinc-400 block">Filename</span>
                <span className="text-zinc-100 break-all">{binMeta.fileName}</span>
              </div>
              <div>
                <span className="text-zinc-400 block">Exact Binary Size</span>
                <span className="text-orange-300 tabular-nums">
                  {binMeta.sizeBytes.toLocaleString()} bytes ({(binMeta.sizeBytes / 1024).toFixed(1)} KB)
                </span>
              </div>
              <div className="md:col-span-2">
                <span className="text-zinc-400 block">SHA-256 Digest</span>
                <span className="text-[#34F585] break-all">{binMeta.sha256}</span>
              </div>
              <div className="md:col-span-2">
                <span className="text-zinc-400 block">First 16 Header Bytes (Hex)</span>
                <span className="text-zinc-200">{binMeta.firstBytesHex}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Consolidated Printable Reference Sheet */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2 }}
          className="rounded-xl border border-[#00E676]/25 glass-surface glass-sheen p-5 space-y-3"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <FileCheck2 className="h-4 w-4 text-[#00E676]" />
            Hardware Bill of Materials &amp; Schematic Parts ({HARDWARE_COMPONENTS.length} Items)
          </div>
          <ul className="space-y-1.5 text-xs text-zinc-300">
            {HARDWARE_COMPONENTS.map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-2 border-b border-white/10 pb-1">
                <span>
                  {c.number}. {c.shortName}
                </span>
                <span className="font-mono text-[11px] text-orange-300">{c.voltage}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2 }}
          className="rounded-xl border border-pink-500/25 glass-surface glass-sheen p-5 space-y-3"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <FileCheck2 className="h-4 w-4 text-pink-400" />
            Documentation Package Index
          </div>
          <ul className="space-y-2 text-xs text-zinc-300 leading-relaxed">
            <li>• Primary Technical Reference: Attached 20-page Engineering Report PDF (Hardware v1.0)</li>
            <li>• Master Schematic: Actual Circuit Diagram PNG ({GPIO_PIN_TABLE.length} verified GPIO allocations)</li>
            <li>• Verbatim Source Code: ESP32 C++ (Pages 16–19) &amp; Apps Script Code.gs (Page 14)</li>
            <li>• Discrepancy Audit: Transparent cross-check between schematic PNG, PDF text &amp; v3.0.0 binary name</li>
            <li>• Verification Checklist: {TEST_CASES.length} bench tests (pending physical bench execution)</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
};
