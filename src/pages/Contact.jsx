import { motion } from 'framer-motion';
import { Clock, Instagram, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { PageTransition, Reveal } from '../components/Motion';
import { SectionHeading } from '../components/Ornaments';
import { useLang } from '../i18n';
import api from '../services/api';

const INFO = [
  { icon: MapPin, title: 'Address', lines: ['Block 338, Adliya', 'Manama, Kingdom of Bahrain'] },
  { icon: Phone, title: 'Phone', lines: ['+973 1700 0000'] },
  { icon: Mail, title: 'Email', lines: ['bonjour@cafetrianon.bh'] },
  { icon: Clock, title: 'Hours', lines: ['Sat–Wed 7:30–23:00', 'Thu–Fri 7:30–00:00'] },
];

export default function Contact() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || form.message.trim().length < 5) {
      toast.error(t('Please add your name, a valid email and a message.'));
      return;
    }
    setBusy(true);
    try {
      await api.sendContactMessage(form);
      toast.success(t('Merci! Your message has been sent.'));
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      toast.error(t(err.message || 'Could not send your message.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <PageTransition className="mx-auto max-w-7xl px-6 pt-36">
      <SectionHeading eyebrow={t('Écrivez-nous')} title={t('Get in touch')} subtitle={t('Questions, private events or a big cake order? We’d love to hear from you.')} />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {INFO.map(({ icon: Icon, title, lines }, i) => (
          <Reveal key={title} delay={i * 0.08}>
            <motion.div whileHover={{ y: -6 }} className="glass h-full rounded-[2rem] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blush-200 to-gold-300 text-cocoa-800"><Icon size={22} /></div>
              <p className="mt-4 font-display text-xl">{t(title)}</p>
              {lines.map((l) => <p key={l} className="text-cocoa-700/80">{t(l)}</p>)}
            </motion.div>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <Reveal>
          <form onSubmit={submit} className="glass-strong h-full rounded-[2.5rem] p-6 md:p-10" noValidate>
            <h2 className="font-display text-3xl">{t('Send a message')}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="ct-name">{t('Name')}</label>
                <input id="ct-name" className="input" value={form.name} onChange={set('name')} />
              </div>
              <div>
                <label className="label" htmlFor="ct-email">{t('Email')}</label>
                <input id="ct-email" type="email" className="input" value={form.email} onChange={set('email')} />
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="ct-subject">{t('Subject')}</label>
                <input id="ct-subject" className="input" value={form.subject} onChange={set('subject')} />
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="ct-msg">{t('Message')}</label>
                <textarea id="ct-msg" rows={6} className="input resize-none" value={form.message} onChange={set('message')} />
              </div>
            </div>
            <button disabled={busy} className="btn-gold mt-6 w-full py-4">
              {busy ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />} {t('Send message')}
            </button>
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-cocoa-700/60"><Instagram size={16} /> {t('Or DM us {handle}', { handle: '@cafetrianon' })}</p>
          </form>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass h-full min-h-[420px] overflow-hidden rounded-[2.5rem] p-2">
            <iframe
              title={t('Café Trianon location')}
              src="https://www.google.com/maps?q=Adliya,Manama,Bahrain&output=embed"
              className="h-full min-h-[420px] w-full rounded-[2rem] grayscale-[30%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </PageTransition>
  );
}
