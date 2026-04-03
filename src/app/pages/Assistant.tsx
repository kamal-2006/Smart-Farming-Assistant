import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, Volume2, MessageCircle } from 'lucide-react';

interface Message {
  id: number;
  type: 'user' | 'assistant';
  text: string;
  language?: string;
}

const responses = {
  en: {
    greeting: "Hello! I'm your farming assistant. How can I help you today?",
    weather: "Today's weather looks good for farming. Temperature is 32°C with 65% humidity. Good conditions for field work!",
    irrigation: "Based on soil moisture levels, I recommend irrigating your rice field tomorrow morning. The soil moisture is at 45%, which is below optimal.",
    disease: "I can help identify crop diseases. Please use the Scanner feature to take a photo of the affected plant.",
    prices: "Current rice prices are ₹2200 per quintal in your region, showing an upward trend of 5%. This might be a good time to sell!",
    fertilizer: "For a 5-acre rice field, I recommend 150kg of NPK fertilizer. Apply 50kg now and split the remaining into two doses.",
    pest: "There's a medium pest risk in your area. I recommend applying neem-based pesticide as a preventive measure.",
  },
  hi: {
    greeting: "नमस्ते! मैं आपका खेती सहायक हूं। मैं आज आपकी कैसे मदद कर सकता हूं?",
    weather: "आज का मौसम खेती के लिए अच्छा है। तापमान 32°C है और आर्द्रता 65% है। खेत के काम के लिए अच्छी स्थिति!",
    irrigation: "मिट्टी की नमी के स्तर के आधार पर, मैं कल सुबह आपके धान के खेत में सिंचाई करने की सलाह देता हूं।",
    disease: "मैं फसल रोगों की पहचान करने में मदद कर सकता हूं। कृपया प्रभावित पौधे की फोटो लेने के लिए स्कैनर सुविधा का उपयोग करें।",
    prices: "आपके क्षेत्र में वर्तमान चावल की कीमतें ₹2200 प्रति क्विंटल हैं, जो 5% की ऊपर की प्रवृत्ति दिखा रही हैं।",
    fertilizer: "5 एकड़ के धान के खेत के लिए, मैं 150 किलो एनपीके उर्वरक की सिफारिश करता हूं।",
    pest: "आपके क्षेत्र में मध्यम कीट जोखिम है। मैं निवारक उपाय के रूप में नीम-आधारित कीटनाशक लगाने की सलाह देता हूं।",
  },
  ta: {
    greeting: "வணக்கம்! நான் உங்கள் விவசாய உதவியாளர். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
    weather: "இன்றைய வானிலை விவசாயத்திற்கு நன்றாக உள்ளது. வெப்பநிலை 32°C மற்றும் ஈரப்பதம் 65%. வயல் வேலைகளுக்கு நல்ல நிலைமை!",
    irrigation: "மண் ஈரப்பதம் அளவின் அடிப்படையில், நாளை காலையில் உங்கள் நெல் வயலுக்கு நீர்ப்பாசனம் செய்ய பரிந்துரைக்கிறேன்.",
    disease: "பயிர் நோய்களை அடையாளம் காண நான் உதவ முடியும். பாதிக்கப்பட்ட செடியின் புகைப்படம் எடுக்க ஸ்கேனர் அம்சத்தைப் பயன்படுத்தவும்.",
    prices: "உங்கள் பகுதியில் தற்போதைய அரிசி விலைகள் குவிண்டால் ₹2200 ஆகும், இது 5% மேல்நோக்கிப் போக்கைக் காட்டுகிறது.",
    fertilizer: "5 ஏக்கர் நெல் வயலுக்கு, நான் 150 கிலோ NPK உரத்தை பரிந்துரைக்கிறேன்.",
    pest: "உங்கள் பகுதியில் நடுத்தர பூச்சி அபாயம் உள்ளது. தடுப்பு நடவடிக்கையாக வேம்பு அடிப்படையிலான பூச்சிக்கொல்லியைப் பயன்படுத்த பரிந்துரைக்கிறேன்.",
  }
};

