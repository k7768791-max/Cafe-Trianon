import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useLang } from '../../i18n';
import api from '../../services/api';
import { AdminHeader } from './AdminLayout';

export default function Messages() {
  const { t, formatDate } = useLang();
  const [list, setList] = useState([]);

  useEffect(() => api.subscribeMessages((l) => setList([...l].sort((a, b) => b.createdAt - a.createdAt)), (e) => toast.error(t(e.message))), []);

  return (
    <div>
      <AdminHeader title={t('Messages')} subtitle={t('Sent through the website’s contact form.')} />
      {list.length === 0 ? (
        <div className="glass rounded-[2rem] p-12 text-center">
          <Mail className="mx-auto text-gold-600" size={40} />
          <p className="mt-4 font-display text-2xl">{t('Inbox is empty')}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {list.map((m, i) => (
            <motion.div key={m.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="glass rounded-[1.75rem] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-lg">{m.subject || t('No subject')}</p>
                <p className="text-xs text-cocoa-700/60">{formatDate(m.createdAt, { dateStyle: 'medium', timeStyle: 'short' })}</p>
              </div>
              <p className="text-sm text-cocoa-700/70">
                {m.name} · <a className="text-gold-700 hover:underline" href={`mailto:${m.email}`}>{m.email}</a>
              </p>
              <p className="mt-3 whitespace-pre-line font-serif text-lg">{m.message}</p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
