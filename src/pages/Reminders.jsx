import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Bell,
    Calendar,
    Clock,
    Plus,
    Trash2,
    AlertCircle,
    CheckCircle2,
    Tag,
    ChevronRight,
    Loader2
} from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { AnimatedButton } from '../components/ui/AnimatedButton';
import { GlassInput } from '../components/ui/GlassInput';
import { reminderService } from '../services/reminderService';
import { useTheme } from '../context/ThemeContext';

const CATEGORIES = ['General', 'Work', 'Health', 'Finance', 'Social'];

export default function Reminders() {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [reminders, setReminders] = useState([]);
    const [showAdd, setShowAdd] = useState(false);
    const [error, setError] = useState('');
    const [newReminder, setNewReminder] = useState({
        text: '',
        time: '',
        category: 'General'
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadReminders();
    }, []);

    const loadReminders = async () => {
        try {
            const data = await reminderService.getAll();
            const mapped = data.map(r => ({
                id: r._id,
                text: r.title,
                time: r.time ? new Date(r.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }) : '',
                category: r.category || 'General',
                completed: r.isCompleted,
                ...r
            }));
            setReminders(mapped);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const addReminder = async () => {
        if (!newReminder.text.trim()) {
            setError('What should I remind you about?');
            return;
        }
        if (!newReminder.time) {
            setError('When should I alert you?');
            return;
        }

        try {
            await reminderService.create(newReminder);
            loadReminders();
            setNewReminder({ text: '', time: '', category: 'General' });
            setShowAdd(false);
            setError('');
        } catch (err) {
            setError('Failed to create reminder');
        }
    };

    const deleteReminder = async (id) => {
        try {
            await reminderService.delete(id);
            setReminders(reminders.filter(r => r.id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    const toggleComplete = async (id) => {
        const reminder = reminders.find(r => r.id === id);
        if (!reminder) return;

        try {
            setReminders(reminders.map(r => r.id === id ? { ...r, completed: !r.completed } : r));
            await reminderService.update(id, { completed: !reminder.completed });
        } catch (err) {
            loadReminders();
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-20">
            <header className="flex items-end justify-between">
                <div>
                    <div className={`flex items-center gap-2 mb-2 text-sm font-bold uppercase tracking-widest ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>
                        <Bell className="w-4 h-4" />
                        <span>Temporal Alerts</span>
                    </div>
                    <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Daily Reminders</h1>
                    <p className={`mt-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Stay ahead of time with NOVA's intelligent scheduling system.
                    </p>
                </div>
                <button
                    onClick={() => setShowAdd(true)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors ${isDark
                            ? 'bg-white text-slate-900 hover:bg-slate-200'
                            : 'bg-slate-900 text-white hover:bg-slate-800'
                        }`}
                >
                    <Plus className="w-4 h-4" />
                    Set Reminder
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Sidebar Stats */}
                <div className="md:col-span-1 space-y-6">
                    <GlassCard className="p-6">
                        <h3 className={`text-xs font-bold uppercase tracking-widest mb-4 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Categories</h3>
                        <div className="space-y-1">
                            {CATEGORIES.map(cat => (
                                <button key={cat} className="w-full flex items-center justify-between py-2 text-sm transition-colors group">
                                    <div className="flex items-center gap-3">
                                        <Tag className={`w-3.5 h-3.5 ${isDark ? 'text-slate-600 group-hover:text-white' : 'text-slate-400 group-hover:text-slate-900'}`} />
                                        <span className={`${isDark ? 'text-slate-400 group-hover:text-white' : 'text-slate-600 group-hover:text-slate-900'}`}>{cat}</span>
                                    </div>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isDark
                                            ? 'bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-white'
                                            : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200 group-hover:text-slate-700'
                                        }`}>
                                        {reminders.filter(r => r.category === cat).length}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </GlassCard>

                    <GlassCard className="p-6 relative overflow-hidden">
                        <div className={`absolute top-0 right-0 p-4 opacity-10 ${isDark ? 'text-indigo-500' : 'text-indigo-600'}`}>
                            <Bell className="w-24 h-24" />
                        </div>
                        <div className="relative z-10">
                            <h3 className={`text-xs font-bold uppercase tracking-widest mb-1 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>Total Active</h3>
                            <p className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                                {(Array.isArray(reminders) ? reminders : []).filter(r => r && !r.completed).length}
                            </p>
                        </div>
                    </GlassCard>
                </div>

                {/* List */}
                <div className="md:col-span-3 space-y-3">
                    {loading ? (
                        <div className="py-20 flex justify-center">
                            <Loader2 className={`w-8 h-8 animate-spin ${isDark ? 'text-slate-700' : 'text-slate-300'}`} />
                        </div>
                    ) : reminders.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 space-y-4 opacity-50">
                            <Bell className={`w-12 h-12 ${isDark ? 'text-slate-700' : 'text-slate-300'}`} />
                            <p className={`${isDark ? 'text-slate-500' : 'text-slate-400'}`}>No reminders set. Relax!</p>
                        </div>
                    ) : (
                        <AnimatePresence mode="popLayout">
                            {reminders.map(reminder => (
                                <motion.div
                                    key={reminder.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                >
                                    <GlassCard className={`p-4 flex items-center justify-between group hover:border-indigo-500/30 transition-all ${reminder.completed ? 'opacity-50 grayscale' : ''}`}>
                                        <div className="flex items-center gap-4">
                                            <button
                                                onClick={() => toggleComplete(reminder.id)}
                                                className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${reminder.completed
                                                        ? 'bg-emerald-500 border-emerald-500 text-white'
                                                        : isDark ? 'border-slate-700 hover:border-emerald-500 text-transparent' : 'border-slate-300 hover:border-emerald-500 text-transparent'
                                                    }`}
                                            >
                                                <CheckCircle2 className="w-3.5 h-3.5" />
                                            </button>

                                            <div>
                                                <p className={`text-sm font-medium ${reminder.completed
                                                        ? isDark ? 'text-slate-500 line-through' : 'text-slate-400 line-through'
                                                        : isDark ? 'text-slate-200' : 'text-slate-700'
                                                    }`}>
                                                    {reminder.text}
                                                </p>
                                                <div className="flex items-center gap-3 mt-1">
                                                    <span className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                                                        <Clock className="w-3 h-3" />
                                                        {reminder.time}
                                                    </span>
                                                    <span className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>
                                                        <Tag className="w-3 h-3" />
                                                        {reminder.category}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => deleteReminder(reminder.id)}
                                            className={`p-2 rounded-lg transition-colors opacity-0 group-hover:opacity-100 ${isDark
                                                    ? 'hover:bg-red-500/10 text-slate-600 hover:text-red-400'
                                                    : 'hover:bg-red-50 text-slate-400 hover:text-red-600'
                                                }`}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </GlassCard>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    )}
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {showAdd && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            className="w-full max-w-md"
                        >
                            <div className={`rounded-2xl shadow-2xl overflow-hidden ${isDark ? 'bg-slate-900 border border-slate-800' : 'bg-white'}`}>
                                <div className="p-6 border-b border-white/5">
                                    <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>New Alert</h2>
                                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Configure notification parameters.</p>
                                </div>

                                <div className="p-6 space-y-4">
                                    {error && (
                                        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-2 text-red-500 text-xs font-bold">
                                            <AlertCircle className="w-4 h-4" />
                                            {error}
                                        </div>
                                    )}

                                    <div className="space-y-1.5">
                                        <label className={`text-[10px] font-bold uppercase tracking-widest pl-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Description</label>
                                        <GlassInput
                                            autoFocus
                                            placeholder="What to remember..."
                                            value={newReminder.text}
                                            onChange={(e) => {
                                                setNewReminder({ ...newReminder, text: e.target.value });
                                                if (error) setError('');
                                            }}
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className={`text-[10px] font-bold uppercase tracking-widest pl-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Time</label>
                                            <input
                                                type="time"
                                                className={`glass-input w-full ${isDark ? '' : 'bg-slate-50'}`}
                                                value={newReminder.time}
                                                onChange={(e) => setNewReminder({ ...newReminder, time: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className={`text-[10px] font-bold uppercase tracking-widest pl-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Category</label>
                                            <select
                                                className={`glass-input w-full ${isDark ? '' : 'bg-slate-50'}`}
                                                value={newReminder.category}
                                                onChange={(e) => setNewReminder({ ...newReminder, category: e.target.value })}
                                            >
                                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className={`p-4 bg-slate-50/50 dark:bg-slate-950/50 flex gap-3 ${isDark ? 'border-t border-slate-800' : 'border-t border-slate-100'}`}>
                                    <button
                                        onClick={() => setShowAdd(false)}
                                        className={`flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${isDark
                                                ? 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                                            }`}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={addReminder}
                                        className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 transition-all"
                                    >
                                        Confirm
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
