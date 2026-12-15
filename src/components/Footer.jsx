import { Clock, Instagram, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Divider, Logo } from './Ornaments';

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-cocoa-900 text-cream-100">
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-blush-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sage-500/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3">
            <Logo className="h-12 w-12" light />
            <div>
              <p className="font-display text-2xl">Café Trianon</p>
              <p className="font-serif italic text-gold-300">salon de thé</p>
            </div>
          </div>
          <p className="mt-4 font-serif text-lg text-cream-100/70">
            A little corner of Versailles in Bahrain: rose-gold porcelain, buttery croissants and coffee poured with love.
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-display text-lg text-gold-300">Explore</h4>
          <ul className="space-y-2 text-cream-100/80">
            <li><Link className="hover:text-gold-300" to="/menu">La Carte (Menu)</Link></li>
            <li><Link className="hover:text-gold-300" to="/reservations">Book a table</Link></li>
            <li><Link className="hover:text-gold-300" to="/about">Our story</Link></li>
            <li><Link className="hover:text-gold-300" to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-lg text-gold-300">Visit us</h4>
          <ul className="space-y-3 text-cream-100/80">
            <li className="flex gap-2"><MapPin size={18} className="mt-0.5 shrink-0 text-gold-300" /> Block 338, Adliya, Manama, Kingdom of Bahrain</li>
            <li className="flex gap-2"><Phone size={18} className="mt-0.5 shrink-0 text-gold-300" /> +973 1700 0000</li>
            <li className="flex gap-2"><Instagram size={18} className="mt-0.5 shrink-0 text-gold-300" /> @cafetrianon</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-lg text-gold-300">Opening hours</h4>
          <ul className="space-y-2 text-cream-100/80">
            <li className="flex items-center gap-2"><Clock size={16} className="text-gold-300" /> Sat – Wed · 7:30 – 23:00</li>
            <li className="flex items-center gap-2"><Clock size={16} className="text-gold-300" /> Thu – Fri · 7:30 – 00:00</li>
          </ul>
        </div>
      </div>
      <Divider />
      <p className="relative py-6 text-center text-sm text-cream-100/50">
        © {new Date().getFullYear()} Café Trianon · Prices in Bahraini Dinar (BHD) · Demo project
      </p>
    </footer>
  );
}
