import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CalendarHeart, ChevronDown, Coffee, Sparkles, Star } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import MenuCard from '../components/MenuCard';
import { ease, PageTransition, Reveal } from '../components/Motion';
import { Flourish, SectionHeading } from '../components/Ornaments';
import SmartImage from '../components/SmartImage';
import { useMenu } from '../context/MenuContext';
import { CATEGORIES } from '../data/menuData';
import { useLang } from '../i18n';

const CATEGORY_IMAGES = {
  breakfast: '/images/menu/breakfast/breakfast-02.jpeg',
  sandwiches: '/images/menu/sandwiches/sandwich-03.jpeg',
  cakes: '/images/menu/cakes/framboisier.jpg',
  desserts: '/images/menu/desserts/dessert-01.jpeg',
  coffee: '/images/menu/coffee/coffee-01.jpeg',
};

const REVIEWS = [
  { name: 'Fatima A.', text: 'Like having breakfast in Versailles. The quiche is unreal and the porcelain is just beautiful.', stars: 5 },
  { name: 'James R.', text: 'Best croissant in Manama, hands down. The rose latte is now my weekend ritual.', stars: 5 },
  { name: 'Noor K.', text: 'The Fondant Trianon with crème anglaise… I dream about it. Lovely staff and stunning interiors.', stars: 5 },
];

