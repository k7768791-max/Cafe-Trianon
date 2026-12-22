import { AnimatePresence, motion } from 'framer-motion';
import { LayoutDashboard, LogOut, Menu as MenuIcon, Receipt, ShoppingBag, User, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLang } from '../i18n';
import LanguageSwitcher from './LanguageSwitcher';
import { Logo } from './Ornaments';
import { ease } from './Motion';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'Our Story' },
  { to: '/reservations', label: 'Reservations' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { user, isAdmin, logOut } = useAuth();
  const { count, openBag } = useCart();
  const { t, isRTL } = useLang();
  const s = isRTL ? -1 : 1;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const userRef = useRef(null);
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setUserOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onClick = (e) => userRef.current && !userRef.current.contains(e.target) && setUserOpen(false);
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const transparent = isHome && !scrolled && !mobileOpen;
  const textColor = transparent ? 'text-white' : 'text-cocoa-800';

  const handleLogout = async () => {
    await logOut();
    toast.success(t('À bientôt! You have been signed out.'));
    navigate('/');
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6"
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 transition-all duration-500 md:px-6 ${
          transparent ? 'bg-white/5 py-4 backdrop-blur-[2px]' : 'glass-strong py-2.5'
        }`}
      >
        <Link to="/" className="flex items-center gap-3">
          <Logo className="h-10 w-10 transition-transform duration-500 hover:rotate-12" light={transparent} />
          <div className="leading-none">
            <span className={`block font-display text-xl font-semibold ${textColor}`}>{t('Café Trianon')}</span>
            <span className={`block font-serif text-xs italic tracking-widest ${transparent ? 'text-gold-300' : 'text-gold-600'}`}>
              {t('salon de thé · Bahrain')}
            </span>
          </div>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === '/'} className={`relative px-3 py-2 text-sm font-medium xl:px-4 ${textColor}`}>
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className={`absolute inset-0 rounded-full ${transparent ? 'bg-white/20' : 'bg-blush-100'}`}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative">{t(l.label)}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <LanguageSwitcher variant={transparent ? 'light' : 'default'} className="[&>svg]:hidden xl:[&>svg]:block" />
          </div>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={openBag}
            className={`relative rounded-full p-2.5 transition ${transparent ? 'bg-white/15 text-white' : 'bg-blush-100 text-cocoa-800'}`}
            aria-label={t('Open bag')}
          >
            <ShoppingBag size={20} />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                  className="absolute -end-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold-500 px-1 text-[11px] font-bold text-white"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {user ? (
            <div className="relative" ref={userRef}>
              <button
                onClick={() => setUserOpen((v) => !v)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold-300 to-gold-600 font-display text-lg text-white shadow-md transition hover:shadow-glow"
                aria-label={t('Account menu')}
              >
                {(user.name || user.email || '?')[0].toUpperCase()}
              </button>
              <AnimatePresence>
                {userOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="glass-strong absolute end-0 mt-3 w-60 origin-top-right overflow-hidden rounded-2xl p-2 rtl:origin-top-left"
                  >
                    <div className="border-b border-cocoa-800/10 px-3 py-2">
                      <p className="font-display text-cocoa-900">{user.name}</p>
                      <p className="truncate text-xs text-cocoa-700/60">{user.email}</p>
                      {isAdmin && <span className="chip mt-1 bg-gold-300/40 text-gold-700">{t('Administrator')}</span>}
                    </div>
                    {isAdmin && (
                      <Link to="/admin" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-blush-100">
                        <LayoutDashboard size={16} /> {t('Admin dashboard')}
                      </Link>
                    )}
                    <Link to="/my-orders" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-blush-100">
                      <Receipt size={16} /> {t('My orders & bookings')}
                    </Link>
                    <button onClick={handleLogout} className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-blush-600 hover:bg-blush-100">
                      <LogOut size={16} className="rtl:-scale-x-100" /> {t('Sign out')}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link
              to="/login"
              className={`hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition sm:flex ${
                transparent ? 'bg-white/15 text-white hover:bg-white/25' : 'bg-cocoa-800 text-cream-50 hover:bg-cocoa-900'
              }`}
            >
              <User size={16} /> {t('Sign in')}
            </Link>
          )}

          <button
            className={`rounded-full p-2.5 lg:hidden ${transparent ? 'text-white' : 'text-cocoa-800'}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={t('Toggle menu')}
          >
            {mobileOpen ? <X size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            transition={{ duration: 0.35, ease }}
            className="glass-strong mx-auto mt-2 max-w-7xl overflow-hidden rounded-3xl lg:hidden"
          >
            <ul className="p-3">
              {LINKS.map((l, i) => (
                <motion.li key={l.to} initial={{ opacity: 0, x: -20 * s }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    className={({ isActive }) =>
                      `block rounded-2xl px-4 py-3 font-display text-lg ${isActive ? 'bg-blush-100 text-blush-600' : 'text-cocoa-800'}`
                    }
                  >
                    {t(l.label)}
                  </NavLink>
                </motion.li>
              ))}
              <li className="mt-2 flex items-center justify-between gap-3 px-4 py-2">
                <span className="text-sm font-medium text-cocoa-700/80">{t('Language')}</span>
                <LanguageSwitcher />
              </li>
              {!user && (
                <li className="mt-2 grid grid-cols-2 gap-2 px-1">
                  <Link to="/login" className="btn-ghost">{t('Sign in')}</Link>
                  <Link to="/signup" className="btn-gold">{t('Join us')}</Link>
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
