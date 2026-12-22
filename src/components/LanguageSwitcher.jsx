import { motion } from 'framer-motion';
import { useId } from 'react';
import { Languages } from 'lucide-react';
import { LANGUAGES, useLang } from '../i18n';

/**
 * EN | ع pill toggle. `variant="light"` is for dark/photo backgrounds
 * (auth page, transparent navbar over the hero).
 */
export default function LanguageSwitcher({ variant = 'default', className = '' }) {
  const { lang, setLang, t } = useLang();
  const light = variant === 'light';
  // Unique per instance so two switchers on screen never animate into each other.
  const pillId = useId();

  return (
    <div
      role="group"
      aria-label={t('Language')}
      className={`relative inline-flex items-center gap-0.5 rounded-full p-1 text-xs font-semibold backdrop-blur-md ${
        light ? 'border border-white/30 bg-white/10 text-white' : 'border border-white/70 bg-white/50 text-cocoa-800'
      } ${className}`}
    >
      <Languages size={14} className={`mx-1 ${light ? 'text-white/70' : 'text-gold-600'}`} aria-hidden="true" />
      {LANGUAGES.map((l) => {
        const active = l.code === lang;
        return (
          <button
            key={l.code}
            type="button"
            onClick={() => setLang(l.code)}
            aria-pressed={active}
            title={l.label}
            lang={l.code}
            className={`relative min-w-[2.1rem] rounded-full px-2.5 py-1 transition-colors ${
              active ? (light ? 'text-cocoa-900' : 'text-white') : light ? 'text-white/80 hover:text-white' : 'text-cocoa-700/70 hover:text-cocoa-900'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`lang-pill-${pillId}`}
                className={`absolute inset-0 rounded-full ${light ? 'bg-white' : 'bg-gradient-to-br from-gold-400 to-gold-600'}`}
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{l.short}</span>
          </button>
        );
      })}
    </div>
  );
}
