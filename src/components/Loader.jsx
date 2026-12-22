import { motion } from 'framer-motion';
import { useLang } from '../i18n';
import { Logo } from './Ornaments';

export default function Loader({ full = false, label = 'Un instant…' }) {
  const { t } = useLang();
  return (
    <div className={`flex flex-col items-center justify-center gap-4 ${full ? 'min-h-screen' : 'py-24'}`}>
      <motion.div
        animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Logo className="h-16 w-16" />
      </motion.div>
      <p className="font-serif text-lg italic text-cocoa-700/70">{t(label)}</p>
    </div>
  );
}
