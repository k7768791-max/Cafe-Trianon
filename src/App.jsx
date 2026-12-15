import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import CartDrawer from './components/CartDrawer';
import DemoBanner from './components/DemoBanner';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { AdminRoute, GuestRoute, ProtectedRoute } from './components/RouteGuards';
import About from './pages/About';
import AuthPage from './pages/AuthPage';
import Checkout from './pages/Checkout';
import Contact from './pages/Contact';
import Home from './pages/Home';
import Menu from './pages/Menu';
import MyOrders from './pages/MyOrders';
import NotFound from './pages/NotFound';
import Reservations from './pages/Reservations';
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import MenuManager from './pages/admin/MenuManager';
import Messages from './pages/admin/Messages';
import Orders from './pages/admin/Orders';
import AdminReservations from './pages/admin/AdminReservations';

// Block body: newer browsers return a Promise from scrollTo, which must not
// leak out as a useEffect cleanup value.
const scrollTop = () => {
  window.scrollTo({ top: 0, behavior: 'instant' });
};

const sectionOf = (pathname) =>
  pathname.startsWith('/admin') ? 'admin' : ['/login', '/signup'].includes(pathname) ? 'auth' : 'site';

export default function App() {
  const location = useLocation();
  const section = sectionOf(location.pathname);

  // Section switches are instant (no exit animation), so reset scroll here.
  useEffect(scrollTop, [section]);

  const routes = (
    <>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
          <Route path="/my-orders" element={<ProtectedRoute><MyOrders /></ProtectedRoute>} />

          <Route path="/login" element={<GuestRoute><AuthPage mode="login" /></GuestRoute>} />
          <Route path="/signup" element={<GuestRoute><AuthPage mode="signup" /></GuestRoute>} />

          <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="menu" element={<MenuManager />} />
            <Route path="orders" element={<Orders />} />
            <Route path="reservations" element={<AdminReservations />} />
            <Route path="messages" element={<Messages />} />
          </Route>

          <Route path="*" element={<NotFound />} />
    </>
  );

  // Page-to-page clicks inside the public site get an animated exit + enter (AnimatePresence,
  // keyed by path; the exiting page keeps its own frozen <Routes location>). Moving between
  // sections (site ↔ login ↔ admin), which is where every redirect happens, switches instantly
  // and the new page plays its entrance animation. Waiting on exit animations across redirects
  // could leave the screen blank.
  return (
    <>
      {section === 'site' && <Navbar />}
      {section === 'site' ? (
        <AnimatePresence mode="wait" onExitComplete={scrollTop}>
          <Routes location={location} key={location.pathname}>
            {routes}
          </Routes>
        </AnimatePresence>
      ) : (
        <Routes location={location}>{routes}</Routes>
      )}
      {section === 'site' && <Footer />}
      <CartDrawer />
      {section !== 'admin' && <DemoBanner />}
    </>
  );
}
