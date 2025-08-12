import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectTheme, setTheme } from './store/slices/uiSlice';
import { getCurrentUser } from './store/slices/authSlice';

// Import pages (these will be created later)
import LandingPage from './pages/LandingPage';

function App() {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);

  // Initialize theme and user authentication
  useEffect(() => {
    // Set theme on mount
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme !== theme) {
      dispatch(setTheme(savedTheme));
    }
    
    // Apply theme to document
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    
    // Try to get current user if token exists
    dispatch(getCurrentUser());
  }, [dispatch, theme]);

  // Save theme to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="App">
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Placeholder for other routes */}
        <Route path="*" element={
          <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-neutral-800 dark:text-neutral-200 mb-4">
                TeamUpHub
              </h1>
              <p className="text-neutral-600 dark:text-neutral-400">
                Premium MERN stack application with Redux Toolkit
              </p>
              <p className="text-sm text-neutral-500 dark:text-neutral-500 mt-2">
                More pages coming soon...
              </p>
            </div>
          </div>
        } />
      </Routes>
    </div>
  );
}

export default App;