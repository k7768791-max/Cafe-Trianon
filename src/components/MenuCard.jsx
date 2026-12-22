import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { forwardRef } from 'react';
import { useCart } from '../context/CartContext';
import { useLang } from '../i18n';
import { formatBHD } from '../utils/currency';
import { fadeUp } from './Motion';
import SmartImage from './SmartImage';

const MenuCard = forwardRef(function MenuCard({ item }, ref) {
  const { addItem, setQty, qtyOf, openBag } = useCart();
  const { t, tItem } = useLang();
  const it = tItem(item);
  const qty = qtyOf(item.id);
  const unavailable = item.available === false;

  return (
    <motion.article
      ref={ref}
      layout
      variants={fadeUp}
      initial="hidden"
      animate="show"
      exit="exit"
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="group glass flex flex-col overflow-hidden rounded-[2rem]"
    >
      <div className="relative">
        <SmartImage
          src={item.imageUrl}
          alt={it.name}
          className="aspect-[4/3]"
          imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="glass-strong absolute start-4 top-4 rounded-full px-3 py-1 font-display text-sm font-semibold text-cocoa-900">
          {formatBHD(item.price)}
        </span>
        {item.featured && (
          <span className="absolute end-4 top-4 rounded-full bg-gold-500/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
            {t('Signature')}
          </span>
        )}
        {unavailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-cream-100/70 backdrop-blur-sm">
            <span className="rounded-full bg-cocoa-800 px-4 py-1.5 text-sm text-white">{t('Sold out today')}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl leading-snug text-cocoa-900">{it.name}</h3>
        <p className="mt-2 line-clamp-3 flex-1 font-serif text-[17px] leading-snug text-cocoa-700/80">{it.description}</p>

        <div className="mt-5 flex items-center gap-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {qty === 0 ? (
              <motion.button
                key="add-bag"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileTap={{ scale: 0.95 }}
                disabled={unavailable}
                onClick={() => {
                  addItem(item, 1, { silent: true });
                  openBag();
                }}
                className="btn-gold flex-1 py-2.5"
              >
                <ShoppingBag size={16} /> {t('Add to bag')}
              </motion.button>
            ) : (
              <motion.div
                key="stepper"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-1 items-center justify-between rounded-full bg-blush-100 p-1"
              >
                <button onClick={() => setQty(item.id, qty - 1)} className="rounded-full bg-white p-2 shadow-sm transition hover:bg-blush-200" aria-label={t('Decrease')}>
                  <Minus size={14} />
                </button>
                <motion.span key={qty} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-semibold">
                  {t('{n} in bag', { n: qty })}
                </motion.span>
                <button onClick={() => setQty(item.id, qty + 1)} className="rounded-full bg-white p-2 shadow-sm transition hover:bg-blush-200" aria-label={t('Increase')}>
                  <Plus size={14} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          <motion.button
            whileHover={{ rotate: 90, scale: 1.1 }}
            whileTap={{ scale: 0.85 }}
            disabled={unavailable}
            onClick={() => addItem(item)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-400 text-gold-600 transition hover:bg-gold-500 hover:text-white disabled:opacity-40"
            aria-label={t('Quick add {name}', { name: it.name })}
            title={t('Quick add')}
          >
            <Plus size={18} />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
});

export default MenuCard;
