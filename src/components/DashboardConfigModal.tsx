import React, { useState } from 'react';
import { ExternalLink, Globe, X, Check, AlertCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface DashboardConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  dashboardUrl: string;
  onSaveUrl: (url: string) => void;
}

export const DashboardConfigModal: React.FC<DashboardConfigModalProps> = ({
  isOpen,
  onClose,
  dashboardUrl,
  onSaveUrl,
}) => {
  const [inputUrl, setInputUrl] = useState(dashboardUrl);
  const [error, setError] = useState('');

  const validateAndSave = (openAfter: boolean) => {
    const trimmed = inputUrl.trim();
    if (!trimmed) {
      setError('Please enter your actual ESP32 local IP or hosted Live Dashboard URL.');
      return;
    }
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        setError('URL must start with http:// or https://');
        return;
      }
      setError('');
      onSaveUrl(trimmed);
      if (openAfter) {
        window.open(trimmed, '_blank', 'noopener,noreferrer');
      }
      onClose();
    } catch {
      setError('Please enter a valid URL (e.g., http://192.168.1.50 or https://your-dashboard.example).');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dashboard-config-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.94, y: 12, filter: 'blur(4px)' }}
            transition={{ type: 'spring', stiffness: 250, damping: 24 }}
            className="w-full max-w-lg rounded-2xl border border-white/15 glass-surface glass-sheen p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2.5">
                <Globe className="h-5 w-5 text-[#00E676] shrink-0" />
                <h3 id="dashboard-config-title" className="text-lg font-semibold text-white">
                  Configure Live Dashboard URL
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <p className="text-sm text-zinc-300 leading-relaxed">
                This documentation portal does not replace or invent your working attendance dashboard. Enter the actual URL of your ESP32 local web server or hosted dashboard to open it directly.
              </p>

              <div>
                <label htmlFor="live-dashboard-url" className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Existing Dashboard Address
                </label>
                <input
                  id="live-dashboard-url"
                  type="url"
                  value={inputUrl}
                  onChange={(e) => {
                    setInputUrl(e.target.value);
                    setError('');
                  }}
                  placeholder="http://<your-esp32-ip> or https://<your-dashboard-url>"
                  className="w-full rounded-lg border border-zinc-800 bg-[#050706] px-3.5 py-2.5 font-mono text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#00E676] focus:outline-none focus:ring-1 focus:ring-[#00E676]"
                />
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 flex items-center gap-1.5 text-xs text-orange-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {error}
                  </motion.p>
                )}
              </div>

              <p className="text-xs text-zinc-400">
                Saved only in your browser local storage on this device. Leave empty to clear.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-4">
              <motion.button
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => {
                  setInputUrl('');
                  onSaveUrl('');
                  setError('');
                }}
                className="rounded-lg border border-zinc-800 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-900 transition-colors"
              >
                Clear Saved URL
              </motion.button>
              <div className="flex items-center gap-2.5">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => validateAndSave(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-orange-500/45 bg-orange-500/12 px-4 py-2 text-xs font-medium text-orange-300 hover:bg-orange-500/20 transition-colors"
                >
                  <Check className="h-3.5 w-3.5" />
                  Save URL
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => validateAndSave(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#00E676] to-[#16A34A] px-4 py-2 text-xs font-semibold text-black hover:from-[#33EB91] hover:to-[#22C55E] transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Save &amp; Open Dashboard
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
