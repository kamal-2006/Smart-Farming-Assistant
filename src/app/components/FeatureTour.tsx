import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';

const tourSteps = [
  {
    title: '🌾 Welcome to FarmAssist',
    description: 'Your AI-powered farming companion with offline support',
    icon: '🌾'
  },
  {
    title: '📸 Disease Scanner',
    description: 'Scan crop leaves to detect diseases with 90%+ accuracy',
    icon: '📸'
  },
  {
    title: '💰 Market Intelligence',
    description: 'Track live crop prices and get best time to sell alerts',
    icon: '💰'
  },
  {
    title: '🎤 Voice Assistant',
    description: 'Ask farming questions in Hindi, Tamil, or English',
    icon: '🎤'
  },
  {
    title: '📱 Works Offline',
    description: 'Access all features without internet connection',
    icon: '📱'
  }
];

export default function FeatureTour() {
  const [showTour, setShowTour] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const hasSeenTour = localStorage.getItem('hasSeenTour');
    if (!hasSeenTour) {
      // Show tour after splash screen
      const timer = setTimeout(() => {
        setShowTour(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    setShowTour(false);
    localStorage.setItem('hasSeenTour', 'true');
  };

  const step = tourSteps[currentStep];

  return (
    <AnimatePresence>
      {showTour && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[90]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-md mx-auto bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl z-[90]"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            key={currentStep}
          >
            <button
              onClick={handleComplete}
              className="absolute top-4 right-4 w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <motion.div
              className="text-center"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <div className="text-6xl mb-4">{step.icon}</div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                {step.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                {step.description}
              </p>

              {/* Progress Dots */}
              <div className="flex justify-center gap-2 mb-6">
                {tourSteps.map((_, index) => (
                  <motion.div
                    key={index}
                    className={`h-2 rounded-full transition-all ${
                      index === currentStep
                        ? 'w-8 bg-emerald-600'
                        : 'w-2 bg-gray-300 dark:bg-gray-600'
                    }`}
                  />
                ))}
              </div>

              {/* Navigation */}
              <motion.button
                onClick={handleNext}
                className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-medium flex items-center justify-center gap-2"
                whileTap={{ scale: 0.98 }}
              >
                {currentStep < tourSteps.length - 1 ? (
                  <>
                    Next
                    <ArrowRight className="w-5 h-5" />
                  </>
                ) : (
                  'Get Started'
                )}
              </motion.button>

              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="mt-3 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  Back
                </button>
              )}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
