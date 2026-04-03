import { motion } from 'motion/react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { AlertTriangle, Bell, CheckCircle, MapPin } from 'lucide-react';

export default function Alerts() {
  const alerts = useLiveQuery(async () => {
    try {
      return await db.alerts.orderBy('timestamp').reverse().toArray();
    } catch {
      const allAlerts = await db.alerts.toArray();
      return allAlerts.sort((a, b) => b.timestamp - a.timestamp);
    }
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-50 border-red-200 text-red-700';
      case 'medium': return 'bg-amber-50 border-amber-200 text-amber-700';
      case 'low': return 'bg-blue-50 border-blue-200 text-blue-700';
      default: return 'bg-gray-50 border-gray-200 text-gray-700';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return <AlertTriangle className="w-5 h-5 text-red-600" />;
      case 'medium': return <Bell className="w-5 h-5 text-amber-600" />;
      case 'low': return <CheckCircle className="w-5 h-5 text-blue-600" />;
      default: return <Bell className="w-5 h-5" />;
    }
  };

  const markAsRead = async (id: number) => {
    await db.alerts.update(id, { read: true });
  };

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-8 xl:px-12 py-6 lg:py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">Alerts & Warnings</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Stay informed about pest threats and weather warnings
        </p>

        <div className="grid gap-6 md:grid-cols-12 md:items-start">
          <div className="md:col-span-8 xl:col-span-9">
            {/* Alert Cards */}
            <div className="space-y-3 md:space-y-4">
              {alerts?.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  className={`border rounded-2xl p-4 md:p-5 ${getSeverityColor(alert.severity)} ${alert.read ? 'opacity-60' : ''}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: alert.read ? 0.6 : 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => !alert.read && alert.id && markAsRead(alert.id)}
                >
                  <div className="flex gap-3 md:gap-4">
                    <div className="flex-shrink-0">
                      {getSeverityIcon(alert.severity)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1 gap-3">
                        <h3 className="font-bold text-base md:text-lg">{alert.title}</h3>
                        {!alert.read && (
                          <span className="w-2 h-2 bg-red-600 rounded-full flex-shrink-0 mt-2" />
                        )}
                      </div>
                      <p className="text-sm md:text-base mb-2">{alert.description}</p>
                      <div className="flex items-center justify-between text-xs md:text-sm">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {alert.location}
                        </span>
                        <span>
                          {new Date(alert.timestamp).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 xl:col-span-3 space-y-6 md:sticky md:top-24">
            {/* Pest Heatmap */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-600" />
                Pest Risk Heatmap
              </h3>

              {/* Simple Grid Heatmap */}
              <div className="grid grid-cols-5 gap-2 mb-4">
                {Array.from({ length: 25 }).map((_, i) => {
                  const risk = Math.random();
                  const color = risk > 0.7 ? 'bg-red-500' : risk > 0.4 ? 'bg-amber-500' : 'bg-emerald-500';
                  return (
                    <motion.div
                      key={i}
                      className={`aspect-square rounded-lg ${color} cursor-pointer`}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 0.3 + risk * 0.7, scale: 1 }}
                      transition={{ delay: i * 0.02 }}
                      whileHover={{ scale: 1.1, opacity: 1 }}
                    />
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-emerald-500 rounded" />
                  <span className="text-gray-600 dark:text-gray-400">Low Risk</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-amber-500 rounded" />
                  <span className="text-gray-600 dark:text-gray-400">Medium</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-red-500 rounded" />
                  <span className="text-gray-600 dark:text-gray-400">High Risk</span>
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 text-center">
                Current region: <span className="font-medium text-amber-600">Medium Risk</span>
              </p>
            </motion.div>

            {/* Push Notification Preview */}
            <motion.div
              className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl p-6 text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold">Push Notifications</h3>
                  <p className="text-sm text-purple-100">Stay updated on the go</p>
                </div>
              </div>
              <motion.button
                className="w-full bg-white text-purple-600 py-3 rounded-xl font-medium"
                whileTap={{ scale: 0.98 }}
              >
                Enable Notifications
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
