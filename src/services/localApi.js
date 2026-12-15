// Local DEMO MODE backend: same interface as firebaseApi.js but stores data in localStorage.
// Used automatically when no Firebase keys are configured, so the site is fully clickable out of the box.
// Changes are broadcast to other open tabs (customer tab + admin tab update live).

import { planMenuSync, SEED_MENU } from '../data/menuData';
import { imageFileToDataUrl } from '../utils/image';
import { isFirebaseConfigured } from '../firebase/config';

const KEYS = {
  menu: 'ct_menu',
  orders: 'ct_orders',
  reservations: 'ct_reservations',
  messages: 'ct_messages',
  users: 'ct_users',
  session: 'ct_session',
};

export const DEMO_ADMIN = { email: 'admin@cafetrianon.bh', password: 'admin123' };

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const listeners = {};
const emit = (key) => (listeners[key] || []).forEach((fn) => fn());
const write = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
  emit(key);
};
const subscribe = (key, fn) => {
  listeners[key] = [...(listeners[key] || []), fn];
  return () => (listeners[key] = listeners[key].filter((f) => f !== fn));
};
window.addEventListener('storage', (e) => e.key && emit(e.key));

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));

// First run in demo mode: seed demo data and a demo admin account.
if (!isFirebaseConfigured) {
  const MENU_VERSION = '2';
  if (!localStorage.getItem(KEYS.menu)) {
    write(KEYS.menu, SEED_MENU.map((m) => ({ ...m, id: uid() })));
  } else if (localStorage.getItem('ct_menu_version') !== MENU_VERSION) {
    // One-time upgrade of a menu saved by an older version (new items, realistic photos).
    const existing = read(KEYS.menu, []);
    const { adds, updates } = planMenuSync(existing);
    if (adds.length || updates.length) {
      const patched = existing.map((m) => ({ ...m, ...(updates.find((u) => u.id === m.id)?.patch || {}) }));
      write(KEYS.menu, [...adds.map((m) => ({ ...m, id: uid() })), ...patched]);
    }
  }
  localStorage.setItem('ct_menu_version', MENU_VERSION);
  if (!localStorage.getItem(KEYS.users)) {
    write(KEYS.users, [
      { uid: 'admin-demo', name: 'Trianon Admin', role: 'admin', ...DEMO_ADMIN },
    ]);
  }
}

// ── Auth ─────────────────────────────────────────────────────
const publicUser = (u) => (u ? { uid: u.uid, email: u.email, name: u.name, role: u.role } : null);
const currentUser = () => {
  const id = read(KEYS.session, null);
  return publicUser(read(KEYS.users, []).find((u) => u.uid === id));
};

export const onAuthChange = (cb) => {
  cb(currentUser());
  return subscribe(KEYS.session, () => cb(currentUser()));
};

export const signUp = async ({ name, email, password }) => {
  await delay();
  const users = read(KEYS.users, []);
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('An account with this email already exists.');
  }
  const user = { uid: uid(), name, email, password, role: 'customer' };
  write(KEYS.users, [...users, user]);
  write(KEYS.session, user.uid);
  return publicUser(user);
};

export const signIn = async ({ email, password }) => {
  await delay();
  const user = read(KEYS.users, []).find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
  );
  if (!user) throw new Error('Invalid email or password.');
  write(KEYS.session, user.uid);
  return publicUser(user);
};

export const signInWithGoogle = async () => {
  throw new Error('Google sign-in needs Firebase. Add your keys to .env to enable it.');
};

export const resetPassword = async () => {
  await delay();
  throw new Error('Password reset emails need Firebase. In demo mode, just create a new account.');
};

export const logOut = async () => write(KEYS.session, null);

// ── Menu ─────────────────────────────────────────────────────
export const subscribeMenu = (cb) => {
  const run = () => cb(read(KEYS.menu, []));
  run();
  return subscribe(KEYS.menu, run);
};

export const addMenuItem = async (data) => {
  await delay(200);
  const item = { ...data, id: uid(), createdAt: Date.now() };
  write(KEYS.menu, [item, ...read(KEYS.menu, [])]);
  return item.id;
};

export const updateMenuItem = async (id, data) => {
  await delay(200);
  write(KEYS.menu, read(KEYS.menu, []).map((m) => (m.id === id ? { ...m, ...data } : m)));
};

export const deleteMenuItem = async (id) => {
  await delay(200);
  write(KEYS.menu, read(KEYS.menu, []).filter((m) => m.id !== id));
};

export const syncDemoMenu = async () => {
  await delay();
  const existing = read(KEYS.menu, []);
  const { adds, updates } = planMenuSync(existing);
  const patched = existing.map((m) => {
    const u = updates.find((x) => x.id === m.id);
    return u ? { ...m, ...u.patch } : m;
  });
  write(KEYS.menu, [...adds.map((m) => ({ ...m, id: uid(), createdAt: Date.now() })), ...patched]);
  return { added: adds.length, updated: updates.length };
};

export const uploadMenuImage = (file) => imageFileToDataUrl(file);

// ── Orders ───────────────────────────────────────────────────
export const createOrder = async (order) => {
  await delay(600);
  const full = { ...order, id: uid(), status: 'pending', createdAt: Date.now() };
  write(KEYS.orders, [full, ...read(KEYS.orders, [])]);
  return full.id;
};

export const subscribeOrders = (cb, { userId } = {}) => {
  const run = () => {
    const all = read(KEYS.orders, []);
    cb(userId ? all.filter((o) => o.userId === userId) : all);
  };
  run();
  return subscribe(KEYS.orders, run);
};

export const updateOrderStatus = async (id, status) => {
  write(KEYS.orders, read(KEYS.orders, []).map((o) => (o.id === id ? { ...o, status } : o)));
};

// ── Reservations ─────────────────────────────────────────────
export const createReservation = async (data) => {
  await delay(500);
  const r = { ...data, id: uid(), status: 'pending', createdAt: Date.now() };
  write(KEYS.reservations, [r, ...read(KEYS.reservations, [])]);
  return r.id;
};

export const subscribeReservations = (cb, { userId } = {}) => {
  const run = () => {
    const all = read(KEYS.reservations, []);
    cb(userId ? all.filter((r) => r.userId === userId) : all);
  };
  run();
  return subscribe(KEYS.reservations, run);
};

export const updateReservationStatus = async (id, status) => {
  write(KEYS.reservations, read(KEYS.reservations, []).map((r) => (r.id === id ? { ...r, status } : r)));
};

// ── Contact messages ─────────────────────────────────────────
export const sendContactMessage = async (data) => {
  await delay(500);
  write(KEYS.messages, [{ ...data, id: uid(), createdAt: Date.now() }, ...read(KEYS.messages, [])]);
};

export const subscribeMessages = (cb) => {
  const run = () => cb(read(KEYS.messages, []));
  run();
  return subscribe(KEYS.messages, run);
};
