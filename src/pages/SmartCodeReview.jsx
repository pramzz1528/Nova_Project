import { useState } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import { Shield, Zap, Award, Activity, Code, Loader2, CheckCircle2, AlertTriangle, Bug } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function SmartCodeReview() {
    const { theme } = useTheme();
    const [code, setCode] = useState('');
    const [review, setReview] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleReview = async () => {
        if (!code.trim()) return;
        setLoading(true);
        setError('');
        setReview('');
        try {
            const res = await axios.post('/api/code-review', { code });
            setReview(res.data.review);
        } catch (err) {
            setError('Failed to analyze code. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8 pb-10">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4">
                <div>
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-3 mb-2"
                    >
                        <div className={`p-2.5 rounded-xl ${theme === 'dark' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-emerald-100 text-emerald-700'}`}>
                            <Shield className="w-6 h-6" />
                        </div>
                        <h1 className={`text-3xl font-black tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                            Smart Code Review
                        </h1>
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className={`${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'} font-medium`}
                    >
                        AI-powered analysis to secure, optimize, and refine your codebase.
                    </motion.p>
                </div>

                <div className="flex items-center gap-4 text-sm font-medium opacity-70">
                    <div className="flex items-center gap-1.5"><Shield size={14} className="text-emerald-500" /> Security Check</div>
                    <div className="flex items-center gap-1.5"><Zap size={14} className="text-amber-500" /> Performance</div>
                    <div className="flex items-center gap-1.5"><Code size={14} className="text-blue-500" /> Best Practices</div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100vh-250px)] min-h-[600px]">
                {/* Input Column */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className={`flex flex-col rounded-3xl border overflow-hidden ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-xl'}`}
                >
                    <div className={`p-4 border-b flex items-center justify-between ${theme === 'dark' ? 'bg-slate-950/50 border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                        <div className="flex items-center gap-2">
                            <Code className={`w-4 h-4 ${theme === 'dark' ? 'text-emerald-500' : 'text-slate-600'}`} />
                            <span className={`font-bold text-sm ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>SOURCE CODE</span>
                        </div>
                        <div className="flex gap-2">
                            <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono ${theme === 'dark' ? 'bg-slate-500/10 text-slate-500' : 'bg-slate-100 text-slate-600'}`}>
                                JS/TS
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 relative group">
                        <textarea
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            placeholder="// Paste your code snippet here for instant analysis..."
                            className={`w-full h-full p-6 font-mono text-sm resize-none outline-none leading-relaxed
                                ${theme === 'dark'
                                    ? 'bg-transparent text-slate-300 placeholder:text-slate-600'
                                    : 'bg-transparent text-slate-900 placeholder:text-slate-400'
                                }`}
                        />
                        {/* Floating Action Button */}
                        <div className="absolute bottom-6 right-6">
                            <button
                                onClick={handleReview}
                                disabled={loading || !code.trim()}
                                className={`
                                    flex items-center gap-2 px-6 py-3 rounded-full font-bold shadow-lg transition-all active:scale-95
                                    ${loading
                                        ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                                        : theme === 'dark'
                                            ? 'bg-emerald-600 hover:bg-emerald-500 text-white hover:shadow-emerald-500/25'
                                            : 'bg-slate-900 hover:bg-slate-800 text-white hover:shadow-slate-900/20'
                                    }
                                `}
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Activity className="w-5 h-5" />}
                                {loading ? 'Analyzing...' : 'Run Review'}
                            </button>
                        </div>
                    </div>
                </motion.div>

                {/* Output Column */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className={`flex flex-col rounded-3xl border overflow-hidden ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-xl'}`}
                >
                    <div className={`p-4 border-b flex items-center justify-between ${theme === 'dark' ? 'bg-slate-950/50 border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <Shield className="w-4 h-4 text-emerald-500" />
                                <div className="absolute inset-0 bg-emerald-500/20 blur-sm rounded-full" />
                            </div>
                            <span className={`font-bold text-sm ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>ANALYSIS REPORT</span>
                        </div>
                        {review && (
                            <span className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full ${theme === 'dark' ? 'text-emerald-500 bg-emerald-500/10' : 'text-emerald-700 bg-emerald-100'}`}>
                                <CheckCircle2 size={12} /> Completed
                            </span>
                        )}
                    </div>

                    <div className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-8">
                        <AnimatePresence mode="wait">
                            {review ? (
                                <motion.div
                                    key="result"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className={`prose ${theme === 'dark' ? 'prose-invert' : 'prose-slate'} max-w-none`}
                                >
                                    <ReactMarkdown>{review}</ReactMarkdown>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="empty"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-full flex flex-col items-center justify-center text-center opacity-40 space-y-4"
                                >
                                    <div className={`w-20 h-20 rounded-full flex items-center justify-center ${theme === 'dark' ? 'bg-slate-500/10' : 'bg-slate-100'}`}>
                                        <Bug className={`w-8 h-8 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`} />
                                    </div>
                                    <div>
                                        <p className={`font-medium text-lg ${theme === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>Detailed Report Area</p>
                                        <p className={`text-sm max-w-xs mx-auto mt-1 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                                            Security vulnerabilities, performance bottlenecks, and refactoring tips will appear here.
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                    {error && (
                        <div className="p-4 bg-red-500/10 border-t border-red-500/20 text-red-400 text-center text-sm font-medium">
                            <AlertTriangle className="inline-block w-4 h-4 mr-2 -mt-0.5" />
                            {error}
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}
