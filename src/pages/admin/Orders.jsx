import { AnimatePresence, motion } from 'framer-motion';
import { Bike, ChevronDown, Phone, Search, Store, UtensilsCrossed } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import SmartImage from '../../components/SmartImage';
import { useMenu } from '../../context/MenuContext';
import { useLang } from '../../i18n';
import api, { ORDER_STATUSES, STATUS_STYLES } from '../../services/api';
import { formatBHD } from '../../utils/currency';
import { AdminHeader } from './AdminLayout';

const TYPE_ICON = { 'dine-in': UtensilsCrossed, pickup: Store, delivery: Bike };
const NEXT = { pending: 'preparing', preparing: 'ready', ready: 'completed' };
const NEXT_LABEL = { pending: 'Start preparing', preparing: 'Mark ready', ready: 'Complete' };

const SORTS = {
  newest: (a, b) => b.createdAt - a.createdAt,
  oldest: (a, b) => a.createdAt - b.createdAt,
  'total-desc': (a, b) => b.total - a.total,
  'total-asc': (a, b) => a.total - b.total,
};

export default function Orders() {
  const { imageOf } = useMenu();
  const { t, tItem, formatDate } = useLang();
  const [orders, setOrders] = useState(null);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('newest');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(null);

  useEffect(() => api.subscribeOrders((list) => setOrders(list), {}, (e) => toast.error(t(e.message))), []);

  const counts = useMemo(() => {
    const c = { all: orders?.length || 0 };
    ORDER_STATUSES.forEach((s) => (c[s] = orders?.filter((o) => o.status === s).length || 0));
    return c;
  }, [orders]);

  const list = useMemo(() => {
    if (!orders) return [];
    const q = query.trim().toLowerCase();
    return orders
      .filter((o) => filter === 'all' || o.status === filter)
      .filter((o) => !q || `${o.id} ${o.customerName} ${o.phone} ${o.userEmail}`.toLowerCase().includes(q))
      .sort(SORTS[sort]);
  }, [orders, filter, sort, query]);

  const setStatus = async (o, status) => {
    try {
      await api.updateOrderStatus(o.id, status);
      toast.success(t('Order #{id} → {status}', { id: o.id.slice(-6).toUpperCase(), status: t(status) }));
    } catch (err) {
      toast.error(t(err.message));
    }
  };

  return (
    <div>
      <AdminHeader title={t('Orders')} subtitle={t('Live: new orders appear here instantly.')} />

      <div className="glass mb-6 rounded-[2rem] p-3">
        <div className="flex gap-1 overflow-x-auto [scrollbar-width:none]">
          {['all', ...ORDER_STATUSES].map((s) => (
            <button key={s} onClick={() => setFilter(s)} className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium capitalize ${filter === s ? 'text-white' : 'hover:bg-white/60'}`}>
              {filter === s && <motion.span layoutId="order-filter" className="absolute inset-0 rounded-full bg-cocoa-800" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="relative">{t(s === 'all' ? 'All' : s)} <span className="opacity-60">({counts[s]})</span></span>
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search size={16} className="absolute start-4 top-1/2 -translate-y-1/2 text-cocoa-700/50" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} className="input rounded-full py-2 ps-10" placeholder={t('Search by order #, name, phone or email…')} />
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="input rounded-full py-2 sm:w-56" aria-label={t('Sort orders')}>
            <option value="newest">{t('Newest first')}</option>
            <option value="oldest">{t('Oldest first')}</option>
            <option value="total-desc">{t('Total: high → low')}</option>
            <option value="total-asc">{t('Total: low → high')}</option>
          </select>
        </div>
      </div>

      {orders && list.length === 0 && (
        <div className="glass rounded-[2rem] p-12 text-center">
          <p className="text-5xl">🛎️</p>
          <p className="mt-4 font-display text-2xl">{t('No orders here')}</p>
          <p className="text-cocoa-700/70">{t('Place an order from the website. It will pop up here in real time.')}</p>
        </div>
      )}

      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {list.map((o) => {
            const Icon = TYPE_ICON[o.type] || Store;
            const open = expanded === o.id;
            return (
              <motion.div key={o.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} className="glass overflow-hidden rounded-[1.75rem]">
                <button onClick={() => setExpanded(open ? null : o.id)} className="flex w-full flex-wrap items-center gap-4 p-5 text-start">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blush-200 to-gold-300"><Icon size={20} /></div>
                  <div className="min-w-[160px] flex-1">
                    <p className="font-display text-lg">#{o.id.slice(-6).toUpperCase()} · {o.customerName}</p>
                    <p className="text-xs text-cocoa-700/60">
                      {formatDate(o.createdAt, { dateStyle: 'medium', timeStyle: 'short' })} · <span className="capitalize">{t(o.type)}</span> · {t('{n} items', { n: o.items.reduce((s, i) => s + i.qty, 0) })}
                    </p>
                  </div>
                  <span className={`chip capitalize ${STATUS_STYLES[o.status]}`}>{t(o.status)}</span>
                  <p className="w-28 text-end font-display text-xl">{formatBHD(o.total)}</p>
                  <motion.span animate={{ rotate: open ? 180 : 0 }}><ChevronDown size={18} /></motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                      <div className="grid gap-6 border-t border-cocoa-800/10 p-5 md:grid-cols-2">
                        <ul className="space-y-2">
                          {o.items.map((it) => (
                            <li key={it.id} className="flex items-center gap-3 text-sm">
                              <SmartImage src={it.imageUrl || imageOf(it.id)} alt={tItem(it).name} className="h-10 w-10 shrink-0 rounded-lg" />
                              <span className="flex-1">{it.qty}× {tItem(it).name}</span>
                              <span>{formatBHD(it.price * it.qty)}</span>
                            </li>
                          ))}
                          {o.deliveryFee > 0 && <li className="flex justify-between text-sm text-cocoa-700/70"><span>{t('Delivery fee')}</span><span>{formatBHD(o.deliveryFee)}</span></li>}
                        </ul>
                        <div className="space-y-2 text-sm">
                          <p className="flex items-center gap-2"><Phone size={14} /> {o.phone} · {o.userEmail}</p>
                          {o.address && <p><b>{t('Address:')}</b> {o.address}</p>}
                          {o.table && <p><b>{t('Table:')}</b> {o.table}</p>}
                          {o.pickupTime && <p><b>{t('Pickup at:')}</b> {o.pickupTime}</p>}
                          <p><b>{t('Payment:')}</b> <span className="capitalize">{t(o.payment)}</span></p>
                          {o.notes && <p className="rounded-xl bg-blush-100 p-3"><b>{t('Notes:')}</b> {o.notes}</p>}
                          <div className="flex flex-wrap items-center gap-2 pt-3">
                            {NEXT[o.status] && (
                              <button onClick={() => setStatus(o, NEXT[o.status])} className="btn-gold py-2">{t(NEXT_LABEL[o.status])}</button>
                            )}
                            <select value={o.status} onChange={(e) => setStatus(o, e.target.value)} className="input w-auto rounded-full py-2 capitalize" aria-label={t('Order status')}>
                              {ORDER_STATUSES.map((s) => <option key={s} value={s}>{t(s)}</option>)}
                            </select>
                            {o.status !== 'cancelled' && o.status !== 'completed' && (
                              <button onClick={() => setStatus(o, 'cancelled')} className="btn py-2 text-blush-600 hover:bg-blush-100">{t('Cancel order')}</button>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
