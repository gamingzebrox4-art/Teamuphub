import { Toaster } from 'sonner';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Landing from './pages/Landing.jsx';
import Auth from './pages/Auth.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Teams from './pages/Teams.jsx';
import Projects from './pages/Projects.jsx';
import Profile from './pages/Profile.jsx';
import Admin from './pages/Admin.jsx';
import { useAuth } from './hooks/useAuth.js';

const PageWrapper = ({ children }) => (
  <motion.main
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.25 }}
    className="container py-8"
  >
    {children}
  </motion.main>
);

const PrivateRoute = ({ children, admin }) => {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  if (admin && !user?.isAdmin) return <Navigate to="/" replace />;
  return children;
};

export default function App() {
  const location = useLocation();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper><Landing /></PageWrapper>} />
          <Route path="/auth" element={<PageWrapper><Auth /></PageWrapper>} />
          <Route path="/dashboard" element={<PrivateRoute><PageWrapper><Dashboard /></PageWrapper></PrivateRoute>} />
          <Route path="/teams" element={<PageWrapper><Teams /></PageWrapper>} />
          <Route path="/projects" element={<PageWrapper><Projects /></PageWrapper>} />
          <Route path="/profile" element={<PrivateRoute><PageWrapper><Profile /></PageWrapper></PrivateRoute>} />
          <Route path="/admin" element={<PrivateRoute admin><PageWrapper><Admin /></PageWrapper></PrivateRoute>} />
        </Routes>
      </AnimatePresence>
      <Toaster richColors position="top-right" />
    </div>
  );
}