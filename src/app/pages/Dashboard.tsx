import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { Cloud, Droplets, Wind, Calendar, TrendingUp, AlertCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

export default function Dashboard() {
  const weather = useLiveQuery(() => db.weather.toArray());
  const alerts = useLiveQuery(async () => {
    try {
      return await db.alerts.where('read').equals(false).toArray();
    } catch {
      const allAlerts = await db.alerts.toArray();
      return allAlerts.filter((alert) => alert.read === false);
    }
  });
  const todayWeather = weather?.[0];

  const [soilMoisture, setSoilMoisture] = useState(68);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    // Simulate real-time soil moisture updates
    const interval = setInterval(() => {
      setSoilMoisture(prev => {
        const change = (Math.random() - 0.5) * 2;
        return Math.max(40, Math.min(100, prev + change));
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  const getMoistureColor = (moisture: number) => {
    if (moisture < 50) return '#EF4444';
    if (moisture < 70) return '#F59E0B';
    return '#10B981';
  };

  const getMoistureStatus = (moisture: number) => {
    if (moisture < 50) return 'Low - Irrigation Needed';
    if (moisture < 70) return 'Moderate - Monitor';
    return 'Optimal - Good Condition';
  };

  const chartData = weather?.map(w => ({
    date: new Date(w.date).toLocaleDateString('en-US', { weekday: 'short' }),
    temp: w.temperature,
    humidity: w.humidity
  })) || [];

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-8 xl:px-12 py-6 lg:py-8 space-y-6">
      {/* Pull to Refresh Area */}
      <motion.div
        className="flex justify-center"
        animate={isRefreshing ? { rotate: 360 } : {}}
        transition={{ duration: 1, repeat: isRefreshing ? Infinity : 0 }}
      >
        {isRefreshing && (
          <div className="w-6 h-6 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
        )}
      </motion.div>

      {/* Welcome Card */}
      <motion.div
        className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl p-6 text-white shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold">Good Morning! 🌅</h2>
            <p className="text-emerald-100 text-sm mt-1">Friday, April 3, 2026</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{todayWeather?.temperature.toFixed(0)}°C</div>
            <div className="text-emerald-100 text-sm">Clear Sky</div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3">
            <Droplets className="w-5 h-5 mb-1" />
            <div className="text-xs text-emerald-100">Humidity</div>
            <div className="font-bold">{todayWeather?.humidity.toFixed(0)}%</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3">
            <Wind className="w-5 h-5 mb-1" />
            <div className="text-xs text-emerald-100">Wind</div>
            <div className="font-bold">{todayWeather?.windSpeed.toFixed(0)} km/h</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3">
            <Cloud className="w-5 h-5 mb-1" />
            <div className="text-xs text-emerald-100">Rain</div>
            <div className="font-bold">{todayWeather?.rainfall.toFixed(0)}%</div>
          </div>
        </div>
      </motion.div>

      {/* Today's Suggestions */}
      {todayWeather?.suggestion && (
        <motion.div
          className="bg-sky-50 border border-sky-200 rounded-3xl p-4 flex items-start gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center flex-shrink-0">
            <AlertCircle className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-sky-900 mb-1">Today's Suggestion</h3>
            <p className="text-sky-700 text-sm">{todayWeather.suggestion}</p>
          </div>
        </motion.div>
      )}

      {/* Soil Moisture Gauge */}
      <motion.div
        className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900 dark:text-white">Soil Moisture</h3>
          <span className="text-sm text-gray-500">Live</span>
        </div>

        {/* Circular Gauge */}
        <div className="relative w-48 h-48 mx-auto">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background Circle */}
            <circle
              cx="96"
              cy="96"
              r="80"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="16"
            />
            {/* Progress Circle */}
            <motion.circle
              cx="96"
              cy="96"
              r="80"
              fill="none"
              stroke={getMoistureColor(soilMoisture)}
              strokeWidth="16"
              strokeLinecap="round"
              initial={{ strokeDasharray: '0 502' }}
              animate={{ strokeDasharray: `${(soilMoisture / 100) * 502} 502` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div 
              className="text-4xl font-bold"
              style={{ color: getMoistureColor(soilMoisture) }}
              key={soilMoisture}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
            >
              {soilMoisture.toFixed(0)}%
            </motion.div>
            <div className="text-xs text-gray-500 mt-1 text-center px-4">
              {getMoistureStatus(soilMoisture)}
            </div>
          </div>
        </div>
      </motion.div>

      {/* 7-Day Forecast */}
      <motion.div
        className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-emerald-600" />
          <h3 className="font-bold text-gray-900 dark:text-white">7-Day Forecast</h3>
        </div>

        <div className="space-y-3">
          {weather?.slice(1, 4).map((day, index) => (
            <motion.div
              key={day.id}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-2xl"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-sky-500 rounded-xl flex items-center justify-center">
                  <Cloud className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                  </div>
                  <div className="text-xs text-gray-500">{day.suggestion.slice(0, 30)}...</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-gray-900 dark:text-white">{day.temperature.toFixed(0)}°C</div>
                <div className="text-xs text-gray-500">{day.rainfall.toFixed(0)}mm</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Temperature Chart */}
        <div className="mt-6">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Temperature Trend</h4>
          <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
              <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  border: 'none', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="temp" 
                stroke="#10B981" 
                fillOpacity={1} 
                fill="url(#tempGradient)" 
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Unread Alerts */}
      {alerts && alerts.length > 0 && (
        <motion.div
          className="bg-amber-50 border border-amber-200 rounded-3xl p-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-5 h-5 text-amber-600" />
            <h3 className="font-bold text-amber-900">{alerts.length} New Alert{alerts.length > 1 ? 's' : ''}</h3>
          </div>
          <p className="text-amber-700 text-sm">You have unread alerts. Check the Alerts section for details.</p>
        </motion.div>
      )}
    </div>
  );
}
