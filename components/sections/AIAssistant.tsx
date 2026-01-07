
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { getGeminiResponse } from '../../services/geminiService';
import { ChatMessage, Language } from '../../types';

const AIAssistant: React.FC<{ lang: Language }> = ({ lang }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      role: 'model', 
      text: lang === 'ar' 
        ? 'مرحباً بك! أنا معلمك الجيولوجي الافتراضي. يمكنك سؤالي عن الزلازل، أسبابها، أو أي شيء يتعلق بدرسنا اليوم.' 
        : 'Welcome! I am your virtual Geology teacher. You can ask me about earthquakes, their causes, or anything related to our lesson today.' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const response = await getGeminiResponse(userText, history, lang);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg border border-slate-100 h-[600px] flex flex-col overflow-hidden">
      <div className="p-4 bg-amber-600 text-white flex items-center gap-3">
        <div className="bg-white/20 p-2 rounded-full"><Bot size={24} /></div>
        <div>
          <h4 className="font-bold">{lang === 'ar' ? 'المعلم الجيولوجي الذكي' : 'AI Geology Teacher'}</h4>
          <p className="text-xs text-amber-100">{lang === 'ar' ? 'مدعوم بتقنية Gemini 3 Flash' : 'Powered by Gemini 3 Flash'}</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-start flex-row-reverse' : 'justify-start'} gap-3`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-amber-100 text-amber-600' : 'bg-white border border-slate-200 text-slate-400'}`}>
              {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
            </div>
            <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${msg.role === 'user' ? 'bg-amber-600 text-white' : 'bg-white text-slate-700'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start gap-3">
            <div className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-400 flex items-center justify-center"><Bot size={20} /></div>
            <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-2">
              <Loader2 className="animate-spin text-amber-600" size={18} />
              <span className="text-slate-400 text-xs font-medium">{lang === 'ar' ? 'جاري التفكير...' : 'Thinking...'}</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-100">
        <div className="flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={lang === 'ar' ? "اسألني عن زلزال عام 1927 أو حلقة النار..." : "Ask me about the 1927 earthquake or the Ring of Fire..."}
            className="flex-1 bg-slate-100 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-amber-500 outline-none transition-all"
          />
          <button onClick={handleSend} disabled={isLoading || !input.trim()} className="p-3 bg-amber-600 text-white rounded-2xl hover:bg-amber-700 transition-colors disabled:opacity-50">
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
