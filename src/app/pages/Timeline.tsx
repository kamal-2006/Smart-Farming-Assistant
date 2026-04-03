import { motion } from 'motion/react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { Sprout, Camera, FileText } from 'lucide-react';

export default function Timeline() {
  const timelines = useLiveQuery(() => db.cropTimeline.toArray());

  const stages = [
    { name: 'Sowing', progress: 100, icon: '🌱' },
    { name: 'Germination', progress: 100, icon: '🌿' },
    { name: 'Vegetative Growth', progress: 45, icon: '🌾' },
    { name: 'Flowering', progress: 0, icon: '🌸' },
    { name: 'Harvesting', progress: 0, icon: '🌾' },
  ];

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-8 xl:px-12 py-6 lg:py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Crop Timeline</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Track your crop growth stages
        </p>

        {timelines?.map((timeline, index) => (
          <motion.div
            key={timeline.id}
            className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{timeline.cropName}</h2>
                <p className="text-sm text-gray-500">Current: {timeline.stage}</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-emerald-600">{timeline.progress}%</div>
                <p className="text-xs text-gray-500">Complete</p>
              </div>
            </div>

            {/* Overall Progress Bar */}
            <div className="mb-6">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${timeline.progress}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
            </div>

            {/* Stages */}
            <div className="space-y-4 mb-6">
              {stages.map((stage, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
                    stage.progress > 0 ? 'bg-emerald-100' : 'bg-gray-100 dark:bg-gray-700'
                  }`}>
                    {stage.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-900 dark:text-white">{stage.name}</span>
                      <span className="text-sm text-gray-500">{stage.progress}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full ${stage.progress === 100 ? 'bg-emerald-500' : stage.progress > 0 ? 'bg-amber-500' : 'bg-gray-400'}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${stage.progress}%` }}
                        transition={{ duration: 0.8, delay: 0.7 + i * 0.1 }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-emerald-50 dark:bg-gray-700 rounded-2xl p-3">
                <p className="text-xs text-emerald-700 dark:text-emerald-400 mb-1">Started</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {new Date(timeline.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <div className="bg-sky-50 dark:bg-gray-700 rounded-2xl p-3">
                <p className="text-xs text-sky-700 dark:text-sky-400 mb-1">Expected Harvest</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {new Date(timeline.expectedHarvestDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>

            {/* Photo History */}
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <Camera className="w-4 h-4 text-emerald-600" />
                Photo History
              </h3>
              <div className="grid grid-cols-4 gap-2">
                {timeline.photos.map((photo, i) => (
                  <motion.img
                    key={i}
                    src={photo}
                    alt={`Growth ${i + 1}`}
                    className="w-full aspect-square object-cover rounded-xl"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + i * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  />
                ))}
                <motion.button
                  className="w-full aspect-square bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600"
                  whileTap={{ scale: 0.95 }}
                >
                  <Camera className="w-6 h-6 text-gray-400" />
                </motion.button>
              </div>
            </div>

            {/* Notes */}
            {timeline.notes.length > 0 && (
              <div className="mt-6">
                <h3 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-600" />
                  Notes
                </h3>
                <div className="space-y-2">
                  {timeline.notes.map((note, i) => (
                    <div key={i} className="bg-gray-50 dark:bg-gray-700 rounded-xl p-3">
                      <p className="text-sm text-gray-700 dark:text-gray-300">{note}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
