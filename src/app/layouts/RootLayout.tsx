import { useState, useEffect } from 'react';
import { Outlet } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import BottomNav from '../components/BottomNav';
import TopBar from '../components/TopBar';
import InstallPrompt from '../components/InstallPrompt';
import SplashScreen from '../components/SplashScreen';
import FeatureTour from '../components/FeatureTour';
import { initializeMockData } from '../mockData';
import { registerServiceWorker, initPWAInstallPrompt } from '../pwa';
import { setupAccessibility } from '../utils/accessibility';
import { motion } from 'motion/react';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes
    },
  },
});

export default function RootLayout() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncing, setSyncing] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Hide splash after initialization
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 1500);

    // Initialize database with mock data
    initializeMockData();

    // Register service worker for PWA
    registerServiceWorker();
    initPWAInstallPrompt();

    // Setup accessibility features
    setupAccessibility();

    // Setup online/offline listeners
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleSync = async () => {
    setSyncing(true);
    // Simulate sync
    await new Promise(resolve => setTimeout(resolve, 2000));
    setSyncing(false);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <QueryClientProvider client={queryClient}>
      {showSplash && <SplashScreen />}
      <div className={`min-h-screen bg-gray-50 ${darkMode ? 'dark' : ''}`}>
        <TopBar 
          isOnline={isOnline} 
          syncing={syncing} 
          onSync={handleSync}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
        />
        
        <motion.main 
          id="main-content"
          className="pb-20 pt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Outlet />
        </motion.main>

        <BottomNav />
        <InstallPrompt />
        <FeatureTour />
      </div>
    </QueryClientProvider>
  );
}