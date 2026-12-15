import { motion } from 'framer-motion';

// Figma "smart animate" style easing.
export const ease = [0.22, 1, 0.36, 1];

/** Wraps every route: fades, lifts and un-blurs the page in/out. */
export function PageTransition({ children, className = '' }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none', transform: 'none' } }}
      exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
      transition={{ duration: 0.6, ease }}
      className={className}
    >
      {children}
    </motion.main>
  );
}

/** Reveals its children when they scroll into view. */
export function Reveal({ children, delay = 0, y = 40, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease } },
  exit: { opacity: 0, y: -10, scale: 0.97, transition: { duration: 0.25 } },
};
