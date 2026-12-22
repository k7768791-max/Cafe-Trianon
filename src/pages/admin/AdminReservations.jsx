import { AnimatePresence, motion } from 'framer-motion';
import { Check, Mail, Phone, Users, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { useLang } from '../../i18n';
import api, { STATUS_STYLES } from '../../services/api';
import { AdminHeader } from './AdminLayout';

const FILTERS = ['all', 'pending', 'confirmed', 'cancelled'];

export default function AdminReservations() {
  const { t, formatDate } = useLang();
  const [list, setList] = useState([]);
  const [filter, setFilter] = useState('pending');
  const [sort, setSort] = useState('soonest');

  useEffect(() => api.subscribeReservations((l) => setList(l), {}, (e) => toast.error(t(e.message))), []);

  const shown = useMemo(() => {
    const when = (r) => new Date(`${r.date}T${r.time}`).getTime();
    return list
      .filter((r) => filter === 'all' || r.status === filter)
      .sort((a, b) => (sort === 'soonest' ? when(a) - when(b) : sort === 'latest' ? when(b) - when(a) : b.createdAt - a.createdAt));
  }, [list, filter, sort]);

  const update = async (r, status) => {
    try {
      await api.updateReservationStatus(r.id, status);
      toast.success(status === 'confirmed' ? t('Booking for {name} confirmed', { name: r.name }) : status === 'cancelled' ? t('Booking for {name} cancelled', { name: r.name }) : t('Booking for {name}: {status}', { name: r.name, status: t(status) }));
    } catch (err) {
      toast.error(t(err.message));
    }
  };

  return (
    <div>
      <AdminHeader title={t('Reservations')} subtitle={t('Confirm or decline table bookings.')}>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="input rounded-full py-2" aria-label={t('Sort reservations')}>
          <option value="soonest">{t('Date: soonest first')}</option>
          <option value="latest">{t('Date: latest first')}</option>
          <option value="received">{t('Recently received')}</option>
        </select>
      </AdminHeader>

      <div className="glass mb-6 inline-flex rounded-full p-1">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`relative rounded-full px-4 py-2 text-sm font-medium capitalize ${filter === f ? 'text-white' : ''}`}>
            {filter === f && <motion.span layoutId="res-filter" className="absolute inset-0 rounded-full bg-cocoa-800" />}
            <span className="relative">{t(f === 'all' ? 'All' : f)} ({f === 'all' ? list.length : list.filter((r) => r.status === f).length})</span>
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="glass rounded-[2rem] p-12 text-center">
          <p className="text-5xl">📅</p>
          <p className="mt-4 font-display text-2xl">{filter === 'pending' ? t('No pending reservations') : filter === 'confirmed' ? t('No confirmed reservations') : filter === 'cancelled' ? t('No cancelled reservations') : t('No reservations')}</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence>
            {shown.map((r) => (
              <motion.div key={r.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="glass rounded-[2rem] p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-xl">{r.name}</p>
                    <p className="text-sm text-cocoa-700/70">{formatDate(`${r.date}T${r.time}`, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                  <span className={`chip capitalize ${STATUS_STYLES[r.status]}`}>{t(r.status)}</span>
                </div>
                <div className="mt-4 space-y-1 text-sm text-cocoa-700/80">
                  <p className="flex items-center gap-2"><Users size={14} /> {t('{n} guests', { n: r.guests })} · {t(r.occasion)}</p>
                  <p className="flex items-center gap-2"><Phone size={14} /> {r.phone}</p>
                  <p className="flex items-center gap-2"><Mail size={14} /> {r.email}</p>
                  {r.requests && <p className="mt-2 rounded-xl bg-blush-100 p-2">“{r.requests}”</p>}
                </div>
                {r.status === 'pending' && (
                  <div className="mt-4 flex gap-2">
                    <button onClick={() => update(r, 'confirmed')} className="btn flex-1 bg-sage-400 py-2 text-white hover:bg-sage-500"><Check size={16} /> {t('Confirm')}</button>
                    <button onClick={() => update(r, 'cancelled')} className="btn flex-1 py-2 text-blush-600 hover:bg-blush-100"><X size={16} /> {t('Decline')}</button>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
