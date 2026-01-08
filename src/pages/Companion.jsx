import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Send,
    Mic,
    MicOff,
    Bot,
    User,
    Sparkles,
    Terminal,
    Code2,
    Plus,
    Volume2,
    VolumeX,
    Shield
} from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { aiService } from '../services/aiService';
import { useAuth } from '../context/AuthContext';
import { useBrain } from '../context/BrainContext';

export default function Companion() {
    const { activeBrain } = useBrain();
    const { user } = useAuth();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const scrollRef = useRef(null);
    const recognitionRef = useRef(null);

    useEffect(() => {
        if (messages.length === 0) {
            setMessages([{
                id: 1,
                role: 'assistant',
                content: `Greetings ${user?.name || ''}. I'm NOVA. How can I assist you today?`
            }]);
        }
    }, [user?.name]);

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.onresult = (e) => setInput(prev => prev + ' ' + e.results[0][0].transcript);
            recognitionRef.current.onend = () => setIsListening(false);
        }
    }, []);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || isProcessing) return;

        const userMessage = { id: Date.now(), role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsProcessing(true);

        try {
            const response = await aiService.chat(input, activeBrain.id, {
                name: user?.name,
                profession: user?.profession
            });

            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                role: 'assistant',
                content: response.data,
                model: response.model
            }]);
        } catch (error) {
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                role: 'assistant',
                content: "I've encountered a logic synchronization issue. I'll attempt a local resolution. Please try again in a moment.",
                isError: true
            }]);
        } finally {
            setIsProcessing(false);
        }
    };

    const toggleListening = () => {
        if (isListening) {
            recognitionRef.current?.stop();
        } else {
            recognitionRef.current?.start();
            setIsListening(true);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-120px)] max-w-4xl mx-auto p-4 md:p-6">
            <GlassCard className="flex-1 flex flex-col overflow-hidden border-primary-500/10 backdrop-blur-2xl">
                {/* Chat Header */}
                <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/5">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary-600/20 text-primary-400">
                            <Bot className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-sm font-bold text-white uppercase tracking-widest">Neural Companion</h2>
                            <p className="text-[10px] text-slate-500 flex items-center gap-1.5 uppercase font-bold tracking-tight">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                Core Active
                            </p>
                        </div>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-primary-600 text-white' : 'bg-slate-800 text-primary-400 border border-primary-500/20 shadow-lg shadow-primary-900/20'
                                    }`}>
                                    {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                                </div>
                                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
                                        ? 'bg-primary-600 text-white rounded-tr-none'
                                        : 'bg-slate-900/80 text-slate-200 border border-white/5 backdrop-blur-md rounded-tl-none'
                                    } shadow-xl`}>
                                    {msg.content}
                                    {msg.model && (
                                        <div className="mt-2 text-[10px] opacity-40 uppercase font-bold tracking-tighter">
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
                                <div className="w-8 h-8 rounded-lg bg-slate-800 text-primary-400 flex items-center justify-center animate-pulse">
                                    <Sparkles className="w-4 h-4" />
                                </div>
                                <div className="flex gap-1.5 items-center p-4 bg-slate-900/50 rounded-2xl rounded-tl-none">
                                    <div className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce" />
                                    <div className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                                    <div className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={scrollRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={handleSend} className="p-4 bg-white/5 border-t border-white/5">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-primary-600/10 blur-xl group-focus-within:bg-primary-600/20 transition-all rounded-2xl" />
                        <div className="relative flex items-center gap-3 bg-slate-950/80 border border-white/10 p-2 pl-4 rounded-2xl focus-within:border-primary-500/50 transition-all backdrop-blur-xl">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Command NOVA..."
                                className="flex-1 bg-transparent border-none outline-none text-white text-sm placeholder:text-slate-600"
                            />
                            <div className="flex items-center gap-1">
                                <button
                                    type="button"
                                    onClick={toggleListening}
                                    className={`p-2 rounded-xl transition-all ${isListening ? 'bg-red-500/20 text-red-500 animate-pulse' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                                >
                                    {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                                </button>
                                <button
                                    type="submit"
                                    disabled={!input.trim() || isProcessing}
                                    className="p-3 bg-primary-600 hover:bg-primary-500 text-white rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary-900/40"
                                >
                                    <Send className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </GlassCard>
        </div>
    );
}
