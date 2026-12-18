import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownUp, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Loader from '../components/Loader';
import MenuCard from '../components/MenuCard';
import { ease, PageTransition } from '../components/Motion';
import { Divider } from '../components/Ornaments';
import { useMenu } from '../context/MenuContext';
import { CATEGORIES } from '../data/menuData';

const SORTS = {
  featured: { label: 'Recommended', fn: (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.name.localeCompare(b.name) },
  'price-asc': { label: 'Price: low to high', fn: (a, b) => a.price - b.price },
  'price-desc': { label: 'Price: high to low', fn: (a, b) => b.price - a.price },
  'name-asc': { label: 'Name: A → Z', fn: (a, b) => a.name.localeCompare(b.name) },
};

export default function Menu() {
  const { publicItems, loading } = useMenu();
  const [params, setParams] = useSearchParams();
  const active = CATEGORIES.some((c) => c.id === params.get('category')) ? params.get('category') : 'breakfast';
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');

  const counts = useMemo(() => {
    const c = {};
    publicItems.forEach((i) => {
      if (i.available !== false) c[i.category] = (c[i.category] || 0) + 1;
    });
    return c;
  }, [publicItems]);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return publicItems
      .filter((i) => i.available !== false)
      .filter((i) => (q ? `${i.name} ${i.description}`.toLowerCase().includes(q) : i.category === active))
      .sort(SORTS[sort].fn);
  }, [publicItems, active, search, sort]);

  const activeCat = CATEGORIES.find((c) => c.id === active);

  return (
    <PageTransition className="pb-10">
      {/* header */}
      <section className="relative overflow-hidden pb-12 pt-36">
        <div className="absolute -left-20 top-10 h-80 w-80 animate-blob rounded-full bg-leaf-300/40 blur-3xl" />
        <div className="absolute -right-20 top-20 h-80 w-80 animate-blob rounded-full bg-sage-300/40 blur-3xl [animation-delay:3s]" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="eyebrow">
            La Carte
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease }}
            className="font-display text-5xl text-forest-900 md:text-7xl"
          >
            Our Menu
          </motion.h1>
          <Divider className="mt-4" />
          <p className="mt-4 font-serif text-xl text-forest-700/80">All prices in Bahraini Dinar (BHD), inclusive of VAT.</p>
        </div>
      </section>

      {/* sticky controls */}
      <div className="sticky top-20 z-30 mx-auto max-w-7xl px-4 md:top-24">
        <div className="glass-strong rounded-[2rem] p-3">
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {CATEGORIES.map((c) => {
              const isActive = !search && c.id === active;
              return (
                <button
                  key={c.id}
                  onClick={() => {
                    setSearch('');
                    setParams({ category: c.id }, { replace: true });
                  }}
                  className={`relative flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-forest-700 hover:bg-white/60'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cat-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-br from-leaf-400 to-leaf-600 shadow-lg"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative text-lg">{c.icon}</span>
                  <span className="relative">{c.label}</span>
                  <span className={`relative rounded-full px-2 text-xs ${isActive ? 'bg-white/25' : 'bg-leaf-100'}`}>{counts[c.id] || 0}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-700/50" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search the whole menu: croissant, chocolat, latte…"
                className="input rounded-full pl-11"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 hover:bg-white" aria-label="Clear search">
                  <X size={16} />
                </button>
              )}
            </div>
            <div className="relative">
              <ArrowDownUp size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-forest-700/50" />
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="input cursor-pointer appearance-none rounded-full pl-10 pr-8 sm:w-56">
                {Object.entries(SORTS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* grid */}
      <section className="mx-auto max-w-7xl px-6 pt-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={search ? 'search' : active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mb-8 flex items-end justify-between"
          >
            <div>
              <p className="font-script text-3xl text-gold-600">{search ? 'Résultats' : activeCat.french}</p>
              <h2 className="font-display text-3xl text-forest-900">
                {search ? `Results for “${search}”` : activeCat.label}
              </h2>
            </div>
            <p className="text-sm text-forest-700/60">{visible.length} items</p>
          </motion.div>
        </AnimatePresence>

        {loading ? (
          <Loader />
        ) : visible.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-[2rem] py-20 text-center">
            <p className="text-5xl">🥐</p>
            <p className="mt-4 font-display text-2xl">Nothing here yet</p>
            <p className="mt-1 font-serif text-lg text-forest-700/70">Try another category or search term.</p>
          </motion.div>
        ) : (
          <motion.div layout className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visible.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
    </PageTransition>
  );
}
