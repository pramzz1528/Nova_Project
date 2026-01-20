import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Layers, Calendar, DollarSign, ArrowRight, Package } from 'lucide-react';
import { generateProjectPlan } from '../services/projectPlannerService';
import ReactMarkdown from 'react-markdown';

export default function ProjectPlanner() {
    const [idea, setIdea] = useState('');
    const [plan, setPlan] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        if (!idea.trim()) return;
        setLoading(true);
        setPlan(null);

        const result = await generateProjectPlan(idea);
        setPlan(result.data);
        setLoading(false);
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8">

            {/* HEADER */}
            <div className="flex items-center gap-4 mb-8">
                <div className="p-3 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 shadow-lg shadow-rose-500/20">
                    <Package className="w-8 h-8 text-white" />
                </div>
                <div>
                    <h1 className="text-3xl font-black bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                        AI Project Planner
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">
                        Turn your spark of an idea into a fully actionable plan
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* INPUT SECTION */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                >
                    <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-xl border border-slate-200 dark:border-slate-800">
                        <label className="block text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
                            Describe your idea
                        </label>
                        <textarea
                            value={idea}
                            onChange={(e) => setIdea(e.target.value)}
                            placeholder="E.g. A social network for pet owners with real-time tracking..."
                            className="w-full h-40 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all font-medium text-slate-700 dark:text-slate-200"
                        />
                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={handleGenerate}
                                disabled={loading || !idea.trim()}
                                className="px-8 py-3 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 active:scale-95 text-white rounded-xl font-bold text-sm transition-all shadow-lg hover:shadow-xl flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Generating Plan...' : 'Generate Plan'}
                                {!loading && <ArrowRight size={18} />}
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800">
                            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mb-3">
                                <Layers className="w-5 h-5 text-indigo-500" />
                            </div>
                            <h3 className="font-bold text-slate-700 dark:text-slate-200">Tech Stack</h3>
                            <p className="text-xs text-slate-500 mt-1">Best tools for the job</p>
                        </div>
                        <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800">
                            <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mb-3">
                                <DollarSign className="w-5 h-5 text-emerald-500" />
                            </div>
                            <h3 className="font-bold text-slate-700 dark:text-slate-200">Cost Est.</h3>
                            <p className="text-xs text-slate-500 mt-1">Budget planning</p>
                        </div>
                    </div>
                </motion.div>

                {/* OUTPUT SECTION */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="relative"
                >
                    {plan ? (
                        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden h-full min-h-[500px]">
                            <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-pink-50/50 dark:bg-pink-900/10">
                                <div className="flex items-center gap-2 text-pink-600 dark:text-pink-400">
                                    <Lightbulb size={18} />
                                    <span className="text-sm font-bold uppercase tracking-wider">Project Strategy</span>
                                </div>
                            </div>
                            <div className="p-8 h-[600px] overflow-y-auto custom-scrollbar prose dark:prose-invert max-w-none">
                                <ReactMarkdown>{plan}</ReactMarkdown>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
                            <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
                                <Calendar className="w-10 h-10 text-slate-300 dark:text-slate-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-700 dark:text-slate-200">
                                Awaiting Input
                            </h3>
                            <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-xs mx-auto">
                                Enter your project idea on the left to generate a comprehensive execution plan.
                            </p>
                        </div>
                    )}
                </motion.div>

            </div>
        </div>
    );
}
