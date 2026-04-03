import { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator as CalcIcon, Sprout, Droplets } from 'lucide-react';

export default function Calculator() {
  const [farmSize, setFarmSize] = useState(5);
  const [cropType, setCropType] = useState('rice');
  const [soilType, setSoilType] = useState('loamy');

  const calculateFertilizer = () => {
    const baseAmount = farmSize * 30; // Base kg per acre
    const cropMultiplier = cropType === 'rice' ? 1.2 : cropType === 'wheat' ? 1.0 : 1.5;
    const soilMultiplier = soilType === 'loamy' ? 1.0 : soilType === 'clay' ? 1.2 : 0.8;
    
    return {
      nitrogen: Math.round(baseAmount * cropMultiplier * soilMultiplier * 0.4),
      phosphorus: Math.round(baseAmount * cropMultiplier * soilMultiplier * 0.3),
      potassium: Math.round(baseAmount * cropMultiplier * soilMultiplier * 0.3),
      total: Math.round(baseAmount * cropMultiplier * soilMultiplier),
    };
  };

  const result = calculateFertilizer();

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-8 xl:px-12 py-6 lg:py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Fertilizer Calculator</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Calculate optimal fertilizer dosage for your farm
        </p>

        {/* Input Card */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg mb-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <CalcIcon className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-gray-900 dark:text-white">Input Details</h3>
          </div>

          {/* Farm Size Slider */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Farm Size: <span className="text-emerald-600 font-bold">{farmSize} acres</span>
            </label>
            <input
              type="range"
              min="1"
              max="20"
              step="0.5"
              value={farmSize}
              onChange={(e) => setFarmSize(parseFloat(e.target.value))}
              className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1 acre</span>
              <span>20 acres</span>
            </div>
          </div>

          {/* Crop Type */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Crop Type
            </label>
            <select
              value={cropType}
              onChange={(e) => setCropType(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="rice">🌾 Rice</option>
              <option value="wheat">🌾 Wheat</option>
              <option value="cotton">🌱 Cotton</option>
              <option value="sugarcane">🎋 Sugarcane</option>
              <option value="vegetables">🥬 Vegetables</option>
            </select>
          </div>

          {/* Soil Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Soil Type
            </label>
            <select
              value={soilType}
              onChange={(e) => setSoilType(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="loamy">Loamy</option>
              <option value="clay">Clay</option>
              <option value="sandy">Sandy</option>
              <option value="silt">Silt</option>
            </select>
          </div>
        </motion.div>

        {/* Results Card */}
        <motion.div
          className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl p-6 text-white shadow-lg mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="font-bold text-xl mb-4">Recommended Dosage</h3>

          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 mb-4">
            <div className="text-4xl font-bold mb-2">{result.total} kg</div>
            <div className="text-emerald-100">Total NPK Fertilizer</div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3">
              <div className="text-2xl font-bold">{result.nitrogen}</div>
              <div className="text-emerald-100 text-xs">Nitrogen (N)</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3">
              <div className="text-2xl font-bold">{result.phosphorus}</div>
              <div className="text-emerald-100 text-xs">Phosphorus (P)</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3">
              <div className="text-2xl font-bold">{result.potassium}</div>
              <div className="text-emerald-100 text-xs">Potassium (K)</div>
            </div>
          </div>
        </motion.div>

        {/* Application Schedule */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="font-bold text-gray-900 dark:text-white mb-4">Application Schedule</h3>

          <div className="space-y-3">
            {[
              { stage: 'Base Application', percentage: 40, timing: 'At sowing/planting' },
              { stage: 'First Top Dressing', percentage: 30, timing: '3-4 weeks after sowing' },
              { stage: 'Second Top Dressing', percentage: 30, timing: '6-8 weeks after sowing' },
            ].map((schedule, i) => (
              <motion.div
                key={i}
                className="p-4 bg-emerald-50 dark:bg-gray-700 rounded-2xl"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900 dark:text-white">{schedule.stage}</h4>
                  <span className="font-bold text-emerald-600">{Math.round(result.total * schedule.percentage / 100)} kg</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{schedule.timing}</p>
                <div className="mt-2 h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-emerald-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${schedule.percentage}%` }}
                    transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tips */}
        <motion.div
          className="mt-6 bg-sky-50 dark:bg-gray-800 border border-sky-200 dark:border-gray-700 rounded-2xl p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Droplets className="w-5 h-5 text-sky-600" />
            <h4 className="font-medium text-sky-900 dark:text-sky-400">Pro Tips</h4>
          </div>
          <ul className="text-sm text-sky-700 dark:text-sky-500 space-y-1">
            <li>• Apply fertilizer on moist soil for better absorption</li>
            <li>• Avoid application before heavy rain</li>
            <li>• Mix with organic compost for improved results</li>
          </ul>
        </motion.div>
      </motion.div>
    </div>
  );
}
