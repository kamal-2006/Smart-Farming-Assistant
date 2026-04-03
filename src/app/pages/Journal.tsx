import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { Plus, Camera, Mic, Calendar } from 'lucide-react';

export default function Journal() {
  const entries = useLiveQuery(async () => {
    try {
      return await db.journal.orderBy('timestamp').reverse().toArray();
    } catch {
      const allEntries = await db.journal.toArray();
      return allEntries.sort((a, b) => b.timestamp - a.timestamp);
    }
  });
  const [showNewEntry, setShowNewEntry] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSaveEntry = async () => {
    if (!title || !content) return;

    await db.journal.add({
      date: new Date().toISOString().split('T')[0],
      title,
      content,
      photos: [],
      voiceNotes: [],
      timestamp: Date.now()
    });

    setTitle('');
    setContent('');
    setShowNewEntry(false);
  };

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-8 xl:px-12 py-6 lg:py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Farm Journal</h1>
            <p className="text-gray-600 dark:text-gray-400">Track your daily farm activities</p>
          </div>

          <motion.button
            onClick={() => setShowNewEntry(!showNewEntry)}
            className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-lg"
            whileTap={{ scale: 0.9 }}
          >
            <Plus className={`w-6 h-6 transition-transform ${showNewEntry ? 'rotate-45' : ''}`} />
          </motion.button>
        </div>

        {/* New Entry Form */}
        {showNewEntry && (
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg mb-6"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
          >
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">New Entry</h3>

            <input
              type="text"
              placeholder="Entry title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />

            <textarea
              placeholder="What happened today?..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
            />

            {/* Media Buttons */}
            <div className="flex gap-2 mb-4">
              <motion.button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-600 rounded-xl text-sm font-medium"
                whileTap={{ scale: 0.95 }}
              >
                <Camera className="w-4 h-4" />
                Add Photo
              </motion.button>

              <motion.button
                onClick={() => setIsRecording(!isRecording)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${
                  isRecording
                    ? 'bg-red-100 text-red-600'
                    : 'bg-sky-100 text-sky-600'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                <Mic className="w-4 h-4" />
                {isRecording ? 'Recording...' : 'Voice Note'}
              </motion.button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
            />

            {/* Save Button */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowNewEntry(false)}
                className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white py-3 rounded-xl font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEntry}
                className="flex-1 bg-emerald-600 text-white py-3 rounded-xl font-medium"
              >
                Save Entry
              </button>
            </div>
          </motion.div>
        )}

        {/* Journal Entries */}
        <div className="space-y-4">
          {entries?.map((entry, index) => (
            <motion.div
              key={entry.id}
              className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">{entry.title}</h3>
                  <p className="text-sm text-gray-500">
                    {new Date(entry.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
              </div>

              <p className="text-gray-700 dark:text-gray-300 mb-4">{entry.content}</p>

              {/* Photos */}
              {entry.photos.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {entry.photos.map((photo, i) => (
                    <img
                      key={i}
                      src={photo}
                      alt={`Entry ${i + 1}`}
                      className="w-full aspect-square object-cover rounded-xl"
                    />
                  ))}
                </div>
              )}

              {/* Voice Notes */}
              {entry.voiceNotes.length > 0 && (
                <div className="mt-3 flex gap-2">
                  {entry.voiceNotes.map((note, i) => (
                    <button
                      key={i}
                      className="px-3 py-2 bg-sky-100 text-sky-600 rounded-xl text-sm font-medium flex items-center gap-2"
                    >
                      <Mic className="w-4 h-4" />
                      Voice Note {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {entries && entries.length === 0 && !showNewEntry && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No Entries Yet</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Start documenting your farm journey</p>
            <button
              onClick={() => setShowNewEntry(true)}
              className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-medium"
            >
              Create First Entry
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