export default function Home() {
  const { publicItems } = useMenu();
  const { t, isRTL } = useLang();
  const titleWords = t('Café Trianon').split(' ');
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '60%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const featured = publicItems.filter((i) => i.featured && i.available !== false).slice(0, 6);

  return (
    <PageTransition>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section ref={heroRef} className="relative h-[100svh] min-h-[640px] overflow-hidden">
        <motion.div style={{ y: bgY }} className="absolute inset-0">
          <img src="/images/menu/breakfast/breakfast-02.jpeg" alt="" className="h-full w-full animate-kenburns object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-cocoa-900/70 via-cocoa-900/40 to-cocoa-900/80" />
        <div className="absolute -start-32 top-1/4 h-96 w-96 animate-blob rounded-full bg-blush-400/30 blur-3xl" />
        <div className="absolute -end-24 bottom-10 h-96 w-96 animate-blob rounded-full bg-gold-400/25 blur-3xl [animation-delay:4s]" />

        <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease }}
            className="font-script text-4xl text-gold-300 md:text-5xl"
          >
            {t('Bienvenue au')}
          </motion.p>
          <h1 className="mt-2 flex flex-wrap justify-center gap-x-5 font-display text-6xl font-semibold text-white md:text-8xl lg:text-9xl">
            {titleWords.map((w, i) => (
              <span key={w} className="overflow-hidden pb-2">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%', rotate: 4 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ delay: 0.5 + i * 0.15, duration: 1, ease }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 1 }}
            className="mt-6 max-w-2xl font-serif text-xl text-white/85 md:text-2xl"
          >
            {t('A French salon de thé in the heart of Bahrain: buttery viennoiseries, delicate pâtisserie and coffee served in gold-rimmed porcelain.')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8, ease }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <Link to="/menu" className="btn-gold px-8 py-4 text-base">
              {t('Explore the menu')} <ArrowRight size={18} className="rtl:-scale-x-100" />
            </Link>
            <Link to="/reservations" className="btn glass-dark px-8 py-4 text-base hover:bg-white/20">
              <CalendarHeart size={18} /> {t('Book a table')}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="glass-dark mt-14 hidden gap-8 rounded-3xl px-8 py-4 md:flex"
          >
            {[
              ['45+', 'French recipes'],
              ['4.9★', 'Guest rating'],
              ['7:30', 'Opens daily'],
            ].map(([k, v]) => (
              <div key={v} className="text-center">
                <p className="font-display text-2xl text-gold-300">{k}</p>
                <p className="text-xs uppercase tracking-widest text-white/70">{t(v)}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.a
          href="#categories"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/80"
          aria-label={t('Scroll down')}
        >
          <ChevronDown size={32} />
        </motion.a>
      </section>

      {/* ── Categories ───────────────────────────────────── */}
      <section id="categories" className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <SectionHeading
            eyebrow={t('La Carte')}
            title={t('From sunrise to l’heure du thé')}
            subtitle={t('Five little chapters of French indulgence. Pick one and let us spoil you.')}
          />
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-5 md:gap-6">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08}>
              <Link to={`/menu?category=${c.id}`} className="group relative block aspect-[3/4] overflow-hidden rounded-[2rem] shadow-glass">
                <SmartImage src={CATEGORY_IMAGES[c.id]} alt={t(c.label)} className="absolute inset-0" imgClassName="transition-transform duration-[1.4s] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900/80 via-cocoa-900/10 to-transparent" />
                <div className="glass-dark absolute inset-x-3 bottom-3 rounded-2xl p-3 text-center transition-all duration-500 group-hover:bottom-5">
                  <p className="font-script text-xl text-gold-300">{t(c.french)}</p>
                  <p className="font-display text-lg text-white">{t(c.label)}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Featured ─────────────────────────────────────── */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 marble" />
        <Flourish className="absolute start-6 top-6 h-24 w-24 opacity-60 rtl:-scale-x-100" />
        <Flourish className="absolute bottom-6 end-6 h-24 w-24 rotate-180 opacity-60 rtl:-scale-x-100" />
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal>
            <SectionHeading
              eyebrow={t('Nos signatures')}
              title={t('Guest favourites')}
              subtitle={t('The dishes our regulars order again and again.')}
            />
          </Reveal>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/menu" className="btn-ghost px-8 py-4">
              {t('See the full menu')} <ArrowRight size={16} className="rtl:-scale-x-100" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Story ────────────────────────────────────────── */}
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2">
        <Reveal className="relative h-[520px]">
          <motion.div whileHover={{ rotate: -2, scale: 1.02 }} className="absolute start-0 top-0 h-[380px] w-[65%] overflow-hidden rounded-[2rem] shadow-2xl">
            <img src="/images/menu/breakfast/breakfast-01.jpeg" alt={t('Quiche on gold-rimmed porcelain')} className="h-full w-full object-cover" />
          </motion.div>
          <motion.div whileHover={{ rotate: 2, scale: 1.02 }} className="absolute bottom-0 end-0 h-[320px] w-[55%] overflow-hidden rounded-[2rem] border-8 border-cream-100 shadow-2xl">
            <img src="/images/menu/coffee/coffee-01.jpeg" alt={t('Rose latte')} className="h-full w-full object-cover" />
          </motion.div>
          <div className="glass absolute bottom-16 start-6 rounded-2xl px-5 py-4">
            <p className="font-script text-3xl text-gold-600">{t('depuis 2019')}</p>
            <p className="text-sm text-cocoa-700/70">{t('Baked fresh every morning')}</p>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="eyebrow">{t('Notre histoire')}</p>
          <h2 className="section-title mt-2">{t('Inspired by Marie-Antoinette’s Petit Trianon')}</h2>
          <p className="mt-6 font-serif text-xl leading-relaxed text-cocoa-700/85">
            {t(
              'Our café borrows its name from the little château in the gardens of Versailles: a place for roses, music and long, unhurried afternoons. We brought that spirit to Bahrain with vintage porcelain, fresh flowers on every table and a kitchen devoted to French classics.',
            )}
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { icon: Sparkles, label: 'Baked daily' },
              { icon: Coffee, label: 'Specialty roast' },
              { icon: Star, label: 'French recipes' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="glass rounded-2xl p-4 text-center">
                <Icon className="mx-auto text-gold-600" />
                <p className="mt-2 text-sm font-medium">{t(label)}</p>
              </div>
            ))}
          </div>
          <Link to="/about" className="btn-blush mt-8">
            {t('Read our story')} <ArrowRight size={16} className="rtl:-scale-x-100" />
          </Link>
        </Reveal>
      </section>

      {/* ── Reviews ──────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <Reveal>
          <SectionHeading eyebrow={t('Mots doux')} title={t('Kind words from our guests')} />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1}>
              <motion.figure whileHover={{ y: -6 }} className="glass h-full rounded-[2rem] p-8">
                <div className="flex gap-1 text-gold-500">
                  {Array.from({ length: r.stars }).map((_, k) => (
                    <Star key={k} size={16} fill="currentColor" />
                  ))}
                </div>
                <blockquote className="mt-4 font-serif text-xl italic leading-snug text-cocoa-800">
                  {isRTL ? `«${t(r.text)}»` : `“${r.text}”`}
                </blockquote>
                <figcaption className="mt-6 font-display text-cocoa-900">{t(r.name)}</figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 pt-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem]">
            <img src="/images/menu/desserts/dessert-03.jpeg" alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-cocoa-900/90 via-cocoa-900/60 to-transparent rtl:bg-gradient-to-l" />
            <div className="relative max-w-xl p-10 md:p-16">
              <p className="font-script text-4xl text-gold-300">{t('Réservez')}</p>
              <h2 className="mt-2 font-display text-4xl text-white md:text-5xl">{t('A table is waiting for you')}</h2>
              <p className="mt-4 font-serif text-xl text-white/80">{t('Birthdays, brunch dates or a quiet afternoon tea. Book in seconds.')}</p>
              <Link to="/reservations" className="btn-gold mt-8 px-8 py-4">
                <CalendarHeart size={18} /> {t('Reserve now')}
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}
