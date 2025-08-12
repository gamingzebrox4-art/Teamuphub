import React from 'react';
import { useSelector } from 'react-redux';
import { selectTheme, toggleTheme } from '../store/slices/uiSlice';
import { useDispatch } from 'react-redux';
import { Sun, Moon, Users, Briefcase, Star } from 'lucide-react';

const LandingPage = () => {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      {/* Header */}
      <header className="relative z-10">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">TeamUpHub</span>
            </div>
            
            <button
              onClick={handleToggleTheme}
              className="p-2 rounded-lg bg-white/10 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-white/10 transition-colors"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
              ) : (
                <Sun className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 dark:text-white mb-6">
            Build Amazing{' '}
            <span className="gradient-text">Teams</span>
            {' '}& Find{' '}
            <span className="gradient-text">Projects</span>
          </h1>
          
          <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-12 max-w-2xl mx-auto">
            A premium platform where professionals connect, collaborate, and create extraordinary projects together.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button className="btn-primary px-8 py-4 text-lg">
              Get Started Free
            </button>
            <button className="btn-outline px-8 py-4 text-lg">
              Explore Projects
            </button>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mt-20">
            <div className="glass-card text-center group hover:scale-105 transition-transform">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
                Join Teams
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Connect with like-minded professionals and build amazing projects together.
              </p>
            </div>

            <div className="glass-card text-center group hover:scale-105 transition-transform">
              <div className="w-12 h-12 bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
                Freelance Projects
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Find exciting freelance opportunities and showcase your skills to the world.
              </p>
            </div>

            <div className="glass-card text-center group hover:scale-105 transition-transform">
              <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
                Premium Experience
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Enjoy a beautiful, modern interface with powerful collaboration tools.
              </p>
            </div>
          </div>

          {/* Tech Stack Info */}
          <div className="mt-20 p-6 glass rounded-2xl">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
              Built with Modern Technology
            </h3>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
              <span className="px-3 py-1 bg-white/20 dark:bg-white/10 rounded-full">React.js</span>
              <span className="px-3 py-1 bg-white/20 dark:bg-white/10 rounded-full">Redux Toolkit</span>
              <span className="px-3 py-1 bg-white/20 dark:bg-white/10 rounded-full">Node.js</span>
              <span className="px-3 py-1 bg-white/20 dark:bg-white/10 rounded-full">MongoDB</span>
              <span className="px-3 py-1 bg-white/20 dark:bg-white/10 rounded-full">Tailwind CSS</span>
              <span className="px-3 py-1 bg-white/20 dark:bg-white/10 rounded-full">Framer Motion</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;