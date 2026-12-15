// Firebase backend (Auth + Firestore). Works on the free Spark plan: no Firebase Storage needed.
import {
  browserLocalPersistence,
  browserSessionPersistence,
  setPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, googleProvider } from '../firebase/config';
import { planMenuSync } from '../data/menuData';
import { imageFileToDataUrl } from '../utils/image';

const toMillis = (ts) => (ts?.toMillis ? ts.toMillis() : typeof ts === 'number' ? ts : Date.now());
const mapDoc = (d) => ({ id: d.id, ...d.data(), createdAt: toMillis(d.data().createdAt) });

const friendlyAuthError = (err) => {
  const map = {
    'auth/email-already-in-use': 'An account with this email already exists.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/weak-password': 'Password should be at least 6 characters.',
    'auth/invalid-credential': 'Invalid email or password.',
    'auth/wrong-password': 'Invalid email or password.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/popup-closed-by-user': 'Google sign-in was cancelled.',
    'auth/too-many-requests': 'Too many attempts. Please try again later.',
  };
  return new Error(map[err.code] || err.message);
};

// ── Auth ─────────────────────────────────────────────────────
const ensureProfile = async (fbUser, name) => {
  const userRef = doc(db, 'users', fbUser.uid);
  const snap = await getDoc(userRef);
  if (snap.exists()) return snap.data();
  const profile = {
    name: name || fbUser.displayName || fbUser.email.split('@')[0],
    email: fbUser.email,
    role: 'customer',
    createdAt: serverTimestamp(),
  };
  await setDoc(userRef, profile);
  return profile;
};

// Name chosen on the sign-up form, so the profile doc gets it even if the auth listener fires first.
let pendingSignupName = null;

export const onAuthChange = (cb) => {
  let unsubProfile = () => {};
  const unsubAuth = onAuthStateChanged(auth, async (fbUser) => {
    unsubProfile();
    if (!fbUser) return cb(null);
    const fallback = { uid: fbUser.uid, email: fbUser.email, name: fbUser.displayName || fbUser.email, role: 'customer' };
    try {
      await ensureProfile(fbUser, pendingSignupName);
      // Live profile: role changes made in the Firebase console apply instantly.
      unsubProfile = onSnapshot(
        doc(db, 'users', fbUser.uid),
        (snap) => {
          const p = snap.data() || {};
          cb({ ...fallback, name: p.name || fallback.name, role: p.role || 'customer' });
        },
        () => cb(fallback),
      );
    } catch {
      cb(fallback);
    }
  });
  return () => {
    unsubProfile();
    unsubAuth();
  };
};

export const signUp = async ({ name, email, password }) => {
  try {
    pendingSignupName = name;
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    await ensureProfile(cred.user, name);
    pendingSignupName = null;
    return cred.user;
  } catch (e) {
    pendingSignupName = null;
    throw friendlyAuthError(e);
  }
};

export const signIn = async ({ email, password, remember = true }) => {
  try {
    await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
    return (await signInWithEmailAndPassword(auth, email, password)).user;
  } catch (e) {
    throw friendlyAuthError(e);
  }
};

export const signInWithGoogle = async () => {
  try {
    const cred = await signInWithPopup(auth, googleProvider);
    await ensureProfile(cred.user);
    return cred.user;
  } catch (e) {
    throw friendlyAuthError(e);
  }
};

export const resetPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (e) {
    throw friendlyAuthError(e);
  }
};

export const logOut = () => signOut(auth);

// ── Menu ─────────────────────────────────────────────────────
const menuCol = () => collection(db, 'menuItems');

export const subscribeMenu = (cb, onError) =>
  onSnapshot(menuCol(), (snap) => cb(snap.docs.map(mapDoc)), onError);

export const addMenuItem = async (data) =>
  (await addDoc(menuCol(), { ...data, createdAt: serverTimestamp() })).id;

export const updateMenuItem = (id, data) => {
  // eslint-disable-next-line no-unused-vars
  const { id: _omit, createdAt, ...rest } = data;
  return updateDoc(doc(db, 'menuItems', id), rest);
};

export const deleteMenuItem = (id) => deleteDoc(doc(db, 'menuItems', id));

/** Adds missing demo items and refreshes old demo images. Returns { added, updated }. */
export const syncDemoMenu = async () => {
  const existing = (await getDocs(menuCol())).docs.map(mapDoc);
  const { adds, updates } = planMenuSync(existing);
  const batch = writeBatch(db);
  adds.forEach((item) => {
    // eslint-disable-next-line no-unused-vars
    const { createdAt, ...rest } = item;
    batch.set(doc(menuCol()), { ...rest, createdAt: serverTimestamp() });
  });
  updates.forEach(({ id, patch }) => batch.update(doc(db, 'menuItems', id), patch));
  if (adds.length || updates.length) await batch.commit();
  return { added: adds.length, updated: updates.length };
};

/** Spark plan: no Firebase Storage. The image becomes a compressed data-URL string saved on the menu item. */
export const uploadMenuImage = (file) => imageFileToDataUrl(file);

// ── Orders ───────────────────────────────────────────────────
export const createOrder = async (order) =>
  (await addDoc(collection(db, 'orders'), { ...order, status: 'pending', createdAt: serverTimestamp() })).id;

export const subscribeOrders = (cb, { userId } = {}, onError) => {
  const q = userId
    ? query(collection(db, 'orders'), where('userId', '==', userId))
    : collection(db, 'orders');
  return onSnapshot(q, (snap) => cb(snap.docs.map(mapDoc)), onError);
};

export const updateOrderStatus = (id, status) => updateDoc(doc(db, 'orders', id), { status });

// ── Reservations ─────────────────────────────────────────────
export const createReservation = async (data) =>
  (await addDoc(collection(db, 'reservations'), { ...data, status: 'pending', createdAt: serverTimestamp() })).id;

export const subscribeReservations = (cb, { userId } = {}, onError) => {
  const q = userId
    ? query(collection(db, 'reservations'), where('userId', '==', userId))
    : collection(db, 'reservations');
  return onSnapshot(q, (snap) => cb(snap.docs.map(mapDoc)), onError);
};

export const updateReservationStatus = (id, status) =>
  updateDoc(doc(db, 'reservations', id), { status });

// ── Contact messages ─────────────────────────────────────────
export const sendContactMessage = (data) =>
  addDoc(collection(db, 'messages'), { ...data, createdAt: serverTimestamp() });

export const subscribeMessages = (cb, onError) =>
  onSnapshot(collection(db, 'messages'), (snap) => cb(snap.docs.map(mapDoc)), onError);
