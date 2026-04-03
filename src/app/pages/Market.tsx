import { useState } from 'react';
import { motion } from 'motion/react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { Search, TrendingUp, TrendingDown, Minus, Award, LineChart as LineChartIcon } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

export default function Market() {
  const cropPrices = useLiveQuery(() => db.cropPrices.toArray());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCrop, setSelectedCrop] = useState<any>(null);

  const filteredPrices = cropPrices?.filter(crop =>
    crop.crop.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-emerald-600" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-600" />;
      default: return <Minus className="w-4 h-4 text-gray-400" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-emerald-600 bg-emerald-50';
      case 'down': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-8 xl:px-12 py-6 lg:py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Market Prices</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Real-time crop prices and trends
        </p>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search crops..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* Best Time to Sell Alert */}
        {cropPrices?.some(c => c.bestTimeToSell) && (
          <motion.div
            className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-3xl p-4 mb-6 text-white"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="flex items-center gap-3">
              <Award className="w-8 h-8" />
              <div>
                <h3 className="font-bold">Best Time to Sell!</h3>
                <p className="text-sm text-amber-100">
                  {cropPrices.filter(c => c.bestTimeToSell).map(c => c.crop).join(', ')} prices are favorable
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Price Cards */}
        <div className="space-y-3">
          {filteredPrices?.map((crop, index) => (
            <motion.div
              key={crop.id}
              className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedCrop(selectedCrop?.id === crop.id ? null : crop)}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-xl flex items-center justify-center text-2xl">
                    {crop.crop === 'Rice' ? '🌾' : crop.crop === 'Wheat' ? '🌾' : crop.crop === 'Cotton' ? '🌱' : crop.crop === 'Sugarcane' ? '🎋' : crop.crop === 'Tomato' ? '🍅' : crop.crop === 'Onion' ? '🧅' : crop.crop === 'Potato' ? '🥔' : '🌶️'}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white">{crop.crop}</h3>
                    <p className="text-sm text-gray-500">{crop.region}</p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-bold text-lg text-gray-900 dark:text-white">
                    {crop.price.toFixed(0)}
                  </div>
                  <div className="text-xs text-gray-500">{crop.unit}</div>
                  <div className={`flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${getTrendColor(crop.trend)}`}>
                    {getTrendIcon(crop.trend)}
                    {Math.abs(crop.changePercent).toFixed(1)}%
                  </div>
                </div>
              </div>

              {/* Sparkline */}
              <div className="mt-3">
                <ResponsiveContainer width="100%" height={40}>
                  <LineChart data={crop.priceHistory.slice(-7).map((price, i) => ({ price, day: i }))}>
                    <Line 
                      type="monotone" 
                      dataKey="price" 
                      stroke={crop.trend === 'up' ? '#10B981' : crop.trend === 'down' ? '#EF4444' : '#9CA3AF'} 
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Best Time Badge */}
              {crop.bestTimeToSell && (
                <motion.div
                  className="mt-3 bg-amber-50 border border-amber-200 rounded-xl p-2 flex items-center gap-2"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                >
                  <Award className="w-4 h-4 text-amber-600" />
                  <span className="text-xs font-medium text-amber-700">Best time to sell</span>
                </motion.div>
              )}

              {/* Expanded Details */}
              {selectedCrop?.id === crop.id && (
                <motion.div
                  className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                >
                  <h4 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <LineChartIcon className="w-4 h-4 text-emerald-600" />
                    30-Day Price Trend
                  </h4>
                  <ResponsiveContainer width="100%" height={150}>
                    <LineChart data={crop.priceHistory.map((price, i) => ({ price, day: i + 1 }))}>
                      <XAxis dataKey="day" stroke="#9CA3AF" style={{ fontSize: '10px' }} />
                      <YAxis stroke="#9CA3AF" style={{ fontSize: '10px' }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                          border: 'none', 
                          borderRadius: '8px',
                          fontSize: '12px'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="price" 
                        stroke="#10B981" 
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>

                  {/* Regional Comparison */}
                  <div className="mt-4">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-3">Regional Comparison</h4>
                    <div className="space-y-2">
                      {['Maharashtra', 'Punjab', 'Karnataka', 'Tamil Nadu'].map((region, i) => {
                        const regionPrice = crop.price + (Math.random() - 0.5) * crop.price * 0.1;
                        const diff = ((regionPrice - crop.price) / crop.price * 100).toFixed(1);
                        return (
                          <div key={region} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded-xl">
                            <span className="text-sm text-gray-700 dark:text-gray-300">{region}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-gray-900 dark:text-white">
                                ₹{regionPrice.toFixed(0)}
                              </span>
                              <span className={`text-xs ${parseFloat(diff) > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                                {parseFloat(diff) > 0 ? '+' : ''}{diff}%
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
