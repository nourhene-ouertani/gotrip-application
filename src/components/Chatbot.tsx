import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Sparkles, Loader2, MessageCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { ChatDB } from '../services/db';

interface Message {
  id: string;
  role: 'user' | 'bot';
  text: string;
  timestamp: number;
  type?: 'text' | 'options' | 'loading';
  options?: string[];
}

const TypingText = ({ text, speed = 25 }: { text: string; speed?: number }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let index = 0;
    setDisplayedText('');
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText((prev) => prev + text.charAt(index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return <span>{displayedText}</span>;
};

export default function Chatbot() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      role: 'bot', 
      text: '✈️ Bonjour ! Je suis TripBot. Dites-moi votre rêve de voyage et je m\'occupe du reste.', 
      timestamp: Date.now(),
      type: 'options',
      options: ['🏖 Relax', '🎉 Fun', '❤️ Romantique', '🧗 Adventure', '👨‍👩‍👧 Family']
    },
  ]);
  const [typing, setTyping] = useState(false);
  const [botEmoji, setBotEmoji] = useState('🤖');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const addBotMessage = async (text: string, options?: string[], delay = 1200) => {
    setTyping(true);
    setBotEmoji('🤔');
    
    await new Promise(resolve => setTimeout(resolve, delay));
    
    setTyping(false);
    setBotEmoji('✨');
    const botMsg: Message = { 
      id: Date.now().toString(), 
      role: 'bot', 
      text, 
      timestamp: Date.now(),
      type: options ? 'options' : 'text',
      options
    };
    setMessages(prev => [...prev, botMsg]);
    if (user) await ChatDB.push(user.id, 'assistant', text);
  };

  const handleSend = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', text, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    if (user) await ChatDB.push(user.id, 'user', text);

    const lowerText = text.toLowerCase();

    if (lowerText.includes('propose') || lowerText.includes('suggère') || lowerText.includes('ville') || lowerText.includes('destination') || lowerText.includes('où aller')) {
      await addBotMessage('🌍 Voici quelques destinations magnifiques pour vous :\n\n1. Paris 🇫🇷 (Romance & Culture)\n2. Tokyo 🇯🇵 (Tech & Food)\n3. Bali 🇮🇩 (Beach & Wellness)\n\nLaquelle vous tente ?', ['Paris', 'Tokyo', 'Bali']);
    } else if (lowerText.includes('relax') || lowerText.includes('détente')) {
      await addBotMessage('🌴 Parfait ! Préférez-vous :\n• Plage 🏖️\n• Montagne 🏔️\n• City break 🏙️ ?', ['Plage', 'Montagne', 'City break']);
    } else if (lowerText.includes('plage') || lowerText.includes('beach')) {
      await addBotMessage('☀️ J\'ai trouvé 3 destinations idéales :\n• Bali 🇮🇩\n• Maldives 🇲🇻\n• Djerba 🇹🇳', ['Bali', 'Maldives', 'Djerba']);
    } else if (lowerText.includes('bali')) {
      await addBotMessage('🌴 Bali semble parfait !\n🎯 Compatibilité : 94%\nClimat idéal, plages magnifiques.');
    } else if (lowerText.includes('paris')) {
      await addBotMessage('🗼 Paris correspond à votre style romantique à 92%.\n🔥 Destination tendance !');
    } else if (lowerText.includes('tokyo')) {
      await addBotMessage('🗼 Tokyo est incroyable !\n🎯 Compatibilité : 96%\nTech, food et culture unique.');
    } else if (lowerText.includes('budget') || lowerText.includes('700') || lowerText.includes('prix')) {
      await addBotMessage('💸 Excellent budget !\n✅ 5 jours à Djerba avec hôtel inclus ✨');
    } else if (lowerText.includes('romantique') || lowerText.includes('couple')) {
      await addBotMessage('❤️ Santorini serait parfait pour vous.\n💡 Match basé sur vos préférences.');
    } else {
      await addBotMessage('🧠 TripGo AI réfléchit...\n\n✨ Analyse des destinations...\n🌍 Recherche vols et hôtels...');
    }
  };

  const quickSuggestions = [
    { label: '✈️ Pas cher', value: 'Je veux un voyage pas cher' },
    { label: '🌴 Été', value: 'Destinations pour l été' },
    { label: '❤️ Couple', value: 'Voyage romantique' },
    { label: '🧗 Aventure', value: 'Je veux de l aventure' },
  ];

  return (
    <>
      {/* Toggle Button - Compact */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-5 right-5 z-50 w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 shadow-lg flex items-center justify-center text-white"
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
      </motion.button>

      {/* Chat Window - Smaller & Compact */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-20 right-5 z-50 w-[320px] h-[480px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
          >
            {/* Header - Compact */}
            <div className="bg-gradient-to-r from-cyan-500 to-purple-600 p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm">
                    {botEmoji}
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm flex items-center gap-1">
                    TripBot <Sparkles className="w-3 h-3" />
                  </h3>
                  <span className="text-white/80 text-[10px]">En ligne</span>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-gray-50">
              {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-2.5 rounded-xl text-xs leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-br-md'
                      : 'bg-white text-gray-800 border border-gray-100 rounded-bl-md shadow-sm'
                  }`}>
                    {msg.role === 'bot' && !typing ? (
                      <TypingText text={msg.text} speed={20} />
                    ) : (
                      msg.text
                    )}
                    
                    {msg.type === 'options' && msg.options && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {msg.options.map((opt, i) => (
                          <button
                            key={i}
                            onClick={() => handleSend(opt)}
                            className="px-2.5 py-1 rounded-full bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 text-[10px] text-cyan-700 transition-all whitespace-nowrap"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-100 p-2.5 rounded-xl rounded-bl-md shadow-sm flex gap-1">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions - Compact */}
            <div className="px-3 py-2 bg-white border-t border-gray-100 flex gap-1.5 overflow-x-auto no-scrollbar">
              {quickSuggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(s.value)}
                  className="whitespace-nowrap px-2.5 py-1 rounded-full bg-gray-100 hover:bg-cyan-50 border border-gray-200 hover:border-cyan-300 text-[10px] text-gray-600 hover:text-cyan-700 transition-all"
                >
                  {s.label}
                </button>
              ))}
            </div>

            {/* Input - Compact */}
            <div className="p-2.5 bg-white border-t border-gray-100 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend(input)}
                placeholder="Décrivez votre voyage..."
                className="flex-1 px-3 py-2 rounded-lg bg-gray-100 border border-gray-200 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-gray-800 placeholder-gray-400 text-xs outline-none transition-all"
              />
              <button
                onClick={() => handleSend(input)}
                disabled={!input.trim() || typing}
                className="w-9 h-9 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white flex items-center justify-center hover:shadow-md transition-all disabled:opacity-50"
              >
                {typing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
