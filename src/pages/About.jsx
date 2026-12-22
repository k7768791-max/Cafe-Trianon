import { motion, useScroll, useTransform } from 'framer-motion';
import { Coffee, Flower2, Heart, Wheat } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { PageTransition, Reveal } from '../components/Motion';
import { Divider, Flourish, SectionHeading } from '../components/Ornaments';
import { useLang } from '../i18n';

const TIMELINE = [
  ['2019', 'A dream in rose and gold', 'Café Trianon opens its doors in Adliya with twelve tables and one very old espresso machine.'],
  ['2021', 'The quiche heard round the island', 'Our spinach & pumpkin quiche becomes the most-ordered dish on the menu, and still is.'],
  ['2023', 'La pâtisserie', 'We open a dedicated pastry kitchen for fraisiers, opéras and our signature Fondant Trianon.'],
  ['Today', 'Your salon de thé', 'Order ahead, book a table, or just drop by for a rose latte in vintage porcelain.'],
];

const VALUES = [
  { icon: Wheat, t: 'Baked at dawn', d: 'Every croissant is laminated by hand and baked fresh each morning.' },
  { icon: Flower2, t: 'Fresh flowers', d: 'Roses on every table, changed twice a week.' },
  { icon: Coffee, t: 'Specialty coffee', d: 'Single-origin beans roasted for us in small batches.' },
  { icon: Heart, t: 'Made with love', d: 'Recipes from our chef’s grandmother in Lyon.' },
];

const GALLERY = [
  '/images/menu/breakfast/breakfast-04.jpeg',
  '/images/menu/desserts/dessert-02.jpeg',
  '/images/menu/sandwiches/sandwich-04.jpeg',
  '/images/menu/coffee/coffee-02.jpeg',
  '/images/menu/breakfast/breakfast-09.jpeg',
  '/images/menu/sandwiches/sandwich-05.jpeg',
];

export default function About() {
  const { t } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 80]);

  return (
    <PageTransition>
      <section className="relative h-[70vh] min-h-[480px] overflow-hidden">
        <img src="/images/menu/desserts/dessert-03.jpeg" alt="" className="absolute inset-0 h-full w-full animate-kenburns object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-cocoa-900/60 via-cocoa-900/40 to-cream-100" />
        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-white">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-script text-5xl text-gold-300">{t('Notre histoire')}</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }} className="font-display text-5xl md:text-7xl">
            {t('A little Versailles in Bahrain')}
          </motion.h1>
        </div>
      </section>

      <section ref={ref} className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2">
        <div className="relative h-[540px]">
          <motion.img style={{ y: y1 }} src="/images/menu/breakfast/breakfast-01.jpeg" alt={t('Quiche')} className="absolute start-0 top-0 h-[400px] w-[62%] rounded-[2rem] object-cover shadow-2xl" />
          <motion.img style={{ y: y2 }} src="/images/menu/desserts/dessert-01.jpeg" alt={t('Berry cake')} className="absolute bottom-0 end-0 h-[360px] w-[52%] rounded-[2rem] border-8 border-cream-100 object-cover shadow-2xl" />
          <Flourish className="absolute -start-4 bottom-4 h-24 w-24 opacity-70 rtl:-scale-x-100" />
        </div>
        <Reveal>
          <p className="eyebrow">{t('Bienvenue')}</p>
          <h2 className="section-title mt-1">{t('Where every afternoon feels like a garden party')}</h2>
          <p className="mt-6 font-serif text-xl leading-relaxed text-cocoa-700/85">
            {t(
              'The Petit Trianon was Marie-Antoinette’s escape from court life: a small château surrounded by roses, where she could be herself. Café Trianon is our version of that escape. Mint-green and gold porcelain, marble tables, fresh roses and a menu that celebrates the French art of slowing down.',
            )}
          </p>
          <p className="mt-4 font-serif text-xl leading-relaxed text-cocoa-700/85">
            {t(
              'From our first croissant at 7:30 to the last cup of chocolat chaud, everything is made in-house by a small team who care deeply about doing simple things beautifully.',
            )}
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, t: title, d }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <motion.div whileHover={{ y: -8, rotate: -1 }} className="glass h-full rounded-[2rem] p-7 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blush-200 to-sage-200 text-cocoa-800"><Icon /></div>
                <p className="mt-4 font-display text-xl">{t(title)}</p>
                <p className="mt-2 font-serif text-lg text-cocoa-700/75">{t(d)}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20">
        <Reveal><SectionHeading eyebrow={t('Les années')} title={t('Our journey')} /></Reveal>
        <div className="relative mt-14">
          <div className="absolute start-4 top-0 h-full w-px bg-gradient-to-b from-gold-300 via-gold-500 to-transparent md:start-1/2" />
          {TIMELINE.map(([year, title, text], i) => (
            <Reveal key={year} delay={0.05} className={`relative mb-10 ps-12 md:w-1/2 md:ps-0 ${i % 2 ? 'md:ms-auto md:ps-12' : 'md:pe-12 md:text-end'}`}>
              <span className={`absolute start-2 top-2 h-5 w-5 rounded-full border-4 border-cream-100 bg-gold-500 shadow-glow md:start-auto ${i % 2 ? 'md:-start-2.5' : 'md:-end-2.5'}`} />
              <div className="glass rounded-[2rem] p-6">
                <p className="font-script text-3xl text-gold-600">{t(year)}</p>
                <p className="font-display text-xl">{t(title)}</p>
                <p className="mt-2 font-serif text-lg text-cocoa-700/80">{t(text)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6">
        <Reveal><SectionHeading eyebrow={t('La galerie')} title={t('Moments at Trianon')} /></Reveal>
        <div className="mt-12 columns-2 gap-4 md:columns-3">
          {GALLERY.map((src, i) => (
            <Reveal key={src} delay={i * 0.05} className="mb-4 break-inside-avoid">
              <motion.div whileHover={{ scale: 1.03 }} className="overflow-hidden rounded-[1.5rem] shadow-glass">
                <img src={src} alt="" loading="lazy" className="w-full object-cover transition duration-700 hover:scale-110" />
              </motion.div>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Divider />
          <Link to="/reservations" className="btn-gold mt-6 px-8 py-4">{t('Come and visit us')}</Link>
        </div>
      </section>
    </PageTransition>
  );
}
