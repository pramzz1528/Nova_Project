import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Send, Mic, MicOff, Bot, User, Sparkles, Loader2 } from "lucide-react";

import { GlassCard } from "../components/ui/GlassCard";
import { chatAI } from "../services/aiService";
import { useAuth } from "../context/AuthContext";
import { useBrain } from "../context/BrainContext";
import { useTheme } from "../context/ThemeContext";

export default function Companion() {
  const { user } = useAuth();
  const { activeBrain } = useBrain();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const scrollRef = useRef(null);
  const recognitionRef = useRef(null);

  // Initial greeting
  useEffect(() => {
    setMessages([
      {
        id: Date.now(),
        role: "assistant",
        content: `Greetings ${user?.name || "Commander"}. I'm NOVA. How can I assist you today?`,
        model: activeBrain?.name || "NOVA Brain",
      },
    ]);
  }, [user?.name, activeBrain?.name]);

  // Speech recognition
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recog = new SpeechRecognition();
    recog.onresult = (e) =>
      setInput((prev) => prev + " " + e.results[0][0].transcript);
    recog.onend = () => setIsListening(false);

    recognitionRef.current = recog;
  }, []);

  // Auto scroll
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const userMsg = {
      id: Date.now(),
      role: "user",
      content: input,
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setIsProcessing(true);

    try {
      const response = await chatAI(
        input,
        updatedMessages.slice(-6)
      );

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: response.data,
          model: response.model,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: "⚠️ Neural synchronization failed.",
        },
      ]);
    } finally {
      setIsProcessing(false);
    }
  };

  const toggleListening = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] max-w-4xl mx-auto p-4 space-y-4">
      <GlassCard className="flex-1 flex flex-col overflow-hidden p-0 shadow-sm">
        {/* Header */}
        <div className={`p-4 border-b flex items-center gap-3 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
            <Bot size={20} />
          </div>
          <div>
            <h2 className={`text-sm font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Neural Companion
            </h2>
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tight flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Core Active
            </p>
          </div>
        </div>

        {/* Messages */}
        <div className={`flex-1 overflow-y-auto p-4 space-y-6 ${isDark ? 'bg-slate-950/50' : 'bg-white'}`}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${msg.role === "user"
                      ? "bg-emerald-600 text-white"
                      : isDark ? "bg-slate-800 text-emerald-400" : "bg-slate-100 text-slate-600"
                    }`}
                >
                  {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
                </div>

                <div
                  className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === "user"
                      ? "bg-emerald-600 text-white rounded-tr-none"
                      : isDark
                        ? "bg-slate-900 text-slate-200 border border-slate-800 rounded-tl-none"
                        : "bg-white text-slate-700 border border-slate-200 rounded-tl-none"
                    }`}
                >
                  {msg.content}
                  {msg.model && (
                    <div className="mt-2 text-[10px] opacity-40 uppercase font-bold tracking-wider">
                      {msg.model}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {isProcessing && (
            <div className="flex justify-start">
              <div className="flex gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center animate-pulse ${isDark ? 'bg-slate-800 text-emerald-400' : 'bg-slate-100 text-slate-500'}`}>
                  <Sparkles size={16} />
                </div>
                <div className={`p-4 rounded-2xl text-sm rounded-tl-none flex items-center gap-2 ${isDark ? 'bg-slate-900 text-slate-400' : 'bg-white text-slate-500 border border-slate-200'}`}>
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Thinking...
                </div>
              </div>
            </div>
          )}

          <div ref={scrollRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className={`p-4 border-t ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <div className={`flex items-center gap-2 p-2 rounded-xl border transition-all ${isDark
              ? 'bg-slate-950 border-slate-800 focus-within:border-emerald-500/50'
              : 'bg-white border-slate-200 focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500'
            }`}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Command NOVA..."
              className={`flex-1 bg-transparent outline-none px-2 text-sm ${isDark ? 'text-white placeholder:text-slate-600' : 'text-slate-900 placeholder:text-slate-400'}`}
            />

            <button
              type="button"
              onClick={toggleListening}
              className={`p-2 rounded-lg transition-colors ${isListening
                  ? 'bg-red-500/10 text-red-500 animate-pulse'
                  : isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                }`}
            >
              {isListening ? <MicOff size={18} /> : <Mic size={18} />}
            </button>

            <button
              type="submit"
              disabled={!input.trim() || isProcessing}
              className={`p-2 rounded-lg transition-all ${!input.trim() || isProcessing
                  ? 'opacity-50 cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-800'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-500/20'
                }`}
            >
              <Send size={18} />
            </button>
          </div>
        </form>

      </GlassCard>
    </div>
  );
}