export default function Assistant() {
  const [language, setLanguage] = useState<'en' | 'hi' | 'ta'>('en');
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, type: 'assistant', text: responses.en.greeting }
  ]);
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [transcript, setTranscript] = useState('');

  const quickQuestions = [
    { en: 'Weather forecast?', hi: 'मौसम का पूर्वानुमान?', ta: 'வானிலை முன்னறிவிப்பு?', key: 'weather' },
    { en: 'Should I irrigate?', hi: 'क्या मुझे सिंचाई करनी चाहिए?', ta: 'நான் நீர்ப்பாசனம் செய்ய வேண்டுமா?', key: 'irrigation' },
    { en: 'Crop prices?', hi: 'फसल की कीमतें?', ta: 'பயிர் விலைகள்?', key: 'prices' },
    { en: 'Pest control?', hi: 'कीट नियंत्रण?', ta: 'பூச்சி கட்டுப்பாடு?', key: 'pest' },
  ];

  const handleMicClick = () => {
    if (isListening) {
      setIsListening(false);
      // Simulate voice recognition
      const randomQuestion = quickQuestions[Math.floor(Math.random() * quickQuestions.length)];
      setTranscript(randomQuestion[language]);
      setTimeout(() => {
        handleSendMessage(randomQuestion.key as keyof typeof responses.en);
      }, 500);
    } else {
      setIsListening(true);
      setTranscript('');
    }
  };

  const handleSendMessage = (questionKey: keyof typeof responses.en) => {
    const question = quickQuestions.find(q => q.key === questionKey);
    if (!question) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now(),
      type: 'user',
      text: question[language],
      language
    };
    setMessages(prev => [...prev, userMessage]);

    // Show typing indicator
    setIsTyping(true);

    // Add assistant response after delay
    setTimeout(() => {
      const assistantMessage: Message = {
        id: Date.now() + 1,
        type: 'assistant',
        text: responses[language][questionKey],
        language
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-8 xl:px-12 py-6 lg:py-8 pb-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Voice Assistant</h1>
            <p className="text-gray-600 dark:text-gray-400">Ask me anything about farming</p>
          </div>

          {/* Language Selector */}
          <select
            value={language}
            onChange={(e) => {
              setLanguage(e.target.value as 'en' | 'hi' | 'ta');
              setMessages([{ id: Date.now(), type: 'assistant', text: responses[e.target.value as 'en' | 'hi' | 'ta'].greeting }]);
            }}
            className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm"
          >
            <option value="en">🇬🇧 English</option>
            <option value="hi">🇮🇳 हिंदी</option>
            <option value="ta">🇮🇳 தமிழ்</option>
          </select>
        </div>

        {/* Chat Messages */}
        <div className="space-y-4 mb-6">
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                {message.type === 'assistant' && (
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center">
                      <Volume2 className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Assistant</span>
                  </div>
                )}
                <div className={`rounded-3xl p-4 ${
                  message.type === 'user' 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-lg'
                }`}>
                  <p className="text-sm leading-relaxed">{message.text}</p>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              className="flex justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="bg-white dark:bg-gray-800 rounded-3xl px-6 py-4 shadow-lg">
                <div className="flex gap-2">
                  <motion.div
                    className="w-2 h-2 bg-emerald-600 rounded-full"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                  />
                  <motion.div
                    className="w-2 h-2 bg-emerald-600 rounded-full"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                  />
                  <motion.div
                    className="w-2 h-2 bg-emerald-600 rounded-full"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Quick Questions */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Quick Questions</h3>
          <div className="grid grid-cols-2 gap-3">
            {quickQuestions.map((q, index) => (
              <motion.button
                key={q.key}
                onClick={() => handleSendMessage(q.key as keyof typeof responses.en)}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-3 text-sm text-left hover:border-emerald-500 transition-colors"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileTap={{ scale: 0.98 }}
              >
                <MessageCircle className="w-4 h-4 text-emerald-600 mb-2" />
                {q[language]}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Floating Mic Button */}
      <motion.div
        className="fixed bottom-24 right-6"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <motion.button
          onClick={handleMicClick}
          className={`w-16 h-16 rounded-full shadow-2xl flex items-center justify-center ${
            isListening 
              ? 'bg-red-600' 
              : 'bg-gradient-to-br from-emerald-500 to-emerald-600'
          }`}
          whileTap={{ scale: 0.9 }}
          animate={isListening ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 1, repeat: isListening ? Infinity : 0 }}
        >
          <Mic className="w-7 h-7 text-white" />
        </motion.button>

        {/* Listening Bubble */}
        <AnimatePresence>
          {isListening && (
            <motion.div
              className="absolute bottom-20 right-0 bg-white dark:bg-gray-800 rounded-2xl px-4 py-2 shadow-xl whitespace-nowrap"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
            >
              <div className="flex items-center gap-2">
                <motion.div
                  className="w-2 h-2 bg-red-600 rounded-full"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  Listening...
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
