import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck, Loader2, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { ease, PageTransition, Reveal } from '../components/Motion';
import { Divider } from '../components/Ornaments';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../i18n';
import api from '../services/api';

const SLOTS = ['08:00', '09:30', '11:00', '12:30', '14:00', '15:30', '17:00', '18:30', '20:00', '21:30'];
const OCCASIONS = ['Just because', 'Birthday', 'Anniversary', 'Business', 'Afternoon tea'];
const today = () => new Date().toISOString().slice(0, 10);

export default function Reservations() {
  const { user } = useAuth();
  const { t, formatDate } = useLang();
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: '', date: today(), time: '', guests: 2, occasion: 'Just because', requests: '' });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || form.phone.trim().length < 8) {
      toast.error(t('Please fill in your name, email and phone.'));
      return;
    }
    if (!form.time) {
      toast.error(t('Please choose a time slot.'));
      return;
    }
    setBusy(true);
    try {
      await api.createReservation({ ...form, userId: user?.uid || null });
      setDone(form);
    } catch (err) {
      toast.error(t(err.message || 'Could not send your booking.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <PageTransition>
      <section className="relative h-[46vh] min-h-[360px] overflow-hidden">
        <img src="/images/menu/breakfast/breakfast-08.jpeg" alt="" className="absolute inset-0 h-full w-full animate-kenburns object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-cocoa-900/70 to-cocoa-900/40" />
        <div className="relative flex h-full flex-col items-center justify-center px-6 pt-16 text-center text-white">
          <p className="font-script text-4xl text-gold-300">{t('Réservations')}</p>
          <h1 className="font-display text-5xl md:text-6xl">{t('Book your table')}</h1>
          <p className="mt-3 max-w-xl font-serif text-xl text-white/80">{t('We hold tables for 15 minutes. For groups larger than 10, please call us.')}</p>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-20 max-w-4xl px-6">
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease }} className="glass-strong rounded-[2.5rem] p-10 text-center">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.15 }} className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-sage-200 text-sage-600">
                <CalendarCheck size={38} />
              </motion.div>
              <p className="mt-6 font-script text-4xl text-gold-600">{t('À très bientôt!')}</p>
              <h2 className="font-display text-3xl">{t('Booking request received')}</h2>
              <p className="mt-3 font-serif text-xl text-cocoa-700/80">
                {t('{n} guests on {date}. We’ll confirm it shortly.', { n: done.guests, date: formatDate(`${done.date}T${done.time}`, { dateStyle: 'full', timeStyle: 'short' }) })}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {user && <Link to="/my-orders" className="btn-gold">{t('View my bookings')}</Link>}
                <button onClick={() => setDone(null)} className="btn-ghost">{t('Make another booking')}</button>
              </div>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={submit} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.6, ease }} className="glass-strong rounded-[2.5rem] p-6 md:p-10" noValidate>
              <div className="grid gap-5 md:grid-cols-3">
                <div>
                  <label className="label" htmlFor="r-date">{t('Date')}</label>
                  <input id="r-date" type="date" min={today()} className="input" value={form.date} onChange={set('date')} />
                </div>
                <div>
                  <span className="label">{t('Guests')}</span>
                  <div className="flex items-center justify-between rounded-2xl border border-white/80 bg-white/60 p-1.5">
                    <button type="button" onClick={() => setForm((f) => ({ ...f, guests: Math.max(1, f.guests - 1) }))} className="rounded-xl bg-white p-2 shadow-sm" aria-label={t('Fewer guests')}><Minus size={16} /></button>
                    <motion.span key={form.guests} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-xl">{form.guests}</motion.span>
                    <button type="button" onClick={() => setForm((f) => ({ ...f, guests: Math.min(10, f.guests + 1) }))} className="rounded-xl bg-white p-2 shadow-sm" aria-label={t('More guests')}><Plus size={16} /></button>
                  </div>
                </div>
                <div>
                  <label className="label" htmlFor="r-occ">{t('Occasion')}</label>
                  <select id="r-occ" className="input" value={form.occasion} onChange={set('occasion')}>
                    {OCCASIONS.map((o) => <option key={o} value={o}>{t(o)}</option>)}
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <span className="label">{t('Time')}</span>
                <div className="flex flex-wrap gap-2">
                  {SLOTS.map((s) => (
                    <motion.button
                      type="button"
                      key={s}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => setForm((f) => ({ ...f, time: s }))}
                      className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${form.time === s ? 'text-white' : 'bg-white/60 hover:bg-white'}`}
                    >
                      {form.time === s && <motion.span layoutId="slot" className="absolute inset-0 rounded-full bg-gradient-to-br from-gold-400 to-gold-600" />}
                      <span className="relative">{s}</span>
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-3">
                <div>
                  <label className="label" htmlFor="r-name">{t('Name')}</label>
                  <input id="r-name" className="input" value={form.name} onChange={set('name')} />
                </div>
                <div>
                  <label className="label" htmlFor="r-email">{t('Email')}</label>
                  <input id="r-email" type="email" className="input" value={form.email} onChange={set('email')} />
                </div>
                <div>
                  <label className="label" htmlFor="r-phone">{t('Phone')}</label>
                  <input id="r-phone" className="input" placeholder="+973" value={form.phone} onChange={set('phone')} />
                </div>
                <div className="md:col-span-3">
                  <label className="label" htmlFor="r-req">{t('Special requests')}</label>
                  <textarea id="r-req" rows={3} className="input resize-none" placeholder={t('Window seat, high chair, flowers on the table…')} value={form.requests} onChange={set('requests')} />
                </div>
              </div>

              <button type="submit" disabled={busy} className="btn-gold mt-8 w-full py-4 text-base">
                {busy && <Loader2 size={18} className="animate-spin" />} {t('Request booking')}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </section>

      <section className="mx-auto mt-20 grid max-w-5xl gap-6 px-6 md:grid-cols-3">
        {[
          ['Breakfast', 'Every day from 7:30', 'Croissants, quiche, tartines'],
          ['Afternoon tea', '15:00 – 18:00', 'Cakes, macarons, tea'],
          ['Evening', 'Until 23:00 (00:00 Thu–Fri)', 'Desserts & coffee'],
        ].map(([title, h, d], i) => (
          <Reveal key={title} delay={i * 0.1}>
            <div className="glass rounded-[2rem] p-6 text-center">
              <p className="font-display text-2xl">{t(title)}</p>
              <Divider className="my-2 !w-32" />
              <p className="font-semibold text-gold-700">{t(h)}</p>
              <p className="font-serif text-lg text-cocoa-700/70">{t(d)}</p>
            </div>
          </Reveal>
        ))}
      </section>
    </PageTransition>
  );
}
