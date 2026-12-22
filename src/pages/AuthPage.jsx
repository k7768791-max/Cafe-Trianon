import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { ease } from '../components/Motion';
import { Logo } from '../components/Ornaments';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../i18n';
import { DEMO_ADMIN, DEMO_MODE } from '../services/api';

const BACKGROUNDS = {
  login: '/images/menu/desserts/dessert-01.jpeg',
  signup: '/images/menu/breakfast/breakfast-07.jpeg',
};

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

const strengthOf = (pw) => {
  let s = 0;
  if (pw.length >= 6) s++;
  if (pw.length >= 10) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw) || /[^\w]/.test(pw)) s++;
  return s;
};
const STRENGTH = [
  { label: 'Too short', color: 'bg-rose-400' },
  { label: 'Weak', color: 'bg-rose-400' },
  { label: 'Fair', color: 'bg-amber-400' },
  { label: 'Good', color: 'bg-sage-400' },
  { label: 'Excellent', color: 'bg-emerald-400' },
];

function Field({ id, label, type = 'text', value, onChange, autoComplete, children, error }) {
  return (
    <div>
      <div className="float-field">
        <input id={id} type={type} value={value} onChange={onChange} placeholder=" " autoComplete={autoComplete} className={error ? '!border-rose-300' : ''} />
        <label htmlFor={id}>{label}</label>
        {children}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-1 ps-2 text-xs text-rose-200">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const reveal = {
  initial: { opacity: 0, height: 0, y: -10 },
  animate: { opacity: 1, height: 'auto', y: 0, transition: { duration: 0.35, ease } },
  exit: { opacity: 0, height: 0, y: -10, transition: { duration: 0.25 } },
};

export default function AuthPage({ mode }) {
  const isLogin = mode === 'login';
  const { t, isRTL } = useLang();
  const s = isRTL ? -1 : 1;
  const { signIn, signUp, signInWithGoogle, resetPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [remember, setRemember] = useState(true);

  // 3D tilt that follows the cursor
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 20 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!isLogin && form.name.trim().length < 2) e.name = 'Please tell us your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address.';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters.';
    if (!isLogin && form.confirm !== form.password) e.confirm = 'Passwords do not match.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setBusy(true);
    try {
      if (isLogin) {
        await signIn({ email: form.email.trim(), password: form.password, remember });
        toast.success(t('Bon retour! Welcome back.'));
      } else {
        await signUp({ name: form.name.trim(), email: form.email.trim(), password: form.password });
        toast.success(t('Bienvenue, {name}! Your account is ready.', { name: form.name.split(' ')[0] }));
      }
      // GuestRoute redirects automatically once the user is set.
    } catch (err) {
      toast.error(t(err.message));
      setBusy(false);
    }
  };

  const google = async () => {
    try {
      await signInWithGoogle();
      toast.success(t('Signed in with Google'));
    } catch (err) {
      toast.error(t(err.message));
    }
  };

  const forgot = async () => {
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setErrors({ email: 'Enter your email first, then tap “Forgot password”.' });
      return;
    }
    try {
      await resetPassword(form.email.trim());
      toast.success(t('Password reset email sent ✉️'));
    } catch (err) {
      toast.error(t(err.message));
    }
  };

  const strength = strengthOf(form.password);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(8px)' }}
      transition={{ duration: 0.5 }}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cocoa-900 px-4 py-10"
    >
      {/* background photo with slow Ken Burns zoom, cross-fading between login & signup */}
      <AnimatePresence>
        <motion.img
          key={mode}
          src={BACKGROUNDS[mode]}
          alt=""
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 h-full w-full animate-kenburns object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-br from-cocoa-900/80 via-blush-600/40 to-cocoa-900/85 backdrop-blur-[3px]" />
      {/* animated light blobs */}
      <div className="absolute -start-24 top-10 h-[28rem] w-[28rem] animate-blob rounded-full bg-blush-400/40 mix-blend-screen blur-3xl" />
      <div className="absolute -bottom-24 end-0 h-[30rem] w-[30rem] animate-blob rounded-full bg-gold-400/30 mix-blend-screen blur-3xl [animation-delay:3s]" />
      <div className="absolute left-1/2 top-1/3 h-72 w-72 animate-blob rounded-full bg-sage-300/30 mix-blend-screen blur-3xl [animation-delay:6s]" />

      <Link to="/" className="glass-dark absolute start-4 top-4 z-10 flex items-center gap-2 rounded-full px-4 py-2 text-sm transition hover:bg-white/20 md:start-8 md:top-8">
        <ArrowLeft size={16} className="rtl:-scale-x-100" /> {t('Back to café')}
      </Link>
      <LanguageSwitcher variant="light" className="!absolute end-4 top-4 z-10 md:end-8 md:top-8" />

      <div className="relative z-10 grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* left: brand copy */}
        <motion.div
          initial={{ opacity: 0, x: -40 * s }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.9, ease }}
          className="hidden text-white lg:block"
        >
          <Logo className="h-20 w-20" light />
          <p className="mt-8 font-script text-5xl text-gold-300">{isLogin ? t('Bon retour') : t('Rejoignez-nous')}</p>
          <h1 className="mt-2 font-display text-6xl leading-tight">
            {isLogin ? t('Welcome back to Café Trianon') : t('Become part of the Trianon family')}
          </h1>
          <p className="mt-6 max-w-md font-serif text-2xl text-white/80">
            {isLogin
              ? t('Sign in to reorder your favourites, track your orders and manage your table bookings.')
              : t('Create an account to order ahead, save your favourites and reserve your table in seconds.')}
          </p>
        </motion.div>

        {/* right: glass card */}
        <div style={{ perspective: 1200 }} className="mx-auto w-full max-w-md">
          <motion.div
            onMouseMove={onMove}
            onMouseLeave={() => {
              mx.set(0);
              my.set(0);
            }}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.8, ease }}
            className="relative overflow-hidden rounded-[2.5rem] border border-white/30 bg-white/10 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl md:p-10"
          >
            {/* glossy highlight */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent" />

            <div className="relative text-center lg:hidden">
              <Logo className="mx-auto h-14 w-14" light />
            </div>

            {/* segmented toggle */}
            <div className="relative mt-4 grid grid-cols-2 rounded-full bg-white/10 p-1 lg:mt-0">
              {['login', 'signup'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => navigate(m === 'login' ? '/login' : '/signup', { replace: true, state: location.state })}
                  className={`relative rounded-full py-2.5 text-sm font-medium transition-colors ${mode === m ? 'text-cocoa-900' : 'text-white/80 hover:text-white'}`}
                >
                  {mode === m && (
                    <motion.span layoutId="auth-toggle" className="absolute inset-0 rounded-full bg-white shadow-lg" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                  <span className="relative">{m === 'login' ? t('Sign in') : t('Create account')}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={mode} initial={{ opacity: 0, x: (isLogin ? -20 : 20) * s }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: (isLogin ? 20 : -20) * s }} transition={{ duration: 0.3 }}>
                <h2 className="mt-8 font-display text-3xl text-white">{isLogin ? t('Sign in') : t('Create your account')}</h2>
                <p className="mt-1 text-sm text-white/70">{isLogin ? t('Enter your details to continue.') : t('It only takes a moment.')}</p>
              </motion.div>
            </AnimatePresence>

            <form onSubmit={submit} className="relative mt-6 space-y-4" noValidate>
              <AnimatePresence initial={false}>
                {!isLogin && (
                  <motion.div key="name" {...reveal}>
                    <Field id="name" label={t('Full name')} value={form.name} onChange={set('name')} autoComplete="name" error={errors.name && t(errors.name)} />
                  </motion.div>
                )}
              </AnimatePresence>

              <Field id="email" label={t('Email address')} type="email" value={form.email} onChange={set('email')} autoComplete="email" error={errors.email && t(errors.email)} />

              <Field
                id="password"
                label={t('Password')}
                type={showPw ? 'text' : 'password'}
                value={form.password}
                onChange={set('password')}
                autoComplete={isLogin ? 'current-password' : 'new-password'}
                error={errors.password && t(errors.password)}
              >
                <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute end-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white" aria-label={t('Toggle password visibility')}>
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </Field>

              <AnimatePresence initial={false}>
                {!isLogin && (
                  <motion.div key="extra" {...reveal} className="space-y-4">
                    {form.password && (
                      <div>
                        <div className="flex gap-1">
                          {[0, 1, 2, 3].map((i) => (
                            <motion.div
                              key={i}
                              className={`h-1.5 flex-1 rounded-full ${i < strength ? STRENGTH[strength].color : 'bg-white/20'}`}
                              initial={false}
                              animate={{ scaleX: i < strength ? 1 : 0.6, opacity: i < strength ? 1 : 0.5 }}
                            />
                          ))}
                        </div>
                        <p className="mt-1 text-xs text-white/70">{t('Strength: {level}', { level: t(STRENGTH[strength].label) })}</p>
                      </div>
                    )}
                    <Field id="confirm" label={t('Confirm password')} type={showPw ? 'text' : 'password'} value={form.confirm} onChange={set('confirm')} autoComplete="new-password" error={errors.confirm && t(errors.confirm)} />
                  </motion.div>
                )}
              </AnimatePresence>

              {isLogin && (
                <div className="flex items-center justify-between text-sm text-white/80">
                  <label className="flex cursor-pointer items-center gap-2">
                    <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-4 w-4 accent-gold-500" />
                    {t('Remember me')}
                  </label>
                  <button type="button" onClick={forgot} className="hover:text-gold-300">
                    {t('Forgot password?')}
                  </button>
                </div>
              )}

              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={busy} className="btn-gold w-full py-4 text-base">
                {busy && <Loader2 size={18} className="animate-spin" />}
                {isLogin ? t('Sign in') : t('Create account')}
              </motion.button>

              <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-white/50">
                <span className="h-px flex-1 bg-white/20" /> {t('or')} <span className="h-px flex-1 bg-white/20" />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={google}
                className="btn w-full border border-white/30 bg-white/90 py-3.5 text-cocoa-900 hover:bg-white"
              >
                <GoogleIcon /> {t('Continue with Google')}
              </motion.button>
            </form>

            {DEMO_MODE && isLogin && (
              <button
                type="button"
                onClick={() => setForm((f) => ({ ...f, email: DEMO_ADMIN.email, password: DEMO_ADMIN.password }))}
                className="relative mt-6 w-full rounded-2xl border border-dashed border-gold-300/60 bg-white/5 p-3 text-start text-xs text-white/80 transition hover:bg-white/10"
              >
                <span className="font-semibold text-gold-300">{t('Demo admin:')}</span>{' '}
                <span dir="ltr">{DEMO_ADMIN.email} / {DEMO_ADMIN.password}</span>
                <span className="block text-white/50">{t('Tap to fill in the form')}</span>
              </button>
            )}

            <p className="relative mt-6 text-center text-sm text-white/70">
              {isLogin ? t('New to Café Trianon?') : t('Already have an account?')}{' '}
              <Link to={isLogin ? '/signup' : '/login'} replace state={location.state} className="font-semibold text-gold-300 hover:underline">
                {isLogin ? t('Create an account') : t('Sign in')}
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
