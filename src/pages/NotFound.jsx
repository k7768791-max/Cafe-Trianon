import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PageTransition } from '../components/Motion';

export default function NotFound() {
  return (
    <PageTransition className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-28 text-center">
      <motion.p animate={{ rotate: [0, -10, 10, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="text-7xl">🥐</motion.p>
      <p className="mt-4 font-script text-4xl text-gold-600">Oh là là!</p>
      <h1 className="font-display text-5xl text-forest-900">Page introuvable</h1>
      <p className="mt-3 font-serif text-xl text-forest-700/70">This page seems to have been eaten. Let’s get you back to the café.</p>
      <div className="mt-8 flex gap-3">
        <Link to="/" className="btn-gold">Home</Link>
        <Link to="/menu" className="btn-ghost">Menu</Link>
      </div>
    </PageTransition>
  );
}
