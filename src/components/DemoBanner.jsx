import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { useState } from 'react';
import { useLang } from '../i18n';
import { DEMO_ADMIN, DEMO_MODE } from '../services/api';

/** Small floating note shown only when Firebase keys are not configured. */
export default function DemoBanner() {
  const { t } = useLang();
  const [open, setOpen] = useState(() => DEMO_MODE && sessionStorage.getItem('ct_demo_dismissed') !== '1');
  // `{file}` is left in place by t() (no vars passed) so the <code> element can be slotted in.
  const [beforeFile, afterFile = ''] = t('Add your Firebase keys to {file} to go live.').split('{file}');

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="glass-strong fixed bottom-4 start-4 z-40 max-w-sm rounded-2xl p-4 text-sm"
        >
          <button
            className="absolute end-2 top-2 rounded-full p-1 hover:bg-white"
            onClick={() => {
              sessionStorage.setItem('ct_demo_dismissed', '1');
              setOpen(false);
            }}
            aria-label={t('Dismiss')}
          >
            <X size={14} />
          </button>
          <p className="flex items-center gap-2 font-semibold text-cocoa-900">
            <Info size={16} className="text-gold-600" /> {t('Demo mode (no Firebase keys yet)')}
          </p>
          <p className="mt-1 text-cocoa-700/80">
            {t('Data is saved in this browser.')} {t('Admin login:')}{' '}
            <span dir="ltr">
              <b>{DEMO_ADMIN.email}</b> / <b>{DEMO_ADMIN.password}</b>
            </span>
            . {beforeFile}
            <code>.env</code>
            {afterFile}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
