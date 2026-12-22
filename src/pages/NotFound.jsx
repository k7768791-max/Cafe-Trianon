import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PageTransition } from '../components/Motion';
import { useLang } from '../i18n';

export default function NotFound() {
  const { t } = useLang();
  return (
    <PageTransition className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-28 text-center">
      <motion.p animate={{ rotate: [0, -10, 10, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="text-7xl">🥐</motion.p>
      <p className="mt-4 font-script text-4xl text-gold-600">{t('Oh là là!')}</p>
      <h1 className="font-display text-5xl text-cocoa-900">{t('Page introuvable')}</h1>
      <p className="mt-3 font-serif text-xl text-cocoa-700/70">{t('This page seems to have been eaten. Let’s get you back to the café.')}</p>
      <div className="mt-8 flex gap-3">
        <Link to="/" className="btn-gold">{t('Home')}</Link>
        <Link to="/menu" className="btn-ghost">{t('Menu')}</Link>
      </div>
    </PageTransition>
  );
}
