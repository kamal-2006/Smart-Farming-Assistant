import { motion } from 'motion/react';
import { Cloud, CloudRain, Wind, Droplets } from 'lucide-react';

export default function Weather() {
  // Generate random weather radar data
  const radarData = Array.from({ length: 100 }, (_, i) => ({
    id: i,
    intensity: Math.random(),
  }));

  const getIntensityColor = (intensity: number) => {
    if (intensity < 0.2) return 'rgba(16, 185, 129, 0.2)'; // Light green
    if (intensity < 0.4) return 'rgba(34, 197, 94, 0.4)';
    if (intensity < 0.6) return 'rgba(250, 204, 21, 0.6)'; // Yellow
    if (intensity < 0.8) return 'rgba(249, 115, 22, 0.8)'; // Orange
    return 'rgba(239, 68, 68, 0.9)'; // Red
  };

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-8 xl:px-12 py-6 lg:py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Weather Radar</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Real-time rainfall and weather patterns
        </p>

        {/* Radar Map */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg mb-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="relative aspect-square bg-gradient-to-br from-sky-100 to-sky-200 dark:from-gray-700 dark:to-gray-600 rounded-2xl overflow-hidden">
            {/* Grid */}
            <div className="absolute inset-0 grid grid-cols-10 grid-rows-10">
              {radarData.map((cell, i) => (
                <motion.div
                  key={cell.id}
                  className="border border-white/10"
                  style={{ backgroundColor: getIntensityColor(cell.intensity) }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.005 }}
                />
              ))}
            </div>

            {/* Center Location Marker */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <motion.div
                className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full" />
                </div>
              </motion.div>
            </div>

            {/* Circular Rings */}
            {[1, 2, 3].map((ring) => (
              <motion.div
                key={ring}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white/30 rounded-full"
                style={{ width: `${ring * 33}%`, height: `${ring * 33}%` }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: ring * 0.2 }}
              />
            ))}
          </div>

          {/* Legend */}
          <div className="mt-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: 'rgba(16, 185, 129, 0.4)' }} />
              <span className="text-gray-600 dark:text-gray-400">Light</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: 'rgba(250, 204, 21, 0.6)' }} />
              <span className="text-gray-600 dark:text-gray-400">Moderate</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: 'rgba(249, 115, 22, 0.8)' }} />
              <span className="text-gray-600 dark:text-gray-400">Heavy</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: 'rgba(239, 68, 68, 0.9)' }} />
              <span className="text-gray-600 dark:text-gray-400">Severe</span>
            </div>
          </div>
        </motion.div>

        {/* Rain Probability */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <CloudRain className="w-5 h-5 text-sky-600" />
            Rain Probability (Next 24 Hours)
          </h3>

          <div className="space-y-3">
            {Array.from({ length: 8 }).map((_, i) => {
              const hour = new Date();
              hour.setHours(hour.getHours() + i * 3);
              const probability = Math.floor(Math.random() * 100);
              
              return (
                <motion.div
                  key={i}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                >
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300 w-16">
                    {hour.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <div className="flex-1 h-6 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${probability > 70 ? 'bg-red-500' : probability > 40 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${probability}%` }}
                      transition={{ duration: 0.8, delay: 0.4 + i * 0.05 }}
                    />
                  </div>
                  <span className="text-sm font-bold text-gray-900 dark:text-white w-12 text-right">
                    {probability}%
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Weather Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Wind, label: 'Wind Speed', value: '12 km/h', color: 'sky' },
            { icon: Droplets, label: 'Humidity', value: '68%', color: 'blue' },
            { icon: Cloud, label: 'Cloud Cover', value: '45%', color: 'gray' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className={`bg-${stat.color}-50 dark:bg-gray-800 rounded-2xl p-4`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + i * 0.1 }}
            >
              <stat.icon className={`w-6 h-6 text-${stat.color}-600 mb-2`} />
              <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">{stat.label}</div>
              <div className="font-bold text-gray-900 dark:text-white">{stat.value}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
