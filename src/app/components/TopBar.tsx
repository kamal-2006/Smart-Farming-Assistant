import { Wifi, WifiOff, RefreshCw, Moon, Sun, Menu } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router';

interface TopBarProps {
  isOnline: boolean;
  syncing: boolean;
  onSync: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function TopBar({ isOnline, syncing, onSync, darkMode, onToggleDarkMode }: TopBarProps) {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { path: '/assistant', label: 'Voice Assistant', icon: '🎤' },
    { path: '/timeline', label: 'Crop Timeline', icon: '📊' },
    { path: '/profile', label: 'Profile', icon: '👤' },
    { path: '/marketplace', label: 'Marketplace', icon: '🛒' },
    { path: '/weather', label: 'Weather Radar', icon: '🌦️' },
    { path: '/calculator', label: 'Calculator', icon: '🧮' },
    { path: '/journal', label: 'Farm Journal', icon: '📔' },
  ];

  return (
    <>
      <motion.header 
        className="fixed top-0 left-0 right-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 z-40"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white text-xl">🌾</span>
            </div>
            <div>
              <h1 className="font-bold text-gray-900 dark:text-white">FarmAssist</h1>
              <p className="text-xs text-gray-500">Smart Farming</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Online/Offline Status */}
            <motion.div 
              className="flex items-center gap-1 px-2 py-1 rounded-full text-xs"
              animate={{ 
                backgroundColor: isOnline ? 'rgb(209, 250, 229)' : 'rgb(254, 226, 226)',
                color: isOnline ? 'rgb(16, 185, 129)' : 'rgb(239, 68, 68)'
              }}
            >
              {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              <span className="font-medium">{isOnline ? 'Online' : 'Offline'}</span>
            </motion.div>

            {/* Sync Button */}
            <motion.button
              onClick={onSync}
              disabled={syncing}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
              whileTap={{ scale: 0.9 }}
            >
              <RefreshCw className={`w-5 h-5 text-gray-600 dark:text-gray-400 ${syncing ? 'animate-spin' : ''}`} />
            </motion.button>

            {/* Dark Mode Toggle */}
            <motion.button
              onClick={onToggleDarkMode}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
              whileTap={{ scale: 0.9 }}
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </motion.button>

            {/* Menu Button */}
            <motion.button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
              whileTap={{ scale: 0.9 }}
            >
              <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Dropdown Menu */}
      {showMenu && (
        <>
          <div 
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setShowMenu(false)}
          />
          <motion.div
            className="fixed top-16 right-4 bg-white dark:bg-gray-900 rounded-3xl shadow-xl z-50 overflow-hidden w-64"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {menuItems.map((item, index) => (
              <motion.button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setShowMenu(false);
                }}
                className="w-full px-4 py-3 flex items-center gap-3 hover:bg-emerald-50 dark:hover:bg-gray-800 transition-colors text-left border-b border-gray-100 dark:border-gray-800 last:border-b-0"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="text-gray-900 dark:text-white font-medium">{item.label}</span>
              </motion.button>
            ))}
          </motion.div>
        </>
      )}
    </>
  );
}
