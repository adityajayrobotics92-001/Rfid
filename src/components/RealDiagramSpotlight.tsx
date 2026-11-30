import React from 'react';
import { motion } from 'motion/react';

export const REAL_CIRCUIT_DIAGRAM_PATH = '/src/assets/images/clean_circuit_diagram_1796019507511.jpg';
export const REAL_PDF_REPORT_PATH = '/assets/aistudio/RFID_Attendance_System_ESP32_Project_Report_058ec337.pdf';

interface RealDiagramSpotlightProps {
  label: string;
  region: { left: number; top: number; width: number; height: number };
  className?: string;
}

export const RealDiagramSpotlight: React.FC<RealDiagramSpotlightProps> = ({
  label,
  region,
  className = 'w-full',
}) => {
  return (
    <div className={`relative overflow-hidden rounded-xl border border-zinc-800 bg-[#050706] ${className}`}>
      <img
        src={REAL_CIRCUIT_DIAGRAM_PATH}
        alt={`${label} highlighted in the actual project circuit diagram`}
        referrerPolicy="no-referrer"
        className="w-full h-auto block select-none"
      />
      {/* Animated spring highlight frame tracking the selected hardware module */}
      <motion.div
        animate={{
          left: `${region.left}%`,
          top: `${region.top}%`,
          width: `${region.width}%`,
          height: `${region.height}%`,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        className="pointer-events-none absolute border-2 border-[#00E676] bg-[#00E676]/12 rounded-md shadow-[0_0_0_9999px_rgba(4,6,5,0.62)] overflow-visible"
      >
        {/* Subtle vertical optical scan beam inside the active hardware box */}
        <div className="absolute inset-0 overflow-hidden rounded">
          <div className="animate-scan-sweep h-1/4 w-full bg-gradient-to-b from-transparent via-[#00E676]/30 to-transparent" />
        </div>
        <motion.span
          key={label}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute -top-6 left-0 rounded bg-gradient-to-r from-[#00E676] via-pink-400 to-[#FF6B1A] px-2 py-0.5 font-mono text-[10px] font-bold text-black whitespace-nowrap shadow-md"
        >
          {label}
        </motion.span>
      </motion.div>
    </div>
  );
};

interface RealComponentCropProps {
  region: { left: number; top: number; width: number; height: number };
  alt: string;
  className?: string;
}

export const RealComponentCrop: React.FC<RealComponentCropProps> = ({
  region,
  alt,
  className = '',
}) => {
  const aspectRatio = (region.width / region.height) * (16 / 9);
  return (
    <div
      className={`relative overflow-hidden rounded-lg bg-[#080B09] ${className}`}
      style={{ aspectRatio: String(aspectRatio) }}
    >
      <img
        src={REAL_CIRCUIT_DIAGRAM_PATH}
        alt={alt}
        referrerPolicy="no-referrer"
        draggable={false}
        className="absolute top-0 left-0 max-w-none h-auto block select-none pointer-events-none"
        style={{
          width: `${(100 / region.width) * 100}%`,
          transform: `translate(-${region.left}%, -${region.top}%)`,
        }}
      />
    </div>
  );
};
