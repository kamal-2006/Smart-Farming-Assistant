import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, X } from 'lucide-react';
import { showInstallPrompt } from '../pwa';

export default function InstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // Show prompt after 5 seconds if not already installed
    const timer = setTimeout(() => {
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
      if (!isStandalone && !localStorage.getItem('installPromptDismissed')) {
        setShowPrompt(true);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleInstall = async () => {
    await showInstallPrompt();
    setShowPrompt(false);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    localStorage.setItem('installPromptDismissed', 'true');
  };

  return (
    <AnimatePresence>
      {showPrompt && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleDismiss}
          />
          <motion.div
            className="fixed bottom-24 left-4 right-4 bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-2xl z-50 max-w-md mx-auto"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25 }}
          >
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <span className="text-3xl">🌾</span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                  Install FarmAssist
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Get the full app experience with offline access and faster loading
                </p>

                <div className="flex gap-2">
                  <motion.button
                    onClick={handleInstall}
                    className="flex-1 bg-emerald-600 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2"
                    whileTap={{ scale: 0.98 }}
                  >
                    <Download className="w-5 h-5" />
                    Install Now
                  </motion.button>
                  <motion.button
                    onClick={handleDismiss}
                    className="px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-xl font-medium"
                    whileTap={{ scale: 0.98 }}
                  >
                    Later
                  </motion.button>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <span className="text-emerald-600">✓</span> Works Offline
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-emerald-600">✓</span> Fast Loading
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-emerald-600">✓</span> Home Screen
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
