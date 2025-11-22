import { Link, useLocation } from 'react-router-dom';
import { Home, Grid3x3, User, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Accueil', icon: Home },
    { path: '/categories', label: 'Catégories', icon: Grid3x3 },
    { path: '/messages', label: 'Messages', icon: MessageCircle },
    { path: '/profile', label: 'Profil', icon: User },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Desktop Navbar - Fixed Top */}
      <nav className="hidden lg:block fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-clamp-lg">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-clamp-sm">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              <span className="text-clamp-xl font-bold text-gray-900">Kiraa</span>
            </Link>

            {/* Desktop Nav Links */}
            <div className="flex items-center gap-clamp-md">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="relative"
                  >
                    <motion.div
                      className={`flex items-center gap-2 px-clamp-lg py-clamp-sm rounded-xl transition-colors ${
                        active
                          ? 'text-primary-600 bg-primary-50'
                          : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon size={20} />
                      <span className="text-clamp-sm font-medium">{item.label}</span>
                    </motion.div>
                    {active && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 rounded-full"
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navbar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 shadow-lg">
        <div className="grid grid-cols-4 h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className="relative flex flex-col items-center justify-center"
              >
                <motion.div
                  className={`flex flex-col items-center gap-1 ${
                    active ? 'text-primary-600' : 'text-gray-500'
                  }`}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon size={24} strokeWidth={active ? 2.5 : 2} />
                  <span className="text-xs font-medium">{item.label}</span>
                </motion.div>
                {active && (
                  <motion.div
                    layoutId="activeMobileTab"
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary-600 rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Spacer for fixed navbar */}
      <div className="hidden lg:block h-16" />
      <div className="lg:hidden h-16" />
    </>
  );
};

export default Navbar;
