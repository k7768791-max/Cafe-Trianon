import { Clock, Instagram, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { Divider, Logo } from './Ornaments';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative mt-24 overflow-hidden bg-cocoa-900 text-cream-100">
      <div className="pointer-events-none absolute -start-20 -top-20 h-72 w-72 rounded-full bg-blush-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 end-0 h-80 w-80 rounded-full bg-sage-500/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3">
            <Logo className="h-12 w-12" light />
            <div>
              <p className="font-display text-2xl">{t('Café Trianon')}</p>
              <p className="font-serif italic text-gold-300">{t('salon de thé')}</p>
            </div>
          </div>
          <p className="mt-4 font-serif text-lg text-cream-100/70">
            {t('A little corner of Versailles in Bahrain: rose-gold porcelain, buttery croissants and coffee poured with love.')}
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-display text-lg text-gold-300">{t('Explore')}</h4>
          <ul className="space-y-2 text-cream-100/80">
            <li><Link className="hover:text-gold-300" to="/menu">{t('La Carte (Menu)')}</Link></li>
            <li><Link className="hover:text-gold-300" to="/reservations">{t('Book a table')}</Link></li>
            <li><Link className="hover:text-gold-300" to="/about">{t('Our story')}</Link></li>
            <li><Link className="hover:text-gold-300" to="/contact">{t('Contact')}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-lg text-gold-300">{t('Visit us')}</h4>
          <ul className="space-y-3 text-cream-100/80">
            <li className="flex gap-2"><MapPin size={18} className="mt-0.5 shrink-0 text-gold-300" /> {t('Block 338, Adliya, Manama, Kingdom of Bahrain')}</li>
            <li className="flex gap-2"><Phone size={18} className="mt-0.5 shrink-0 text-gold-300" /> <span dir="ltr">+973 1700 0000</span></li>
            <li className="flex gap-2"><Instagram size={18} className="mt-0.5 shrink-0 text-gold-300" /> <span dir="ltr">@cafetrianon</span></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-lg text-gold-300">{t('Opening hours')}</h4>
          <ul className="space-y-2 text-cream-100/80">
            <li className="flex items-center gap-2"><Clock size={16} className="text-gold-300" /> {t('Sat – Wed · 7:30 – 23:00')}</li>
            <li className="flex items-center gap-2"><Clock size={16} className="text-gold-300" /> {t('Thu – Fri · 7:30 – 00:00')}</li>
          </ul>
        </div>
      </div>
      <Divider />
      <p className="relative py-6 text-center text-sm text-cream-100/50">
        {t('© {year} Café Trianon · Prices in Bahraini Dinar (BHD) · Demo project', { year: new Date().getFullYear() })}
      </p>
    </footer>
  );
}
