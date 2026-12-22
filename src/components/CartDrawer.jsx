import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useMenu } from '../context/MenuContext';
import { useLang } from '../i18n';
import { formatBHD } from '../utils/currency';
import { ease } from './Motion';
import SmartImage from './SmartImage';

export default function CartDrawer() {
  const { items, isOpen, closeBag, setQty, removeItem, subtotal, count } = useCart();
  const { imageOf } = useMenu();
  const navigate = useNavigate();
  const { t, tItem, isRTL } = useLang();
  const s = isRTL ? -1 : 1;

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeBag();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeBag]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-cocoa-900/30 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBag}
          />
          <motion.aside
            className="glass-strong fixed bottom-0 end-0 top-0 z-[61] flex w-full max-w-md flex-col rounded-s-[2rem]"
            initial={{ x: isRTL ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRTL ? '-100%' : '100%' }}
            transition={{ duration: 0.5, ease }}
          >
            <header className="flex items-center justify-between border-b border-cocoa-800/10 p-6">
              <div>
                <p className="font-script text-2xl text-gold-600">{t('Votre panier')}</p>
                <h3 className="font-display text-2xl text-cocoa-900">{t('Your bag ({n})', { n: count })}</h3>
              </div>
              <button onClick={closeBag} className="rounded-full p-2 transition hover:rotate-90 hover:bg-white" aria-label={t('Close bag')}>
                <X size={22} />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 rounded-full bg-blush-100 p-6 text-blush-500">
                    <ShoppingBag size={40} />
                  </div>
                  <p className="font-display text-xl">{t('Your bag is empty')}</p>
                  <p className="mt-1 font-serif text-lg text-cocoa-700/70">{t('Something sweet is waiting on the menu.')}</p>
                  <button
                    onClick={() => {
                      closeBag();
                      navigate('/menu');
                    }}
                    className="btn-gold mt-6"
                  >
                    {t('Browse the menu')}
                  </button>
                </motion.div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map((item) => {
                      const it = tItem(item);
                      return (
                        <motion.li
                          key={item.id}
                          layout
                          initial={{ opacity: 0, x: 40 * s }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 60 * s, height: 0, marginTop: 0 }}
                          transition={{ duration: 0.35, ease }}
                          className="flex gap-4 rounded-2xl bg-white/60 p-3"
                        >
                          <SmartImage src={item.imageUrl || imageOf(item.id)} alt={it.name} className="h-20 w-20 shrink-0 rounded-xl" />
                          <div className="flex flex-1 flex-col">
                            <div className="flex justify-between gap-2">
                              <p className="font-display leading-tight text-cocoa-900">{it.name}</p>
                              <button onClick={() => removeItem(item.id)} className="text-cocoa-700/40 transition hover:text-blush-600" aria-label={t('Remove')}>
                                <Trash2 size={16} />
                              </button>
                            </div>
                            <p className="text-sm text-cocoa-700/60">{t('{price} each', { price: formatBHD(item.price) })}</p>
                            <div className="mt-auto flex items-center justify-between">
                              <div className="flex items-center gap-2 rounded-full bg-blush-100 p-1">
                                <button onClick={() => setQty(item.id, item.qty - 1)} className="rounded-full bg-white p-1.5" aria-label={t('Decrease')}>
                                  <Minus size={12} />
                                </button>
                                <span className="w-5 text-center text-sm font-semibold">{item.qty}</span>
                                <button onClick={() => setQty(item.id, item.qty + 1)} className="rounded-full bg-white p-1.5" aria-label={t('Increase')}>
                                  <Plus size={12} />
                                </button>
                              </div>
                              <p className="font-semibold text-cocoa-900">{formatBHD(item.price * item.qty)}</p>
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <footer className="border-t border-cocoa-800/10 p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-serif text-xl">{t('Subtotal')}</span>
                  <motion.span key={subtotal} initial={{ scale: 1.15 }} animate={{ scale: 1 }} className="font-display text-2xl text-cocoa-900">
                    {formatBHD(subtotal)}
                  </motion.span>
                </div>
                <button
                  onClick={() => {
                    closeBag();
                    navigate('/checkout');
                  }}
                  className="btn-gold w-full py-4 text-base"
                >
                  {t('Proceed to checkout')}
                </button>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
