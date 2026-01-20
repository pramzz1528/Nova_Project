import { useState } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import { FolderKanban, Send, Loader2, Sparkles, Layers, ArrowRight, Zap, Target, IndianRupee, Calendar } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function AiProjectPlanner() {
    const { theme } = useTheme();
    const [idea, setIdea] = useState('');
    const [plan, setPlan] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handlePlan = async () => {
        if (!idea.trim()) return;
        setLoading(true);
        setError('');
        setPlan('');
        try {
            const res = await axios.post('/api/project-planner', { idea });
            setPlan(res.data.plan);
        } catch (err) {
            setError('Failed to generate plan. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-12 pb-10">
            {/* Header Section */}
            <div className="text-center space-y-4 pt-4">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium border ${theme === 'dark' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}`}
                >
                    <Sparkles className="w-4 h-4" />
                    <span>AI-Powered Architect</span>
                </motion.div>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className={`text-4xl md:text-5xl font-black tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}
                >
                    Project Planner
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className={`text-lg max-w-2xl mx-auto ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}
                >
                    Transform your abstract ideas into actionable technical roadmaps. Get tech stacks, timelines, and cost estimates instantly.
                </motion.p>
            </div>

            {/* Main Interactive Area */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Left Column: Input */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="lg:col-span-5 space-y-6"
                >
                    <div className={`p-1 rounded-3xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 ${theme === 'dark' ? 'border-white/5' : 'border-slate-200'}`}>
                        <div className={`h-full p-6 rounded-[22px] ${theme === 'dark' ? 'bg-slate-900' : 'bg-white'} backdrop-blur-xl border ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'} shadow-xl`}>
                            <h2 className={`text-xl font-bold mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                                <Target className={`w-5 h-5 ${theme === 'dark' ? 'text-emerald-500' : 'text-emerald-600'}`} />
                                Describe Your Vision
                            </h2>
                            <textarea
                                value={idea}
                                onChange={(e) => setIdea(e.target.value)}
                                placeholder="E.g., 'A fitness tracking app with social features and AI coaching'..."
                                className={`w-full h-64 p-4 rounded-xl resize-none outline-none transition-all
                                    ${theme === 'dark'
                                        ? 'bg-slate-950/50 text-slate-200 placeholder:text-slate-600 border border-slate-800 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50'
                                        : 'bg-slate-50 text-slate-900 placeholder:text-slate-500 border border-slate-300 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50'
                                    }`}
                            />

                            <div className="mt-6">
                                <button
                                    onClick={handlePlan}
                                    disabled={loading || !idea.trim()}
                                    className={`w-full py-4 rounded-xl font-bold shadow-lg active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group
                                    ${theme === 'dark'
                                            ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-500/25'
                                            : 'bg-slate-900 hover:bg-slate-800 text-white shadow-slate-900/20'}`}
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            <span>Analyzing Requirements...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Zap className="w-5 h-5 fill-current" />
                                            <span>Generate Blueprint</span>
                                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </button>
                                {error && <p className="mt-3 text-center text-red-500 text-sm font-medium">{error}</p>}
                            </div>
                        </div>
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/50 border-white/5' : 'bg-white border-slate-200'}`}>
                            <Layers className="w-6 h-6 text-blue-500 mb-2" />
                            <h3 className={`font-semibold ${theme === 'dark' ? 'text-slate-300' : 'text-slate-900'}`}>Tech Stack</h3>
                            <p className={`text-xs ${theme === 'dark' ? 'text-slate-500' : 'text-slate-500'}`}>Best tools for the job</p>
                        </div>
                        <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/50 border-white/5' : 'bg-white border-slate-200'}`}>
                            <IndianRupee className="w-6 h-6 text-emerald-500 mb-2" />
                            <h3 className={`font-semibold ${theme === 'dark' ? 'text-slate-300' : 'text-slate-900'}`}>Cost Eval</h3>
                            <p className={`text-xs ${theme === 'dark' ? 'text-slate-500' : 'text-slate-500'}`}>Budget estimation</p>
                        </div>
                    </div>
                </motion.div>

                {/* Right Column: Output */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="lg:col-span-7 h-full"
                >
                    <div className={`h-full min-h-[500px] rounded-3xl border overflow-hidden flex flex-col relative
                        ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-xl'}`}>

                        {/* Output Header */}
                        <div className={`p-4 border-b flex items-center justify-between ${theme === 'dark' ? 'bg-slate-950/30 border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-emerald-100 text-emerald-700'}`}>
                                    <FolderKanban className="w-5 h-5" />
                                </div>
                                <span className={`font-bold ${theme === 'dark' ? 'text-slate-200' : 'text-slate-900'}`}>
                                    {plan ? 'Generated Roadmap' : 'Awaiting Input'}
                                </span>
                            </div>
                            {plan && (
                                <span className="text-xs font-mono text-slate-500">Markdown View</span>
                            )}
                        </div>

                        {/* Output Content */}
                        <div className="relative flex-1 p-6 lg:p-8 overflow-y-auto custom-scrollbar">
                            <AnimatePresence mode="wait">
                                {plan ? (
                                    <motion.div
                                        key="content"
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.98 }}
                                        className={`prose ${theme === 'dark' ? 'prose-invert' : 'prose-slate'} max-w-none`}
                                    >
                                        <ReactMarkdown>{plan}</ReactMarkdown>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="placeholder"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 opacity-40"
                                    >
                                        <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-slate-100'}`}>
                                            <Calendar className={`w-10 h-10 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-400'}`} />
                                        </div>
                                        <p className={`text-lg font-medium ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Your Project Plan will appear here</p>
                                        <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>Enter details to generate structure, stack, and timeline.</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
