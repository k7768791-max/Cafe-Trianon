import { AnimatePresence, motion } from 'framer-motion';
import { Bike, Check, Loader2, ShoppingBag, Store, UtensilsCrossed } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { ease, PageTransition } from '../components/Motion';
import { Divider } from '../components/Ornaments';
import SmartImage from '../components/SmartImage';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useMenu } from '../context/MenuContext';
import { useLang } from '../i18n';
import { isDataUrl } from '../utils/image';
import api from '../services/api';
import { formatBHD, roundBHD } from '../utils/currency';

const TYPES = [
  { id: 'dine-in', label: 'Dine-in', icon: UtensilsCrossed, hint: 'Served to your table' },
  { id: 'pickup', label: 'Pickup', icon: Store, hint: 'Ready in ~20 minutes' },
  { id: 'delivery', label: 'Delivery', icon: Bike, hint: '{fee} delivery fee' },
];
const DELIVERY_FEE = 0.5;
const VAT_RATE = 0.1; // Bahrain VAT 10%, prices are VAT-inclusive

export default function Checkout() {
  const { user } = useAuth();
  const { items, subtotal, clear, setQty } = useCart();
  const { imageOf } = useMenu();
  const { t, tItem } = useLang();
  const [type, setType] = useState('pickup');
  const [form, setForm] = useState({ name: user?.name || '', phone: '', address: '', table: '', time: '', notes: '', payment: 'card' });
  const [busy, setBusy] = useState(false);
  const [placed, setPlaced] = useState(null);

  const fee = type === 'delivery' ? DELIVERY_FEE : 0;
  const total = roundBHD(subtotal + fee);
  const vat = roundBHD(total - total / (1 + VAT_RATE));
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!items.length) return;
    if (!form.name.trim() || !/^[+\d\s-]{8,}$/.test(form.phone)) {
      toast.error(t('Please enter your name and a valid phone number.'));
      return;
    }
    if (type === 'delivery' && form.address.trim().length < 5) {
      toast.error(t('Please enter a delivery address.'));
      return;
    }
    setBusy(true);
    try {
      const id = await api.createOrder({
        userId: user.uid,
        userEmail: user.email,
        customerName: form.name.trim(),
        phone: form.phone.trim(),
        type,
        address: type === 'delivery' ? form.address.trim() : '',
        table: type === 'dine-in' ? form.table.trim() : '',
        pickupTime: type === 'pickup' ? form.time : '',
        notes: form.notes.trim(),
        payment: form.payment,
        // Never copy uploaded (data-URL) photos into orders: Firestore docs are limited to 1 MiB.
        items: items.map(({ id: itemId, name, price, qty, imageUrl }) => ({ id: itemId, name, price, qty, imageUrl: isDataUrl(imageUrl) ? '' : imageUrl })),
        subtotal,
        deliveryFee: fee,
        total,
      });
      setPlaced({ id, total });
      clear();
    } catch (err) {
      toast.error(t(err.message || 'Could not place the order.'));
    } finally {
      setBusy(false);
    }
  };

  if (placed) {
    return (
      <PageTransition className="flex min-h-screen items-center justify-center px-6 pt-28">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, ease }} className="glass-strong relative max-w-lg overflow-hidden rounded-[2.5rem] p-10 text-center">
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-2 w-2 rounded-full"
              style={{ left: '50%', top: '30%', background: ['#c49a45', '#e08fa3', '#7fb79f'][i % 3] }}
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{ x: Math.cos((i / 18) * Math.PI * 2) * 180, y: Math.sin((i / 18) * Math.PI * 2) * 140, opacity: 0 }}
              transition={{ duration: 1.4, ease: 'easeOut', delay: 0.3 }}
            />
          ))}
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.2 }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-600 text-white shadow-glow"
          >
            <Check size={40} />
          </motion.div>
          <p className="mt-6 font-script text-4xl text-gold-600">{t('Merci beaucoup!')}</p>
          <h1 className="font-display text-3xl text-cocoa-900">{t('Your order is placed')}</h1>
          <p className="mt-3 font-serif text-xl text-cocoa-700/80">
            {t('Order')} <b>#{placed.id.slice(-6).toUpperCase()}</b> · {formatBHD(placed.total)}. {t('You can follow its status live in “My orders”.')}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/my-orders" className="btn-gold">{t('Track my order')}</Link>
            <Link to="/menu" className="btn-ghost">{t('Back to menu')}</Link>
          </div>
        </motion.div>
      </PageTransition>
    );
  }

  if (!items.length) {
    return (
      <PageTransition className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-28 text-center">
        <div className="rounded-full bg-blush-100 p-6 text-blush-500"><ShoppingBag size={44} /></div>
        <h1 className="mt-6 font-display text-3xl">{t('Your bag is empty')}</h1>
        <p className="mt-2 font-serif text-xl text-cocoa-700/70">{t('Add a few treats from the menu to check out.')}</p>
        <Link to="/menu" className="btn-gold mt-6">{t('Browse the menu')}</Link>
      </PageTransition>
    );
  }

  return (
    <PageTransition className="mx-auto max-w-7xl px-6 pt-32">
      <div className="text-center">
        <p className="eyebrow">{t('L’addition')}</p>
        <h1 className="section-title">{t('Checkout')}</h1>
        <Divider className="mt-3" />
      </div>

      <form onSubmit={submit} className="mt-12 grid gap-8 lg:grid-cols-[1fr_420px]">
        <div className="space-y-6">
          <section className="glass rounded-[2rem] p-6 md:p-8">
            <h2 className="font-display text-2xl">{t('How would you like it?')}</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {TYPES.map(({ id, label, icon: Icon, hint }) => (
                <button
                  type="button"
                  key={id}
                  onClick={() => setType(id)}
                  className={`relative rounded-2xl border p-4 text-start transition ${type === id ? 'border-gold-400 bg-white/80' : 'border-white/70 bg-white/30 hover:bg-white/50'}`}
                >
                  {type === id && <motion.span layoutId="type-ring" className="absolute inset-0 rounded-2xl ring-2 ring-gold-400" />}
                  <Icon className={type === id ? 'text-gold-600' : 'text-cocoa-700/60'} />
                  <p className="mt-2 font-semibold">{t(label)}</p>
                  <p className="text-xs text-cocoa-700/60">{t(hint, { fee: formatBHD(DELIVERY_FEE) })}</p>
                </button>
              ))}
            </div>
          </section>

          <section className="glass rounded-[2rem] p-6 md:p-8">
            <h2 className="font-display text-2xl">{t('Your details')}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="c-name">{t('Full name')}</label>
                <input id="c-name" className="input" value={form.name} onChange={set('name')} required />
              </div>
              <div>
                <label className="label" htmlFor="c-phone">{t('Phone')}</label>
                <input id="c-phone" className="input" placeholder={t('+973 3xxx xxxx')} value={form.phone} onChange={set('phone')} required />
              </div>
              <AnimatePresence mode="popLayout">
                {type === 'delivery' && (
                  <motion.div key="addr" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="sm:col-span-2">
                    <label className="label" htmlFor="c-addr">{t('Delivery address')}</label>
                    <input id="c-addr" className="input" placeholder={t('Flat, building, road, block, area')} value={form.address} onChange={set('address')} />
                  </motion.div>
                )}
                {type === 'dine-in' && (
                  <motion.div key="table" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                    <label className="label" htmlFor="c-table">{t('Table number (optional)')}</label>
                    <input id="c-table" className="input" placeholder={t('e.g. 12')} value={form.table} onChange={set('table')} />
                  </motion.div>
                )}
                {type === 'pickup' && (
                  <motion.div key="time" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                    <label className="label" htmlFor="c-time">{t('Pickup time')}</label>
                    <input id="c-time" type="time" className="input" value={form.time} onChange={set('time')} />
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="c-notes">{t('Notes for the kitchen')}</label>
                <textarea id="c-notes" rows={3} className="input resize-none" placeholder={t('Allergies, extra napkins, birthday candle…')} value={form.notes} onChange={set('notes')} />
              </div>
            </div>
          </section>

          <section className="glass rounded-[2rem] p-6 md:p-8">
            <h2 className="font-display text-2xl">{t('Payment')}</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                ['card', 'Card on collection / delivery'],
                ['cash', 'Cash'],
              ].map(([id, label]) => (
                <label key={id} className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${form.payment === id ? 'border-gold-400 bg-white/80' : 'border-white/70 bg-white/30'}`}>
                  <input type="radio" name="payment" value={id} checked={form.payment === id} onChange={set('payment')} className="accent-gold-500" />
                  {t(label)}
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs text-cocoa-700/60">{t('Demo project: no real payment is taken.')}</p>
          </section>
        </div>

        <aside className="glass-strong h-fit rounded-[2rem] p-6 lg:sticky lg:top-28">
          <h2 className="font-display text-2xl">{t('Order summary')}</h2>
          <ul className="mt-5 max-h-80 space-y-3 overflow-y-auto pe-1">
            {items.map((i) => (
              <li key={i.id} className="flex items-center gap-3">
                <SmartImage src={i.imageUrl || imageOf(i.id)} alt={tItem(i).name} className="h-14 w-14 shrink-0 rounded-xl" />
                <div className="flex-1">
                  <p className="text-sm font-medium leading-tight">{tItem(i).name}</p>
                  <div className="mt-1 flex items-center gap-2 text-xs text-cocoa-700/60">
                    <button type="button" onClick={() => setQty(i.id, i.qty - 1)} className="rounded-full bg-blush-100 px-2">−</button>
                    {i.qty}
                    <button type="button" onClick={() => setQty(i.id, i.qty + 1)} className="rounded-full bg-blush-100 px-2">+</button>
                  </div>
                </div>
                <p className="text-sm font-semibold">{formatBHD(i.price * i.qty)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-2 border-t border-cocoa-800/10 pt-4 text-sm">
            <div className="flex justify-between"><span>{t('Subtotal')}</span><span>{formatBHD(subtotal)}</span></div>
            <div className="flex justify-between"><span>{t('Delivery')}</span><span>{fee ? formatBHD(fee) : t('Free')}</span></div>
            <div className="flex justify-between text-cocoa-700/60"><span>{t('Includes VAT (10%)')}</span><span>{formatBHD(vat)}</span></div>
            <div className="flex items-end justify-between pt-2">
              <span className="font-serif text-xl">{t('Total')}</span>
              <motion.span key={total} initial={{ scale: 1.15 }} animate={{ scale: 1 }} className="font-display text-3xl text-cocoa-900">
                {formatBHD(total)}
              </motion.span>
            </div>
          </div>
          <button type="submit" disabled={busy} className="btn-gold mt-6 w-full py-4 text-base">
            {busy && <Loader2 size={18} className="animate-spin" />} {t('Place order · {total}', { total: formatBHD(total) })}
          </button>
        </aside>
      </form>
    </PageTransition>
  );
}
