// Picks the backend: Firebase when .env is configured, otherwise local demo mode.
import { isFirebaseConfigured } from '../firebase/config';
import * as firebaseApi from './firebaseApi';
import * as localApi from './localApi';

export const DEMO_MODE = !isFirebaseConfigured;
export const DEMO_ADMIN = localApi.DEMO_ADMIN;

const api = DEMO_MODE ? localApi : firebaseApi;
export default api;

export const ORDER_STATUSES = ['pending', 'preparing', 'ready', 'completed', 'cancelled'];

export const STATUS_STYLES = {
  pending: 'bg-amber-100 text-amber-800',
  preparing: 'bg-sky-100 text-sky-800',
  ready: 'bg-sage-200 text-sage-600',
  completed: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-rose-100 text-rose-700',
  confirmed: 'bg-emerald-100 text-emerald-800',
};
