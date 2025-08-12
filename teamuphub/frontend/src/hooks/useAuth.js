import { useSelector } from 'react-redux';

export const useAuth = () => {
  const { user, isAuthenticated, loading } = useSelector((s) => s.auth);
  return { user, isAuthenticated, loading };
};