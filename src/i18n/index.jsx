// Lightweight i18n for Café Trianon (English / Arabic).
//
// The English text itself is the translation key:  t('Add to bag')
// Arabic strings live in ./ar/*.js. A missing translation falls back to English.
// Placeholders use braces:  t('{n} items', { n: 3 })
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AR from './ar';
import { localizeMenuItem } from './menuAr';

export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN', dir: 'ltr' },
  { code: 'ar', label: 'العربية', short: 'ع', dir: 'rtl' },
];

const STORAGE_KEY = 'ct_lang';

const readInitial = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch { /* storage unavailable */ }
  return 'en';
};

// Module-level copy so plain helpers (formatBHD, dates) can follow the language.
let currentLang = readInitial();
export const getLang = () => currentLang;

const interpolate = (text, vars) =>
  vars ? text.replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? vars[k] === 0 ? String(vars[k]) : m)) : text;

/** Translate outside React (services, toasts fired from helpers). */
export const translate = (text, vars) => {
  if (text == null) return '';
  const s = String(text);
  return interpolate(currentLang === 'ar' ? AR[s] ?? s : s, vars);
};

/** Locale for Intl formatting: Arabic words with Western digits, as is common in Bahrain. */
export const intlLocale = () => (currentLang === 'ar' ? 'ar-BH-u-nu-latn' : 'en-GB');

/** Format a date (Date | string | number) for the current language. */
export const formatDate = (value, options) => {
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString(intlLocale(), options);
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(currentLang);
  currentLang = lang;
  const meta = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = meta.dir;
    document.title = translate('Café Trianon — Salon de Thé');
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* ignore */ }
  }, [lang, meta.dir]);

  const setLang = useCallback((code) => setLangState(code === 'ar' ? 'ar' : 'en'), []);
  const toggle = useCallback(() => setLangState((l) => (l === 'ar' ? 'en' : 'ar')), []);
  // Recreated on language change so consumers that memoise on `t` refresh too.
  const t = useCallback((text, vars) => translate(text, vars), [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const value = useMemo(
    () => ({
      lang,
      dir: meta.dir,
      isRTL: meta.dir === 'rtl',
      setLang,
      toggle,
      t,
      formatDate,
      /** Arabic name/description for demo menu items; admin-written text is shown as is. */
      tItem: (item) => (lang === 'ar' ? localizeMenuItem(item) : item),
    }),
    [lang, meta.dir, setLang, toggle, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>');
  return ctx;
}
