
import React, { useState, useRef, useEffect } from 'react';
import { ESGControl } from '../types';
import { GoogleGenAI } from "@google/genai";

interface AdvisoryViewProps {
  controls: ESGControl[];
}

interface Message {
  role: 'user' | 'ai';
  text: string;
}

const AdvisoryView: React.FC<AdvisoryViewProps> = ({ controls }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: "Hello! I am your AI-powered ESG Advisor. I have mapped your current control landscape and I'm ready to help you navigate GRI and ISSB compliance. What can I clarify for you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isLoading]);

  const handleSend = async (customMsg?: string) => {
    const textToSend = customMsg || input.trim();
    if (!textToSend || isLoading) return;
    
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Context: You are a world-class Smart ESG Advisor. You have access to a list of ESG controls currently in the system: ${JSON.stringify(controls.map(c => ({theme: c.theme, status: c.status, criteria: c.criteria})))}. 
        User Query: ${textToSend}`,
        config: {
          systemInstruction: "Provide expert ESG advice. Reference specific standards (GRI, TCFD, ISSB). Be precise, data-oriented, and strategic. If a user asks about their progress, use the provided controls context. Use professional, advisory tone.",
          temperature: 0.8,
          thinkingConfig: { thinkingBudget: 4000 }
        },
      });

      setMessages(prev => [...prev, { role: 'ai', text: response.text || "I was unable to process that specific advisory request. Could you rephrase your ESG query?" }]);
    } catch (error) {
      console.error("Advisory Error:", error);
      setMessages(prev => [...prev, { role: 'ai', text: "A communication error occurred with the ESG Knowledge Base. Please ensure your query is specific to compliance frameworks." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)] flex flex-col gap-6 animate-fade-in">
      <div className="bg-slate-950 dark:bg-slate-900 rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden group border border-transparent dark:border-slate-800">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-emerald-500/20 transition-all duration-700"></div>
        <div className="flex items-center gap-5 relative z-10">
          <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center text-2xl shadow-xl shadow-emerald-500/20">
            <i className="fa-solid fa-robot"></i>
          </div>
          <div>
            <h3 className="text-xl font-black tracking-tight">ESG Advisory Core</h3>
            <p className="text-emerald-400/80 text-[10px] font-bold uppercase tracking-widest">Powered by Gemini 3 Pro & Sustainability Standards</p>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/40 overflow-hidden flex flex-col">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 custom-scrollbar">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-5 rounded-3xl ${
                m.role === 'user' 
                ? 'bg-slate-900 dark:bg-emerald-600 text-white rounded-tr-none shadow-lg' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200 dark:border-slate-700 shadow-sm'
              }`}>
                <p className="text-sm leading-relaxed font-medium whitespace-pre-wrap">{m.text}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-50 dark:bg-slate-800 p-5 rounded-3xl rounded-tl-none flex items-center gap-3 border border-slate-200 dark:border-slate-700">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-widest">Evaluating Compliance Data...</span>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 md:p-8 bg-slate-50 dark:bg-slate-950/50 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap gap-2 mb-4">
            {['Explain GRI 201-1', 'Climate Risk Assessment', 'Social Strategy Help'].map(suggestion => (
              <button
                key={suggestion}
                onClick={() => handleSend(suggestion)}
                className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-200 dark:hover:border-emerald-800 transition-all shadow-sm"
              >
                {suggestion}
              </button>
            ))}
          </div>
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Query the ESG framework repository..."
              className="w-full pl-6 pr-24 py-5 rounded-2xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 bg-white dark:bg-slate-800 dark:text-slate-100 shadow-inner font-bold text-sm"
            />
            <button
              onClick={() => handleSend()}
              disabled={isLoading}
              className="absolute right-3 p-3 bg-slate-900 dark:bg-emerald-600 text-white rounded-xl font-black shadow-lg shadow-slate-900/30 dark:shadow-emerald-500/20 hover:bg-slate-800 dark:hover:bg-emerald-700 transition-all disabled:opacity-50"
            >
              <i className="fa-solid fa-paper-plane px-2"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvisoryView;
