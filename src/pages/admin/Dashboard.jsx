import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { ArrowRight, Clock, Coins, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useMenu } from '../../context/MenuContext';
import { CATEGORIES } from '../../data/menuData';
import { useLang } from '../../i18n';
import api, { STATUS_STYLES } from '../../services/api';
import { formatBHD } from '../../utils/currency';
import { AdminHeader } from './AdminLayout';

function Counter({ value, format = (v) => Math.round(v) }) {
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => format(v));
  useEffect(() => {
    const c = animate(mv, value, { duration: 1.2, ease: [0.22, 1, 0.36, 1] });
    return c.stop;
  }, [value, mv]);
  return <motion.span>{text}</motion.span>;
}

const isToday = (ms) => new Date(ms).toDateString() === new Date().toDateString();

export default function Dashboard() {
  const { items } = useMenu();
  const { t, formatDate, tItem } = useLang();
  const [orders, setOrders] = useState([]);

  useEffect(() => api.subscribeOrders((list) => setOrders(list), {}, () => {}), []);

  const stats = useMemo(() => {
    const valid = orders.filter((o) => o.status !== 'cancelled');
    const today = valid.filter((o) => isToday(o.createdAt));
    return {
      todayCount: today.length,
      todayRevenue: today.reduce((s, o) => s + o.total, 0),
      totalRevenue: valid.reduce((s, o) => s + o.total, 0),
      pending: orders.filter((o) => o.status === 'pending' || o.status === 'preparing').length,
    };
  }, [orders]);

  // revenue for the last 7 days
  const week = useMemo(() => {
    const days = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - (6 - i));
      return { date: d, total: 0 };
    });
    orders
      .filter((o) => o.status !== 'cancelled')
      .forEach((o) => {
        const day = days.find((d) => new Date(o.createdAt).toDateString() === d.date.toDateString());
        if (day) day.total += o.total;
      });
    const max = Math.max(...days.map((d) => d.total), 1);
    return days.map((d) => ({ ...d, pct: (d.total / max) * 100 }));
  }, [orders]);

  const topItems = useMemo(() => {
    const map = {};
    orders
      .filter((o) => o.status !== 'cancelled')
      .forEach((o) => o.items.forEach((it) => {
        map[it.name] = (map[it.name] || 0) + it.qty;
      }));
    return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [orders]);

  const recent = [...orders].sort((a, b) => b.createdAt - a.createdAt).slice(0, 6);

  const CARDS = [
    { label: "Today's orders", value: stats.todayCount, icon: ShoppingBag, color: 'from-blush-200 to-blush-300' },
    { label: "Today's revenue", value: stats.todayRevenue, icon: Coins, color: 'from-gold-300 to-gold-400', money: true },
    { label: 'Open orders', value: stats.pending, icon: Clock, color: 'from-sage-200 to-sage-300' },
    { label: 'Menu items', value: items.length, icon: UtensilsCrossed, color: 'from-cream-200 to-cream-300' },
  ];

  return (
    <div>
      <AdminHeader title={t('Bonjour 👋')} subtitle={t('Here’s what’s happening at the café today.')} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {CARDS.map(({ label, value, icon: Icon, color, money }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -4 }}
            className="glass relative overflow-hidden rounded-[2rem] p-6"
          >
            <div className={`absolute -end-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${color} opacity-70 blur-xl`} />
            <div className={`relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${color}`}><Icon size={22} /></div>
            <p className="relative mt-4 text-sm text-cocoa-700/70">{t(label)}</p>
            <p className="relative font-display text-3xl text-cocoa-900">
              <Counter value={value} format={money ? (v) => formatBHD(v) : undefined} />
            </p>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="glass rounded-[2rem] p-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl">{t('Revenue · last 7 days')}</h2>
            <p className="text-sm text-cocoa-700/60">{t('All time:')} <b>{formatBHD(stats.totalRevenue)}</b></p>
          </div>
          <div className="mt-8 flex h-56 items-end gap-3">
            {week.map((d, i) => (
              <div key={i} className="group flex flex-1 flex-col items-center gap-2">
                <div className="relative flex h-44 w-full items-end">
                  <motion.div
                    className="w-full rounded-t-xl bg-gradient-to-t from-gold-500 to-blush-300"
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.max(d.pct, 2)}%` }}
                    transition={{ duration: 0.9, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-cocoa-900 px-2 py-1 text-[11px] text-white opacity-0 transition group-hover:opacity-100">
                    {formatBHD(d.total)}
                  </span>
                </div>
                <span className="text-xs text-cocoa-700/60">{formatDate(d.date, { weekday: 'short' })}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-[2rem] p-6">
          <h2 className="font-display text-2xl">{t('Best sellers')}</h2>
          {topItems.length === 0 ? (
            <p className="mt-6 text-sm text-cocoa-700/60">{t('No orders yet. Place one from the menu to see stats.')}</p>
          ) : (
            <ul className="mt-5 space-y-4">
              {topItems.map(([name, qty], i) => (
                <li key={name}>
                  <div className="flex justify-between text-sm"><span className="font-medium">{tItem({ name }).name}</span><span>{t('{n} sold', { n: qty })}</span></div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-cocoa-800/10">
                    <motion.div className="h-full rounded-full bg-gradient-to-r from-sage-400 to-gold-400" initial={{ width: 0 }} animate={{ width: `${(qty / topItems[0][1]) * 100}%` }} transition={{ delay: i * 0.1, duration: 0.8 }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
          <h3 className="mt-8 font-display text-lg">{t('Menu by category')}</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <span key={c.id} className="chip bg-white/70">{c.icon} {t(c.label)} · {items.filter((i) => i.category === c.id).length}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="glass mt-6 rounded-[2rem] p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl">{t('Recent orders')}</h2>
          <Link to="/admin/orders" className="flex items-center gap-1 text-sm font-medium text-gold-700 hover:underline">{t('View all')} <ArrowRight size={14} className="rtl:-scale-x-100" /></Link>
        </div>
        {recent.length === 0 ? (
          <p className="mt-6 text-sm text-cocoa-700/60">{t('No orders yet.')}</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] text-start text-sm">
              <thead className="text-xs uppercase tracking-wider text-cocoa-700/60">
                <tr><th className="py-2">{t('Order')}</th><th>{t('Customer')}</th><th>{t('Type')}</th><th>{t('Total')}</th><th>{t('Status')}</th></tr>
              </thead>
              <tbody>
                {recent.map((o) => (
                  <tr key={o.id} className="border-t border-cocoa-800/5">
                    <td className="py-3 font-medium">#{o.id.slice(-6).toUpperCase()}</td>
                    <td>{o.customerName}</td>
                    <td className="capitalize">{t(o.type)}</td>
                    <td>{formatBHD(o.total)}</td>
                    <td><span className={`chip capitalize ${STATUS_STYLES[o.status]}`}>{t(o.status)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
