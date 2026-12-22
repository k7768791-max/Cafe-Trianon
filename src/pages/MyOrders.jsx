import { motion } from 'framer-motion';
import { CalendarDays, Receipt } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
import { PageTransition } from '../components/Motion';
import { Divider } from '../components/Ornaments';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../i18n';
import api, { STATUS_STYLES } from '../services/api';
import { formatBHD } from '../utils/currency';

const STEPS = ['pending', 'preparing', 'ready', 'completed'];

function StatusTrack({ status }) {
  const { t } = useLang();
  if (status === 'cancelled') return <span className={`chip ${STATUS_STYLES.cancelled}`}>{t('Cancelled')}</span>;
  const idx = STEPS.indexOf(status);
  return (
    <div className="flex items-center gap-1">
      {STEPS.map((s, i) => (
        <div key={s} className="flex flex-1 flex-col items-center gap-1">
          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-cocoa-800/10">
            <motion.div
              className="absolute inset-y-0 start-0 rounded-full bg-gradient-to-r rtl:bg-gradient-to-l from-gold-400 to-gold-600"
              initial={{ width: 0 }}
              animate={{ width: i <= idx ? '100%' : '0%' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            />
          </div>
          <span className={`text-[11px] capitalize ${i <= idx ? 'font-semibold text-gold-700' : 'text-cocoa-700/50'}`}>{t(s)}</span>
        </div>
      ))}
    </div>
  );
}

export default function MyOrders() {
  const { user } = useAuth();
  const { t, tItem, formatDate } = useLang();
  const [orders, setOrders] = useState(null);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const u1 = api.subscribeOrders((list) => setOrders([...list].sort((a, b) => b.createdAt - a.createdAt)), { userId: user.uid }, () => setOrders([]));
    const u2 = api.subscribeReservations((list) => setBookings([...list].sort((a, b) => b.createdAt - a.createdAt)), { userId: user.uid }, () => setBookings([]));
    return () => {
      u1();
      u2();
    };
  }, [user.uid]);

  return (
    <PageTransition className="mx-auto max-w-5xl px-6 pt-32">
      <div className="text-center">
        <p className="eyebrow">{t('Mes commandes')}</p>
        <h1 className="section-title">{t('My orders & bookings')}</h1>
        <Divider className="mt-3" />
        <p className="mt-3 font-serif text-lg text-cocoa-700/70">{t('Statuses update live as our kitchen works on your order.')}</p>
      </div>

      <section className="mt-12">
        <h2 className="mb-4 flex items-center gap-2 font-display text-2xl"><Receipt className="text-gold-600" /> {t('Orders')}</h2>
        {orders === null ? (
          <Loader />
        ) : orders.length === 0 ? (
          <div className="glass rounded-[2rem] p-10 text-center">
            <p className="font-serif text-xl">{t('You haven’t ordered anything yet.')}</p>
            <Link to="/menu" className="btn-gold mt-4">{t('Order now')}</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((o, i) => (
              <motion.article key={o.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass rounded-[2rem] p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-xl">{t('Order #{id}', { id: o.id.slice(-6).toUpperCase() })}</p>
                    <p className="text-sm text-cocoa-700/60">
                      {formatDate(o.createdAt, { dateStyle: 'medium', timeStyle: 'short' })} · <span className="capitalize">{t(o.type)}</span>
                    </p>
                  </div>
                  <p className="font-display text-2xl">{formatBHD(o.total)}</p>
                </div>
                <p className="mt-3 text-sm text-cocoa-700/80">{o.items.map((it) => `${it.qty}× ${tItem(it).name}`).join(' · ')}</p>
                <div className="mt-5"><StatusTrack status={o.status} /></div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      <section className="mt-14">
        <h2 className="mb-4 flex items-center gap-2 font-display text-2xl"><CalendarDays className="text-gold-600" /> {t('Table bookings')}</h2>
        {bookings.length === 0 ? (
          <div className="glass rounded-[2rem] p-8 text-center">
            <p className="font-serif text-xl">{t('No bookings yet.')}</p>
            <Link to="/reservations" className="btn-ghost mt-4">{t('Book a table')}</Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {bookings.map((b) => (
              <div key={b.id} className="glass rounded-[2rem] p-6">
                <div className="flex items-center justify-between">
                  <p className="font-display text-lg">{formatDate(`${b.date}T${b.time}`, { dateStyle: 'full', timeStyle: 'short' })}</p>
                </div>
                <p className="mt-1 text-sm text-cocoa-700/70">{t('{n} guests', { n: b.guests })}{b.occasion ? ` · ${t(b.occasion)}` : ''}</p>
                <span className={`chip mt-3 capitalize ${STATUS_STYLES[b.status] || ''}`}>{t(b.status)}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </PageTransition>
  );
}
