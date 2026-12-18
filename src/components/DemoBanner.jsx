import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { useState } from 'react';
import { DEMO_ADMIN, DEMO_MODE } from '../services/api';

/** Small floating note shown only when Firebase keys are not configured. */
export default function DemoBanner() {
  const [open, setOpen] = useState(() => DEMO_MODE && sessionStorage.getItem('ct_demo_dismissed') !== '1');

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="glass-strong fixed bottom-4 left-4 z-40 max-w-sm rounded-2xl p-4 text-sm"
        >
          <button
            className="absolute right-2 top-2 rounded-full p-1 hover:bg-white"
            onClick={() => {
              sessionStorage.setItem('ct_demo_dismissed', '1');
              setOpen(false);
            }}
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
          <p className="flex items-center gap-2 font-semibold text-forest-900">
            <Info size={16} className="text-gold-600" /> Demo mode (no Firebase keys yet)
          </p>
          <p className="mt-1 text-forest-700/80">
            Data is saved in this browser. Admin login: <b>{DEMO_ADMIN.email}</b> / <b>{DEMO_ADMIN.password}</b>. Add your
            Firebase keys to <code>.env</code> to go live.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
