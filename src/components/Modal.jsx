import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useLang } from '../i18n';
import { ease } from './Motion';

export default function Modal({ open, onClose, title, children, maxWidth = 'max-w-2xl' }) {
  const { t } = useLang();
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  // Portal to <body> so page transitions (transform/filter) can't trap the fixed overlay.
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div className="absolute inset-0 bg-cocoa-900/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            className={`glass-strong relative max-h-[90vh] w-full ${maxWidth} overflow-y-auto rounded-3xl p-6 md:p-8`}
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease }}
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-display text-2xl text-cocoa-900">{title}</h3>
              <button onClick={onClose} className="rounded-full p-2 transition hover:rotate-90 hover:bg-white/80" aria-label={t('Close')}>
                <X size={20} />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
