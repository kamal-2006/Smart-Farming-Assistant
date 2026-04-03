import { useState } from 'react';
import { motion } from 'motion/react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { User, MapPin, Sprout, TrendingUp, Award, Edit2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

export default function Profile() {
  const profile = useLiveQuery(() => db.profile.toArray());
  const farmer = profile?.[0];

  const [editing, setEditing] = useState(false);

  const yieldData = [
    { year: '2022', yield: 45 },
    { year: '2023', yield: 52 },
    { year: '2024', yield: 58 },
    { year: '2025', yield: 61 },
    { year: '2026', yield: 68 },
  ];

  const soilTypes = ['Loamy', 'Clay', 'Sandy', 'Silt', 'Peaty', 'Chalky'];

  if (!farmer) {
    return (
      <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-8 xl:px-12 py-6 lg:py-8">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-8 xl:px-12 py-6 lg:py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Profile</h1>
          <motion.button
            onClick={() => setEditing(!editing)}
            className="p-2 bg-emerald-100 text-emerald-600 rounded-full"
            whileTap={{ scale: 0.9 }}
          >
            <Edit2 className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Profile Card */}
        <motion.div
          className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl p-6 text-white mb-6 shadow-lg"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-3xl">
              👨‍🌾
            </div>
            <div>
              <h2 className="text-2xl font-bold">{farmer.name}</h2>
              <p className="text-emerald-100 flex items-center gap-1 text-sm">
                <MapPin className="w-4 h-4" />
                {farmer.location}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3">
              <div className="text-2xl font-bold">{farmer.farmSize}</div>
              <div className="text-emerald-100 text-xs">Acres</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3">
              <div className="text-2xl font-bold">{farmer.crops.length}</div>
              <div className="text-emerald-100 text-xs">Crops</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3">
              <div className="text-2xl font-bold">4.5</div>
              <div className="text-emerald-100 text-xs">Years</div>
            </div>
          </div>
        </motion.div>

        {/* Farm Details */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="font-bold text-gray-900 dark:text-white mb-4">Farm Details</h3>

          {/* Soil Type Selector */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Soil Type
            </label>
            {editing ? (
              <select 
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl"
                defaultValue={farmer.soilType}
              >
                {soilTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            ) : (
              <div className="px-4 py-3 bg-emerald-50 dark:bg-gray-700 rounded-xl font-medium text-gray-900 dark:text-white">
                {farmer.soilType}
              </div>
            )}
          </div>

          {/* Farm Size */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Farm Size (Acres)
            </label>
            {editing ? (
              <input
                type="number"
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl"
                defaultValue={farmer.farmSize}
                step="0.1"
              />
            ) : (
              <div className="px-4 py-3 bg-emerald-50 dark:bg-gray-700 rounded-xl font-medium text-gray-900 dark:text-white">
                {farmer.farmSize} acres
              </div>
            )}
          </div>

          {/* Crop Portfolio */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Crop Portfolio
            </label>
            <div className="flex flex-wrap gap-2">
              {farmer.crops.map(crop => (
                <span
                  key={crop}
                  className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 rounded-full text-sm font-medium"
                >
                  {crop}
                </span>
              ))}
              {editing && (
                <button className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full text-sm font-medium">
                  + Add Crop
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Yield Predictions */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-gray-900 dark:text-white">Yield Predictions</h3>
          </div>

          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={yieldData}>
              <XAxis dataKey="year" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
              <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  border: 'none', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Bar dataKey="yield" fill="#10B981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>

          <div className="mt-4 p-3 bg-emerald-50 dark:bg-gray-700 rounded-xl">
            <p className="text-sm text-emerald-700 dark:text-emerald-400">
              📈 Your yield has increased by <strong>51%</strong> over the last 4 years!
            </p>
          </div>
        </motion.div>

        {/* Recommendations */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-amber-600" />
            <h3 className="font-bold text-gray-900 dark:text-white">Custom Recommendations</h3>
          </div>

          <div className="space-y-3">
            <div className="p-4 bg-amber-50 dark:bg-gray-700 rounded-2xl">
              <h4 className="font-medium text-amber-900 dark:text-amber-400 mb-1">For Loamy Soil</h4>
              <p className="text-sm text-amber-700 dark:text-amber-500">
                Your soil type is ideal for rice and wheat cultivation. Consider crop rotation to maintain soil health.
              </p>
            </div>

            <div className="p-4 bg-sky-50 dark:bg-gray-700 rounded-2xl">
              <h4 className="font-medium text-sky-900 dark:text-sky-400 mb-1">Farm Size Optimization</h4>
              <p className="text-sm text-sky-700 dark:text-sky-500">
                With 5.5 acres, you can maximize yield by dedicating 3 acres to rice and 2.5 acres to cotton.
              </p>
            </div>

            <div className="p-4 bg-emerald-50 dark:bg-gray-700 rounded-2xl">
              <h4 className="font-medium text-emerald-900 dark:text-emerald-400 mb-1">Location Advantage</h4>
              <p className="text-sm text-emerald-700 dark:text-emerald-500">
                Maharashtra's climate is perfect for your crop portfolio. Monsoon irrigation can reduce costs by 30%.
              </p>
            </div>
          </div>
        </motion.div>

        {editing && (
          <motion.div
            className="mt-6 flex gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <button
              onClick={() => setEditing(false)}
              className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white py-4 rounded-2xl font-medium"
            >
              Cancel
            </button>
            <button
              onClick={() => setEditing(false)}
              className="flex-1 bg-emerald-600 text-white py-4 rounded-2xl font-medium"
            >
              Save Changes
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
