"use client";
import { useState, useRef, useEffect } from "react";
import { Bot, Send, User, Loader2, Sparkles, BookOpen, ShieldCheck } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

const translations = {
  uz: {
    title: "Qur'an AI Yordamchi",
    desc: "Qur'oni Karim, Tafsir, Hadis va Islomiy ibodatlar bo'yicha ishonchli manbalarga asoslangan aqlli assistent.",
    placeholder: "Savolingizni shu yerga yozing (masalan: Tahorat farzlari nima?)...",
    welcome: "Assalomu alaykum! Men \"Qur'an Nuri\" sun'iy intellekt yordamchisiman. Qur'on tafsiri, hadislar, namoz yoki boshqa islomiy savollaringiz bo'lsa marhamat.",
    errorNetwork: "Aloqa uzildi: ",
    errorFallback: "Uzur, xatolik yuz berdi. Iltimos qayta urinib ko'ring.",
    thinking: "Ishonchli manbalardan qidirilmoqda..."
  },
  qq: {
    title: "Qur'an AI Járdemshi",
    desc: "Qur'an, Tapsir, Hadis hám Islamiy ibadatlar boyınsha isenimli dereklerge tiykarlanǵan aqıllı assistent.",
    placeholder: "Sorawıńızdı usı jerge jazıń...",
    welcome: "Assalamu aleykum! Men \"Qur'an Nuri\" jasalma intellekt járdemshisimen. Qur'an tapsiri, hádister yamasa Islamiy sorawlarıńız bolsa beriń.",
    errorNetwork: "Baylanıs úzildi: ",
    errorFallback: "Keshiriń, qátelik júz berdi. Iltimas qaytadan kóriń.",
    thinking: "Isenimli dereklerden izlenbekte..."
  },
  ru: {
    title: "Коран ИИ Помощник",
    desc: "Интеллектуальный помощник по Корану, Тафсиру, Хадисам и исламским вопросам на основе достоверных источников.",
    placeholder: "Напишите ваш вопрос здесь...",
    welcome: "Ассаляму алейкум! Я исламский помощник \"Qur'an Nuri\". Задавайте вопросы по тафсиру, хадисам, намазу и исламу.",
    errorNetwork: "Ошибка связи: ",
    errorFallback: "Извините, произошла ошибка. Пожалуйста, попробуйте еще раз.",
    thinking: "Поиск по достоверным источникам..."
  }
};

export default function AiPage() {
  const { lang } = useLang();
  const t = translations[lang] || translations.uz;

  const [messages, setMessages] = useState([
    { role: "bot", text: t.welcome }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length === 1) {
      setMessages([{ role: "bot", text: t.welcome }]);
    }
  }, [lang]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg })
      });
      
      const data = await res.json();
      
      if (res.ok && data.text) {
        setMessages(prev => [...prev, { role: "bot", text: data.text }]);
      } else {
        setMessages(prev => [...prev, { role: "bot", text: data.error || t.errorFallback }]);
      }
    } catch (err: any) {
      setMessages(prev => [...prev, { role: "bot", text: t.errorNetwork + err.message }]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickQuestions = [
    "Namoz vaqtlari va rakatlari qanday?",
    "Tahoratning farzlari nechta?",
    "Niyat haqidagi mashhur hadis qaysi?",
    "Qur'ondagi ilmiy mo'jizalar haqida aytib bering"
  ];

  return (
    <main className="flex flex-col items-center p-4 md:p-8 bg-zinc-50 dark:bg-zinc-950 min-h-[calc(100vh-4rem)] transition-colors">
      <div className="w-16 h-16 bg-blue-50 dark:bg-blue-950/40 rounded-3xl flex items-center justify-center mb-4 border border-blue-200 dark:border-blue-800">
        <Bot className="w-8 h-8 text-blue-600 dark:text-blue-400" />
      </div>
      <h1 className="text-3xl md:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-2 flex items-center gap-2 tracking-tight">
        {t.title} <Sparkles className="w-5 h-5 text-blue-500" />
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6 font-medium text-center max-w-xl text-sm sm:text-base">
        {t.desc}
      </p>

      {/* Savol kartochkalari (Quick Prompts) */}
      <div className="flex flex-wrap justify-center gap-2 max-w-3xl mb-6">
        {quickQuestions.map((q, qIdx) => (
          <button
            key={qIdx}
            onClick={() => { setInput(q); }}
            className="text-xs font-semibold bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-blue-300 dark:hover:border-blue-700 text-zinc-700 dark:text-zinc-300 px-3.5 py-1.5 rounded-full transition-colors shadow-sm"
          >
            💬 {q}
          </button>
        ))}
      </div>

      <div className="w-full max-w-3xl bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-md overflow-hidden flex flex-col h-[65vh]">
        
        {/* Xabarlar oynasi */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className="flex gap-3 max-w-[85%]">
                {msg.role === "bot" && (
                  <div className="w-8 h-8 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex flex-shrink-0 items-center justify-center mt-1">
                    <Bot className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                )}
                
                <div className={`p-4 rounded-3xl text-sm sm:text-base leading-relaxed whitespace-pre-line shadow-sm ${
                  msg.role === "user" 
                    ? "bg-emerald-600 text-white rounded-tr-sm" 
                    : "bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-tl-sm"
                }`}>
                  {msg.text}
                </div>

                {msg.role === "user" && (
                  <div className="w-8 h-8 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 flex flex-shrink-0 items-center justify-center mt-1">
                    <User className="w-4 h-4 text-emerald-700 dark:text-emerald-300" />
                  </div>
                )}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex gap-3 max-w-[85%]">
                <div className="w-8 h-8 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center mt-1">
                  <Bot className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="p-4 rounded-3xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 rounded-tl-sm flex items-center gap-2 shadow-sm">
                  <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 font-bold">{t.thinking}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input qatori */}
        <div className="p-3 sm:p-4 border-t border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900">
          <div className="flex items-center gap-2">
            <input 
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
              placeholder={t.placeholder}
              className="flex-1 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm sm:text-base rounded-full px-5 py-3 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 transition-all"
            />
            <button 
              onClick={handleSend}
              disabled={isTyping || !input.trim()}
              className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md shrink-0"
            >
              <Send className="w-5 h-5 -ml-0.5" />
            </button>
          </div>
        </div>
        
      </div>
    </main>
  );
}
