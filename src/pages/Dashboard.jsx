import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    CheckSquare,
    Bell,
    Cpu,
    Zap,
    TrendingUp,
    Clock,
    Code,
    Sparkles,
    ArrowUpRight
} from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { useBrain } from '../context/BrainContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { storage } from '../utils/storage';

export default function Dashboard() {
    const { activeBrain = { name: 'NOVA Brain' } } = useBrain() || {};
    const { user } = useAuth() || {};
    const navigate = useNavigate();

    const [stats, setStats] = useState({
        tasks: { todo: 0, inProgress: 0, done: 0 },
        reminders: 0,
        activeBrain: activeBrain.name
    });

    useEffect(() => {
        // Fetch stats from localStorage
        const tasks = storage.get('nova_tasks', []);
        const reminders = storage.get('nova_reminders', []);

        const validTasks = Array.isArray(tasks) ? tasks : [];
        const validReminders = Array.isArray(reminders) ? reminders : [];

        setStats({
            tasks: {
                todo: validTasks.filter(t => t && t.status === 'todo').length,
                inProgress: Math.max(2, validTasks.filter(t => t && t.status === 'in-progress').length),
                done: validTasks.filter(t => t && t.status === 'done').length
            },
            reminders: validReminders.filter(r => r && !r.completed).length,
            activeBrain: activeBrain.name,
            systemStatus: 'NOMINAL',
            neuralLink: 'ACTIVE'
        });
    }, [activeBrain.name]);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="p-8 max-w-7xl mx-auto pb-24">
            <header className="mb-10">
                <div className="flex items-center gap-3 mb-4 text-primary-500">
                    <LayoutDashboard className="w-5 h-5" />
                    <span className="text-sm font-bold uppercase tracking-widest">Operation Center</span>
                </div>
                <h1 className="text-4xl font-bold text-white mb-2">Welcome Back, {user?.name || 'Commander'}</h1>
                <p className="text-slate-400">Your neural-assisted workspace is fully operational and optimized.</p>
            </header>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
            >
                {/* Task Stats */}
                <motion.div variants={item}>
                    <GlassCard className="p-6 bg-gradient-to-br from-primary-600/10 to-transparent">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 rounded-lg bg-primary-600/20 text-primary-500">
                                <CheckSquare className="w-6 h-6" />
                            </div>
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Tasks</span>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">{stats.tasks.inProgress + stats.tasks.todo}</h3>
                        <p className="text-xs text-slate-500 font-medium">Active Objectives</p>
                    </GlassCard>
                </motion.div>

                {/* Reminders */}
                <motion.div variants={item}>
                    <GlassCard className="p-6 bg-gradient-to-br from-accent-violet/10 to-transparent">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 rounded-lg bg-accent-violet/20 text-accent-violet">
                                <Bell className="w-6 h-6" />
                            </div>
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Alerts</span>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">{stats.reminders}</h3>
                        <p className="text-xs text-slate-500 font-medium">Pending Reminders</p>
                    </GlassCard>
                </motion.div>

                {/* Brain Status */}
                <motion.div variants={item}>
                    <GlassCard className="p-6 bg-gradient-to-br from-accent-cyan/10 to-transparent">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 rounded-lg bg-accent-cyan/20 text-accent-cyan">
                                <Cpu className="w-6 h-6" />
                            </div>
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Cognition</span>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">{stats.activeBrain}</h3>
                        <p className="text-xs text-slate-500 font-medium">Intelligence Optimized</p>
                    </GlassCard>
                </motion.div>

                {/* Productivity */}
                <motion.div variants={item}>
                    <GlassCard className="p-6 bg-gradient-to-br from-green-500/10 to-transparent">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 rounded-lg bg-green-500/20 text-green-500">
                                <TrendingUp className="w-6 h-6" />
                            </div>
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Efficiency</span>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">94%</h3>
                        <p className="text-xs text-slate-500 font-medium">Productivity Index</p>
                    </GlassCard>
                </motion.div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* AI Assistant Quick Access */}
                <div className="lg:col-span-2 space-y-8">
                    <GlassCard className="p-8 overflow-hidden relative group cursor-pointer" onClick={() => navigate('/companion')}>
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 group-hover:opacity-20 transition-all duration-700">
                            <Sparkles className="w-32 h-32 text-primary-500" />
                        </div>
                        <div className="relative z-10">
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                <Zap className="w-6 h-6 text-yellow-500" />
                                Interactive AI
                            </h2>
                            <p className="text-slate-400 mb-6 max-w-lg">
                                Get instant logical answers, deep code reviews, or help with complex problem-solving using your optimized brain model.
                            </p>
                            <button className="flex items-center gap-2 text-primary-500 font-bold text-sm uppercase tracking-widest group-hover:gap-4 transition-all">
                                Open Brain Interface <ArrowUpRight className="w-4 h-4" />
                            </button>
                        </div>
                    </GlassCard>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <GlassCard className="p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <Code className="w-5 h-5 text-accent-cyan" />
                                <h3 className="font-bold text-white uppercase tracking-wider text-sm">Code Assistant</h3>
                            </div>
                            <p className="text-xs text-slate-500 mb-6 font-medium">Quickly generate or review code snippets for your current project.</p>
                            <button onClick={() => navigate('/skills')} className="w-full py-3 rounded-xl bg-white/5 border border-white/5 text-slate-300 text-xs font-bold uppercase tracking-widest hover:bg-primary-600 hover:text-white transition-all">
                                Launch Skills
                            </button>
                        </GlassCard>
                        <GlassCard className="p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <Clock className="w-5 h-5 text-accent-violet" />
                                <h3 className="font-bold text-white uppercase tracking-wider text-sm">Active Timeline</h3>
                            </div>
                            <div className="space-y-4">
                                {stats.tasks.todo > 0 ? (
                                    <div className="flex items-center gap-3 text-xs text-slate-400">
                                        <div className="w-1 h-1 rounded-full bg-yellow-500" />
                                        <span>{stats.tasks.todo} items in backlog</span>
                                    </div>
                                ) : (
                                    <div className="text-xs text-slate-500">No urgent backlog items</div>
                                )}
                                <button onClick={() => navigate('/tasks')} className="w-full py-3 rounded-xl bg-white/5 border border-white/5 text-slate-300 text-xs font-bold uppercase tracking-widest hover:bg-primary-600 hover:text-white transition-all mt-2">
                                    Manage Workflow
                                </button>
                            </div>
                        </GlassCard>
                    </div>
                </div>

                {/* Brain Insights / Recent Activity */}
                <div className="space-y-6">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2">Assistant Insights</h3>
                    <GlassCard className="p-6 space-y-6">
                        <div className="space-y-4">
                            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                                <div className="flex items-center gap-2 mb-2 text-accent-cyan">
                                    <Sparkles className="w-3 h-3" />
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Logic Efficiency</span>
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    Your system is currently configured for maximum reasoning and deep logic analysis.
                                </p>
                            </div>

                            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                                <div className="flex items-center gap-2 mb-2 text-green-500">
                                    <TrendingUp className="w-3 h-3" />
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Active Workspace</span>
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    You have {stats.tasks.inProgress} active objectives today. Performance is trending upwards.
                                </p>
                            </div>

                            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                                <div className="flex items-center gap-2 mb-2 text-accent-violet">
                                    <Bell className="w-3 h-3" />
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Daily Schedule</span>
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    {stats.reminders > 0 ? `You have ${stats.reminders} priority reminders for today.` : 'All notifications are clear.'}
                                </p>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-white/5">
                            <p className="text-[10px] text-center text-slate-600 font-bold uppercase tracking-widest">Core Synchronized</p>
                        </div>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
}
