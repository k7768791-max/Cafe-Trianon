import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from './Loader';

/**
 * Redirects exactly once when mounted. React Router's <Navigate> navigates again on every
 * re-render, which loops if a page re-renders while its exit animation is still playing.
 */
function Redirect({ to, state }) {
  const navigate = useNavigate();
  useEffect(() => {
    navigate(to, { replace: true, state });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <Loader full />;
  if (!user) return <Redirect to="/login" state={{ from: location.pathname }} />;
  return children;
}

export function AdminRoute({ children }) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();
  if (loading) return <Loader full />;
  if (!user) return <Redirect to="/login" state={{ from: location.pathname }} />;
  if (!isAdmin) return <Redirect to="/" />;
  return children;
}

/** Login/Signup: bounce away if already signed in. */
export function GuestRoute({ children }) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();
  if (loading) return <Loader full />;
  if (user) return <Redirect to={location.state?.from || (isAdmin ? '/admin' : '/')} />;
  return children;
}
