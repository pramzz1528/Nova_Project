import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    CheckCircle2,
    Clock,
    AlertCircle,
    Trash2,
    Calendar,
    Sparkles
} from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { AnimatedButton } from '../components/ui/AnimatedButton';
import { GlassInput } from '../components/ui/GlassInput';
import { storage } from '../utils/storage';

const INITIAL_TASKS = [
    { id: 1, title: 'Fix CSS bug in sidebar', status: 'todo', priority: 'high', date: '2024-01-10' },
    { id: 2, title: 'Implement AI Service integration', status: 'in-progress', priority: 'medium', date: '2024-01-12' },
    { id: 3, title: 'Update documentation for NOVA', status: 'done', priority: 'low', date: '2024-01-08' },
];

export default function Tasks() {
    const [tasks, setTasks] = useState(() => {
        return storage.get('nova_tasks', INITIAL_TASKS);
    });
    const [searchTerm, setSearchTerm] = useState('');
    const [showNewTask, setShowNewTask] = useState(false);
    const [error, setError] = useState('');
    const [newTask, setNewTask] = useState({ title: '', priority: 'medium' });

    useEffect(() => {
        storage.set('nova_tasks', tasks);
    }, [tasks]);

    const addTask = () => {
        if (!newTask.title.trim()) {
            setError('Please enter a task title');
            return;
        }

        const task = {
            id: Date.now(),
            ...newTask,
            status: 'todo',
            date: new Date().toISOString().split('T')[0]
        };

        setTasks([task, ...tasks]);
        setNewTask({ title: '', priority: 'medium' });
        setShowNewTask(false);
        setError('');
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    const updateStatus = (id, status) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));
    };

    const filteredTasks = (Array.isArray(tasks) ? tasks : []).filter(t =>
        t && t.title && t.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-8 max-w-6xl mx-auto pb-20">
            <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-3 mb-4 text-primary-500">
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="text-sm font-bold uppercase tracking-widest">Workspace</span>
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-4">Task Management</h1>
                    <p className="text-slate-400 text-lg max-w-xl">
                        Organize your workflow and let NOVA help you prioritize your daily objectives.
                    </p>
                </div>
                <AnimatedButton
                    onClick={() => setShowNewTask(true)}
                    className="flex items-center gap-2 px-6 py-3"
                >
                    <Plus className="w-5 h-5" />
                    New Task
                </AnimatedButton>
            </header>

            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-primary-500 transition-colors" />
                    <GlassInput
                        placeholder="Search tasks..."
                        className="pl-12 py-3"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all flex items-center gap-2">
                        <Filter className="w-4 h-4" />
                        Filters
                    </button>
                    <button className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Sort by Date
                    </button>
                </div>
            </div>

            {/* Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <TaskColumn
                    title="To Do"
                    count={filteredTasks.filter(t => t.status === 'todo').length}
                    tasks={filteredTasks.filter(t => t.status === 'todo')}
                    updateStatus={updateStatus}
                    deleteTask={deleteTask}
                />
                <TaskColumn
                    title="In Progress"
                    count={filteredTasks.filter(t => t.status === 'in-progress').length}
                    tasks={filteredTasks.filter(t => t.status === 'in-progress')}
                    updateStatus={updateStatus}
                    deleteTask={deleteTask}
                />
                <TaskColumn
                    title="Completed"
                    count={filteredTasks.filter(t => t.status === 'done').length}
                    tasks={filteredTasks.filter(t => t.status === 'done')}
                    updateStatus={updateStatus}
                    deleteTask={deleteTask}
                />
            </div>

            {/* New Task Modal */}
            <AnimatePresence>
                {showNewTask && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="w-full max-w-lg"
                        >
                            <GlassCard className="p-8 space-y-6">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-bold text-white">Create New Task</h2>
                                    <button
                                        onClick={() => setShowNewTask(false)}
                                        className="text-slate-500 hover:text-white transition-colors"
                                    >
                                        <MoreVertical className="w-6 h-6 rotate-90" />
                                    </button>
                                </div>

                                {error && (
                                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400 text-sm">
                                        <AlertCircle className="w-4 h-4" />
                                        {error}
                                    </div>
                                )}

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Task Title</label>
                                        <GlassInput
                                            placeholder="What needs to be done?"
                                            className="w-full py-4"
                                            value={newTask.title}
                                            onChange={(e) => {
                                                setNewTask({ ...newTask, title: e.target.value });
                                                if (error) setError('');
                                            }}
                                            autoFocus
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Priority Level</label>
                                        <div className="flex gap-3">
                                            {['low', 'medium', 'high'].map(p => (
                                                <button
                                                    key={p}
                                                    onClick={() => setNewTask({ ...newTask, priority: p })}
                                                    className={`
                                                        flex-1 py-2 rounded-xl text-xs font-bold uppercase border transition-all
                                                        ${newTask.priority === p
                                                            ? 'bg-primary-600/20 border-primary-500 text-primary-400'
                                                            : 'bg-white/5 border-white/5 text-slate-500 hover:border-white/10'}
                                                    `}
                                                >
                                                    {p}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button
                                        onClick={() => setShowNewTask(false)}
                                        className="flex-1 py-3 rounded-xl bg-white/5 border border-white/5 text-slate-400 font-bold hover:bg-white/10 transition-all uppercase tracking-widest text-xs"
                                    >
                                        Cancel
                                    </button>
                                    <AnimatedButton
                                        onClick={addTask}
                                        className="flex-1 py-3 font-bold uppercase tracking-widest text-xs"
                                    >
                                        Create Task
                                    </AnimatedButton>
                                </div>
                            </GlassCard>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

function TaskColumn({ title, count, tasks, updateStatus, deleteTask }) {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary-500" />
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">{title}</h3>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/5 text-slate-500 border border-white/5">
                    {count}
                </span>
            </div>

            <div className="space-y-4">
                {tasks.map(task => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onStatusChange={(status) => updateStatus(task.id, status)}
                        onDelete={() => deleteTask(task.id)}
                    />
                ))}
            </div>
        </div>
    );
}

function TaskCard({ task, onStatusChange, onDelete }) {
    const priorityColors = {
        high: 'text-red-500 bg-red-500/10',
        medium: 'text-yellow-500 bg-yellow-500/10',
        low: 'text-green-500 bg-green-500/10'
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <GlassCard className="p-4 group hover:border-primary-500/30 transition-all duration-300">
                <div className="flex justify-between items-start mb-3">
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${priorityColors[task.priority]}`}>
                        {task.priority}
                    </span>
                    <div className="flex gap-2">
                        {task.status !== 'done' && (
                            <button
                                onClick={() => onStatusChange(task.status === 'todo' ? 'in-progress' : 'done')}
                                className="p-1 rounded-md bg-white/5 text-slate-500 hover:text-green-500 transition-colors"
                            >
                                <CheckCircle2 className="w-4 h-4" />
                            </button>
                        )}
                        <button
                            onClick={onDelete}
                            className="p-1 rounded-md bg-white/5 text-slate-500 hover:text-red-500 transition-colors"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <h4 className="text-slate-200 font-medium mb-4 group-hover:text-white transition-colors">
                    {task.title}
                </h4>

                <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
                    <div className="flex items-center gap-1.5 text-slate-500">
                        <Clock className="w-3.5 h-3.5" />
                        <span className="text-[10px]">{task.date}</span>
                    </div>
                    <Sparkles className="w-3.5 h-3.5 text-accent-cyan opacity-0 group-hover:opacity-100 transition-all duration-500" />
                </div>
            </GlassCard>
        </motion.div>
    );
}
