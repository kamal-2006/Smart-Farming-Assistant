import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Upload, X, CheckCircle, AlertTriangle, Zap } from 'lucide-react';
import { db } from '../db';
import { diseaseDatabase } from '../mockData';

export default function Scanner() {
  const [scanning, setScanning] = useState(false);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [showResult, setShowResult] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraActive, setCameraActive] = useState(false);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err) {
      console.error('Camera error:', err);
      alert('Unable to access camera. Please upload an image instead.');
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setCameraActive(false);
    }
  };

  const captureImage = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const image = canvas.toDataURL('image/jpeg');
        setImageSrc(image);
        stopCamera();
        analyzePlant(image);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const image = reader.result as string;
        setImageSrc(image);
        analyzePlant(image);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzePlant = async (image: string) => {
    setScanning(true);
    setShowResult(false);

    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2500));

    // Random disease from database
    const disease = diseaseDatabase[Math.floor(Math.random() * diseaseDatabase.length)];

    const analysisResult = {
      imageSrc: image,
      diseaseName: disease.name,
      confidence: disease.confidence,
      treatment: disease.treatment,
      preventiveMeasures: disease.preventiveMeasures,
      timestamp: Date.now()
    };

    // Save to database
    await db.diseases.add(analysisResult);

    setResult(analysisResult);
    setScanning(false);
    setShowResult(true);
  };

  const reset = () => {
    setImageSrc(null);
    setResult(null);
    setShowResult(false);
    setScanning(false);
    stopCamera();
  };

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-8 xl:px-12 py-6 lg:py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Disease Scanner</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Take or upload a photo of your crop to detect diseases
        </p>

        {/* Camera/Upload Area */}
        {!imageSrc && !cameraActive && (
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg text-center"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
          >
            <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full flex items-center justify-center">
              <Camera className="w-16 h-16 text-emerald-600" />
            </div>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Scan Your Crop
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              AI-powered disease detection with 90%+ accuracy
            </p>

            <div className="space-y-3">
              <motion.button
                onClick={startCamera}
                className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-medium flex items-center justify-center gap-2 shadow-lg"
                whileTap={{ scale: 0.98 }}
              >
                <Camera className="w-5 h-5" />
                Open Camera
              </motion.button>

              <motion.button
                onClick={() => fileInputRef.current?.click()}
                className="w-full bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white py-4 rounded-2xl font-medium flex items-center justify-center gap-2"
                whileTap={{ scale: 0.98 }}
              >
                <Upload className="w-5 h-5" />
                Upload Photo
              </motion.button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </motion.div>
        )}

        {/* Camera View */}
        {cameraActive && (
          <motion.div
            className="relative bg-black rounded-3xl overflow-hidden shadow-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-96 object-cover"
            />

            {/* Camera Overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-8 border-2 border-white/50 rounded-3xl" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-emerald-500 rounded-3xl">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-emerald-500 rounded-tl-2xl" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-emerald-500 rounded-tr-2xl" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-emerald-500 rounded-bl-2xl" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-emerald-500 rounded-br-2xl" />
              </div>
            </div>

            {/* Controls */}
            <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-4 pointer-events-auto">
              <motion.button
                onClick={stopCamera}
                className="w-14 h-14 bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center"
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-6 h-6" />
              </motion.button>

              <motion.button
                onClick={captureImage}
                className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl"
                whileTap={{ scale: 0.9 }}
              >
                <div className="w-16 h-16 bg-emerald-600 rounded-full" />
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Scanning Animation */}
        {imageSrc && scanning && (
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="relative">
              <img
                src={imageSrc}
                alt="Captured plant"
                className="w-full h-64 object-cover rounded-2xl"
              />
              
              {/* Scanning Overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-b from-emerald-500/0 via-emerald-500/30 to-emerald-500/0 rounded-2xl"
                animate={{ y: [0, 256, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />
            </div>

            <div className="mt-6 text-center">
              <motion.div
                className="inline-flex items-center gap-2 text-emerald-600 font-medium"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Zap className="w-5 h-5" />
                Analyzing with AI...
              </motion.div>
              <p className="text-sm text-gray-500 mt-2">This may take a few seconds</p>
            </div>
          </motion.div>
        )}

        {/* Results Modal */}
        <AnimatePresence>
          {showResult && result && (
            <motion.div
              className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={reset}
            >
              <motion.div
                className="bg-white dark:bg-gray-800 rounded-t-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25 }}
                onClick={e => e.stopPropagation()}
              >
                <div className="p-6">
                  {/* Close Button */}
                  <button
                    onClick={reset}
                    className="absolute top-4 right-4 w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Image */}
                  <img
                    src={result.imageSrc}
                    alt="Analyzed plant"
                    className="w-full h-48 object-cover rounded-2xl mb-6"
                  />

                  {/* Disease Name */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                      <AlertTriangle className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {result.diseaseName}
                      </h3>
                      <p className="text-sm text-gray-500">Disease Detected</p>
                    </div>
                  </div>

                  {/* Confidence Bar */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        AI Confidence
                      </span>
                      <span className="text-sm font-bold text-emerald-600">
                        {result.confidence.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600"
                        initial={{ width: 0 }}
                        animate={{ width: `${result.confidence}%` }}
                        transition={{ duration: 1, delay: 0.3 }}
                      />
                    </div>
                  </div>

                  {/* Treatment Steps */}
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                      Treatment Steps
                    </h4>
                    <div className="space-y-2">
                      {result.treatment.map((step: string, index: number) => (
                        <motion.div
                          key={index}
                          className="flex gap-3 p-3 bg-emerald-50 dark:bg-gray-700 rounded-xl"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + index * 0.1 }}
                        >
                          <div className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                            {index + 1}
                          </div>
                          <p className="text-sm text-gray-700 dark:text-gray-300">{step}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Preventive Measures */}
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-3">
                      Preventive Measures
                    </h4>
                    <div className="space-y-2">
                      {result.preventiveMeasures.map((measure: string, index: number) => (
                        <motion.label
                          key={index}
                          className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl cursor-pointer"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.8 + index * 0.1 }}
                        >
                          <input
                            type="checkbox"
                            className="mt-0.5 w-5 h-5 text-emerald-600 rounded border-gray-300"
                          />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{measure}</span>
                        </motion.label>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex gap-3">
                    <motion.button
                      onClick={reset}
                      className="flex-1 bg-emerald-600 text-white py-4 rounded-2xl font-medium"
                      whileTap={{ scale: 0.98 }}
                    >
                      Scan Another
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
