import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { CalendarDays, ExternalLink, LayoutDashboard, LogOut, Mail, Menu as MenuIcon, Receipt, UtensilsCrossed, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Link, NavLink, useLocation, useNavigate, useOutlet } from 'react-router-dom';
import { ease } from '../../components/Motion';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import { Logo } from '../../components/Ornaments';
import { useAuth } from '../../context/AuthContext';
import { translate, useLang } from '../../i18n';
import api, { DEMO_MODE } from '../../services/api';

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/menu', label: 'Menu', icon: UtensilsCrossed },
  { to: '/admin/orders', label: 'Orders', icon: Receipt, badge: 'orders' },
  { to: '/admin/reservations', label: 'Reservations', icon: CalendarDays, badge: 'reservations' },
  { to: '/admin/messages', label: 'Messages', icon: Mail },
];

export default function AdminLayout() {
  const { user, logOut } = useAuth();
  const location = useLocation();
  const outlet = useOutlet();
  const navigate = useNavigate();
  const { t, isRTL } = useLang();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState({ orders: 0, reservations: 0 });
  const knownOrders = useRef(null);

  useEffect(() => setOpen(false), [location.pathname]);

  // Live badges + a toast whenever a new order arrives.
  useEffect(() => {
    const u1 = api.subscribeOrders((list) => {
      setPending((p) => ({ ...p, orders: list.filter((o) => o.status === 'pending').length }));
      const ids = new Set(list.map((o) => o.id));
      if (knownOrders.current) {
        list
          .filter((o) => !knownOrders.current.has(o.id))
          .forEach((o) => toast(o.customerName ? translate('New order from {name}', { name: o.customerName }) : translate('New order from a guest'), { icon: '🛎️' }));
      }
      knownOrders.current = ids;
    }, {}, () => {});
    const u2 = api.subscribeReservations((list) => setPending((p) => ({ ...p, reservations: list.filter((r) => r.status === 'pending').length })), {}, () => {});
    return () => {
      u1();
      u2();
    };
  }, []);

  // The sidebar is rendered twice (desktop + mobile drawer); each copy namespaces the language pill.
  const renderSidebar = (langGroup) => (
    <div className="flex h-full flex-col">
      <Link to="/" className="flex items-center gap-3 px-2">
        <Logo className="h-11 w-11" />
        <div>
          <p className="font-display text-lg leading-tight">{t('Café Trianon')}</p>
          <p className="text-xs uppercase tracking-widest text-gold-600">{t('Admin')}</p>
        </div>
      </Link>
      <nav className="mt-10 flex-1 space-y-1">
        {NAV.map(({ to, label, icon: Icon, end, badge }) => (
          <NavLink key={to} to={to} end={end} className="relative block">
            {({ isActive }) => (
              <div className={`relative flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-cocoa-700 hover:bg-white/60'}`}>
                {isActive && (
                  <motion.span layoutId="admin-nav" className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cocoa-700 to-cocoa-900 shadow-lg" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
                )}
                <Icon size={18} className="relative" />
                <span className="relative flex-1">{t(label)}</span>
                {badge && pending[badge] > 0 && (
                  <motion.span key={pending[badge]} initial={{ scale: 0 }} animate={{ scale: 1 }} className="relative rounded-full bg-blush-500 px-2 py-0.5 text-xs text-white">
                    {pending[badge]}
                  </motion.span>
                )}
              </div>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="space-y-2 border-t border-cocoa-800/10 pt-4">
        <div className="px-2">
          <p className="truncate text-sm font-semibold">{user?.name}</p>
          <p className="truncate text-xs text-cocoa-700/60">{user?.email}</p>
          {DEMO_MODE && <span className="chip mt-1 bg-amber-100 text-amber-800">{t('Demo mode')}</span>}
        </div>
        <LayoutGroup id={langGroup}>
          <div className="px-2 pb-1">
            <LanguageSwitcher />
          </div>
        </LayoutGroup>
        <Link to="/" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-white/60"><ExternalLink size={16} className="rtl:-scale-x-100" /> {t('View website')}</Link>
        <button
          onClick={async () => {
            await logOut();
            navigate('/');
          }}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-blush-600 hover:bg-white/60"
        >
          <LogOut size={16} className="rtl:-scale-x-100" /> {t('Sign out')}
        </button>
      </div>
    </div>
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen lg:flex">
      <aside className="glass sticky top-0 hidden h-screen w-72 shrink-0 rounded-e-[2rem] p-6 lg:block">{renderSidebar('admin-sidebar')}</aside>

      {/* mobile top bar */}
      <div className="glass sticky top-0 z-40 flex items-center justify-between px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2"><Logo className="h-9 w-9" /><span className="font-display">{t('Trianon Admin')}</span></div>
        <div className="flex items-center gap-2">
          <LayoutGroup id="admin-topbar">
            <LanguageSwitcher />
          </LayoutGroup>
          <button onClick={() => setOpen(true)} className="rounded-full p-2 hover:bg-white" aria-label={t('Open admin menu')}><MenuIcon /></button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-50 bg-cocoa-900/30 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside
              className="glass-strong fixed inset-y-0 start-0 z-50 w-72 rounded-e-[2rem] p-6 lg:hidden"
              initial={{ x: isRTL ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRTL ? '100%' : '-100%' }}
              transition={{ duration: 0.4, ease }}
            >
              <button onClick={() => setOpen(false)} className="absolute end-4 top-4 rounded-full p-1 hover:bg-white" aria-label={t('Close admin menu')}><X size={18} /></button>
              {renderSidebar('admin-drawer')}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="min-w-0 flex-1 p-4 md:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none', transform: 'none' } }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.4, ease }}
          >
            {outlet}
          </motion.div>
        </AnimatePresence>
      </main>
    </motion.div>
  );
}

export function AdminHeader({ title, subtitle, children }) {
  const { t } = useLang();
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="font-script text-2xl text-gold-600">{t('Café Trianon')}</p>
        <h1 className="font-display text-4xl text-cocoa-900">{title}</h1>
        {subtitle && <p className="mt-1 text-cocoa-700/70">{subtitle}</p>}
      </div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
