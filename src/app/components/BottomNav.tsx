import { NavLink } from 'react-router';
import { Home, Camera, TrendingUp, Bell } from 'lucide-react';
import { motion } from 'motion/react';
import { triggerHaptic } from '../utils/accessibility';

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/scanner', icon: Camera, label: 'Scan' },
  { path: '/market', icon: TrendingUp, label: 'Market' },
  { path: '/alerts', icon: Bell, label: 'Alerts' },
];

export default function BottomNav() {
  return (
    <motion.nav 
      className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 z-50"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <div className="max-w-md mx-auto px-4">
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center flex-1 transition-all duration-200 ${
                  isActive ? 'text-emerald-600' : 'text-gray-500'
                }`
              }
              onClick={() => triggerHaptic('light')}
            >
              {({ isActive }) => (
                <motion.div 
                  className="flex flex-col items-center"
                  whileTap={{ scale: 0.9 }}
                >
                  <motion.div
                    animate={isActive ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    <item.icon className="w-6 h-6 mb-1" />
                  </motion.div>
                  <span className="text-xs font-medium">{item.label}</span>
                  {isActive && (
                    <motion.div
                      className="w-1 h-1 bg-emerald-600 rounded-full mt-1"
                      layoutId="activeIndicator"
                    />
                  )}
                </motion.div>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}