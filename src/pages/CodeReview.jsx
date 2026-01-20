import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Shield, Zap, Sparkles, Activity, FileCode } from 'lucide-react';
import { reviewCode } from '../services/codeReviewService';
import ReactMarkdown from 'react-markdown';

export default function CodeReview() {
    const [code, setCode] = useState('');
    const [review, setReview] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleReview = async () => {
        if (!code.trim()) return;
        setLoading(true);
        setReview(null);

        const result = await reviewCode(code);
        setReview(result.data);
        setLoading(false);
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8">

            {/* HEADER */}
            <div className="flex items-center gap-4 mb-8">
                <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg shadow-purple-500/20">
                    <Shield className="w-8 h-8 text-white" />
                </div>
                <div>
                    <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                        Smart Code Review
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">
                        Automated security, performance, and quality analysis
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* INPUT SECTION */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white dark:bg-slate-900 rounded-3xl p-1 shadow-xl border border-slate-200 dark:border-slate-800"
                >
                    <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-slate-500">
                            <FileCode size={18} />
                            <span className="text-sm font-bold uppercase tracking-wider">Source Code</span>
                        </div>
                        <button
                            onClick={handleReview}
                            disabled={loading || !code.trim()}
                            className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 active:scale-95 text-white rounded-xl font-bold text-sm transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Play size={16} className={loading && "animate-spin"} />
                            {loading ? 'Analyzing...' : 'Run Review'}
                        </button>
                    </div>
                    <textarea
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Paste your code here..."
                        className="w-full h-[500px] p-6 bg-transparent resize-none focus:outline-none font-mono text-sm leading-relaxed text-slate-700 dark:text-slate-300 placeholder:text-slate-400"
                    />
                </motion.div>

                {/* OUTPUT SECTION */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="relative"
                >
                    {review ? (
                        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                            <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-emerald-500/5">
                                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                                    <Activity size={18} />
                                    <span className="text-sm font-bold uppercase tracking-wider">Analysis Report</span>
                                </div>
                            </div>
                            <div className="p-8 h-[550px] overflow-y-auto custom-scrollbar prose dark:prose-invert max-w-none">
                                <ReactMarkdown>{review}</ReactMarkdown>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
                            <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
                                <Sparkles className="w-10 h-10 text-slate-300 dark:text-slate-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-700 dark:text-slate-200">
                                Ready to Analyze
                            </h3>
                            <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-xs mx-auto">
                                Paste your code snippet on the left and hit "Run Review" to get instant feedback.
                            </p>

                            <div className="mt-8 grid grid-cols-2 gap-4 w-full max-w-xs">
                                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex flex-col items-center gap-2">
                                    <Shield className="w-6 h-6 text-red-400" />
                                    <span className="text-xs font-bold text-slate-500">Security</span>
                                </div>
                                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex flex-col items-center gap-2">
                                    <Zap className="w-6 h-6 text-amber-400" />
                                    <span className="text-xs font-bold text-slate-500">Performance</span>
                                </div>
                            </div>
                        </div>
                    )}
                </motion.div>

            </div>
        </div>
    );
}
