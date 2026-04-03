import { motion } from 'motion/react';

export default function SkeletonLoader() {
  return (
    <div className="max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Header Skeleton */}
      <motion.div
        className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded-2xl w-3/4 mb-4" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-2xl w-1/2" />
      </motion.div>

      {/* Cards Skeleton */}
      {Array.from({ length: 3 }).map((_, i) => (
        <motion.div
          key={i}
          className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
        >
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-2xl w-2/3 mb-4" />
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-xl w-full" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-xl w-5/6" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-xl w-4/6" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
