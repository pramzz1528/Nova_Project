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
    ChevronRight
} from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { AnimatedButton } from '../components/ui/AnimatedButton';
import { GlassInput } from '../components/ui/GlassInput';
import { storage } from '../utils/storage';

const CATEGORIES = ['General', 'Work', 'Health', 'Finance', 'Social'];

export default function Reminders() {
    const [reminders, setReminders] = useState(() => {
        return storage.get('nova_reminders', []);
    });
    const [showAdd, setShowAdd] = useState(false);
    const [error, setError] = useState('');
    const [newReminder, setNewReminder] = useState({
        text: '',
        time: '',
        category: 'General'
    });

    useEffect(() => {
        storage.set('nova_reminders', reminders);
    }, [reminders]);

    const addReminder = () => {
        if (!newReminder.text.trim()) {
            setError('What should I remind you about?');
            return;
        }
        if (!newReminder.time) {
            setError('When should I alert you?');
            return;
        }

        const reminder = {
            id: Date.now(),
            ...newReminder,
            completed: false
        };

        setReminders([reminder, ...reminders]);
        setNewReminder({ text: '', time: '', category: 'General' });
        setShowAdd(false);
        setError('');
    };

    const deleteReminder = (id) => {
        setReminders(reminders.filter(r => r.id !== id));
    };

    const toggleComplete = (id) => {
        setReminders(reminders.map(r => r.id === id ? { ...r, completed: !r.completed } : r));
    };

    return (
        <div className="p-8 max-w-5xl mx-auto pb-20">
            <header className="mb-12 flex items-end justify-between">
                <div className="space-y-2">
                    <div className="flex items-center gap-3 text-accent-violet">
                        <Bell className="w-5 h-5" />
                        <span className="text-sm font-bold uppercase tracking-widest">Temporal Alerts</span>
                    </div>
                    <h1 className="text-4xl font-bold text-white">Daily Reminders</h1>
                    <p className="text-slate-400 max-w-md">
                        Stay ahead of time with NOVA's intelligent scheduling and alert system.
                    </p>
                </div>
                <AnimatedButton
                    onClick={() => setShowAdd(true)}
                    className="flex items-center gap-2"
                >
                    <Plus className="w-5 h-5" />
                    Set Reminder
                </AnimatedButton>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Categories & Stats */}
                <div className="md:col-span-1 space-y-6">
                    <GlassCard className="p-6">
                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Categories</h3>
                        <div className="space-y-3">
                            {CATEGORIES.map(cat => (
                                <button key={cat} className="w-full flex items-center justify-between text-sm text-slate-400 hover:text-white transition-colors group">
                                    <div className="flex items-center gap-3">
                                        <Tag className="w-4 h-4 text-slate-600 group-hover:text-primary-500" />
                                        {cat}
                                    </div>
                                    <span className="text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                        {reminders.filter(r => r.category === cat).length}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </GlassCard>

                    <GlassCard className="p-6 bg-gradient-to-br from-accent-violet/10 to-transparent">
                        <h3 className="text-xs font-bold text-accent-violet uppercase tracking-widest mb-2">Total Active</h3>
                        <p className="text-3xl font-bold text-white">{(Array.isArray(reminders) ? reminders : []).filter(r => r && !r.completed).length}</p>
                    </GlassCard>
                </div>

                {/* Reminders List */}
                <div className="md:col-span-3 space-y-4">
                    {reminders.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-slate-600 space-y-4">
                            <Bell className="w-16 h-16 opacity-20" />
                            <p className="font-medium">No reminders set. Relax!</p>
                        </div>
                    ) : (
                        reminders.map(reminder => (
                            <ReminderCard
                                key={reminder.id}
                                reminder={reminder}
                                onToggle={() => toggleComplete(reminder.id)}
                                onDelete={() => deleteReminder(reminder.id)}
                            />
                        ))
                    )}
                </div>
            </div>

            {/* Add Modal */}
            <AnimatePresence>
                {showAdd && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="w-full max-w-lg"
                        >
                            <GlassCard className="p-8 space-y-6">
                                <h2 className="text-2xl font-bold text-white">New Reminder</h2>

                                {error && (
                                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400 text-sm">
                                        <AlertCircle className="w-4 h-4" />
                                        {error}
                                    </div>
                                )}

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">What should I remember?</label>
                                        <GlassInput
                                            placeholder="e.g. Call the client at 3 PM"
                                            className="w-full"
                                            value={newReminder.text}
                                            onChange={(e) => {
                                                setNewReminder({ ...newReminder, text: e.target.value });
                                                if (error) setError('');
                                            }}
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Alert Time</label>
                                            <input
                                                type="time"
                                                className="glass-input w-full p-3 rounded-xl border border-white/10 bg-white/5 text-slate-200"
                                                value={newReminder.time}
                                                onChange={(e) => setNewReminder({ ...newReminder, time: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Category</label>
                                            <select
                                                className="glass-input w-full p-3 rounded-xl border border-white/10 bg-white/5 text-slate-200"
                                                value={newReminder.category}
                                                onChange={(e) => setNewReminder({ ...newReminder, category: e.target.value })}
                                            >
                                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button onClick={() => setShowAdd(false)} className="flex-1 py-3 text-slate-400 font-bold uppercase tracking-widest text-xs">Cancel</button>
                                    <AnimatedButton onClick={addReminder} className="flex-1 py-3 font-bold uppercase tracking-widest text-xs">Set Alert</AnimatedButton>
                                </div>
                            </GlassCard>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

function ReminderCard({ reminder, onToggle, onDelete }) {
    return (
        <motion.div layout initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
            <GlassCard className={`p-5 flex items-center justify-between group transition-all duration-300 ${reminder.completed ? 'opacity-50' : ''}`}>
                <div className="flex items-center gap-5">
                    <button
                        onClick={onToggle}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${reminder.completed ? 'bg-green-500 border-green-500 text-white' : 'border-white/20 text-transparent hover:border-primary-500'}`}
                    >
                        <CheckCircle2 className="w-4 h-4" />
                    </button>
                    <div>
                        <h4 className={`font-medium transition-all ${reminder.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                            {reminder.text}
                        </h4>
                        <div className="flex items-center gap-3 mt-1.5">
                            <span className="flex items-center gap-1 text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                                <Clock className="w-3 h-3" />
                                {reminder.time}
                            </span>
                            <span className="flex items-center gap-1 text-[10px] font-bold text-primary-500 uppercase tracking-tighter">
                                <Tag className="w-3 h-3" />
                                {reminder.category}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={onDelete} className="p-2 rounded-lg hover:bg-red-500/10 text-slate-600 hover:text-red-500 transition-all">
                        <Trash2 className="w-4 h-4" />
                    </button>
                    <ChevronRight className="w-5 h-5 text-slate-700" />
                </div>
            </GlassCard>
        </motion.div>
    );
}
