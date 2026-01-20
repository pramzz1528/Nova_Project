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
    Sparkles,
    Loader2
} from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { AnimatedButton } from '../components/ui/AnimatedButton';
import { GlassInput } from '../components/ui/GlassInput';
import { taskService } from '../services/taskService';
import { useTheme } from '../context/ThemeContext';

export default function Tasks() {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [tasks, setTasks] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [showNewTask, setShowNewTask] = useState(false);
    const [error, setError] = useState('');
    const [newTask, setNewTask] = useState({ title: '', priority: 'medium' });
    const [loading, setLoading] = useState(true);

    // Fetch tasks on mount
    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        try {
            const data = await taskService.getAll();
            const mappedTasks = data.map(t => ({
                id: t._id,
                title: t.title,
                priority: t.priority.toLowerCase(),
                status: t.status === 'Pending' ? 'todo' : (t.status === 'In Progress' ? 'in-progress' : 'done'),
                date: t.dueDate ? t.dueDate.split('T')[0] : '',
                ...t
            }));
            setTasks(mappedTasks);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const addTask = async () => {
        if (!newTask.title.trim()) {
            setError('Please enter a task title');
            return;
        }

        try {
            const taskData = {
                ...newTask,
                date: new Date().toISOString()
            };
            await taskService.create(taskData);
            loadTasks();

            setNewTask({ title: '', priority: 'medium' });
            setShowNewTask(false);
            setError('');
        } catch (err) {
            setError('Failed to create task');
        }
    };

    const deleteTask = async (id) => {
        try {
            await taskService.delete(id);
            setTasks(tasks.filter(t => t.id !== id));
        } catch (err) {
            console.error('Failed to delete task', err);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));
            await taskService.update(id, { status });
        } catch (err) {
            console.error('Failed to update status', err);
            loadTasks();
        }
    };

    const filteredTasks = (Array.isArray(tasks) ? tasks : []).filter(t =>
        t && t.title && t.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-8 max-w-6xl mx-auto pb-20">
            <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-3 mb-4 text-emerald-500">
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="text-sm font-bold uppercase tracking-widest">Workspace</span>
                    </div>
                    <h1 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Task Management</h1>
                    <p className={`text-lg max-w-xl ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Organize your workflow and let NOVA help you prioritize your daily objectives.
                    </p>
                </div>
                <button
                    onClick={() => setShowNewTask(true)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs transition-all ${isDark
                            ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-900/20'
                            : 'bg-slate-900 text-white hover:bg-slate-800 shadow-xl shadow-slate-200'
                        }`}
                >
                    <Plus className="w-5 h-5" />
                    New Task
                </button>
            </header>

            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1 group">
                    <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${isDark ? 'text-slate-500 group-focus-within:text-emerald-500' : 'text-slate-400 group-focus-within:text-emerald-600'}`} />
                    <GlassInput
                        placeholder="Search tasks..."
                        className="pl-12 py-3"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    <button className={`px-4 py-2 rounded-xl border transition-all flex items-center gap-2 font-medium text-sm ${isDark
                            ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                            : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                        }`}>
                        <Filter className="w-4 h-4" />
                        Filters
                    </button>
                    <button className={`px-4 py-2 rounded-xl border transition-all flex items-center gap-2 font-medium text-sm ${isDark
                            ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                            : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                        }`}>
                        <Calendar className="w-4 h-4" />
                        Sort by Date
                    </button>
                </div>
            </div>

            {/* Columns */}
            {loading ? (
                <div className="flex justify-center py-20">
                    <Loader2 className={`w-8 h-8 animate-spin ${isDark ? 'text-slate-700' : 'text-slate-300'}`} />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <TaskColumn
                        title="To Do"
                        count={filteredTasks.filter(t => t.status === 'todo').length}
                        tasks={filteredTasks.filter(t => t.status === 'todo')}
                        updateStatus={updateStatus}
                        deleteTask={deleteTask}
                        isDark={isDark}
                    />
                    <TaskColumn
                        title="In Progress"
                        count={filteredTasks.filter(t => t.status === 'in-progress').length}
                        tasks={filteredTasks.filter(t => t.status === 'in-progress')}
                        updateStatus={updateStatus}
                        deleteTask={deleteTask}
                        isDark={isDark}
                    />
                    <TaskColumn
                        title="Completed"
                        count={filteredTasks.filter(t => t.status === 'done').length}
                        tasks={filteredTasks.filter(t => t.status === 'done')}
                        updateStatus={updateStatus}
                        deleteTask={deleteTask}
                        isDark={isDark}
                    />
                </div>
            )}

            {/* New Task Modal */}
            <AnimatePresence>
                {showNewTask && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="w-full max-w-lg"
                        >
                            <div className={`p-8 space-y-6 rounded-2xl shadow-2xl ${isDark ? 'bg-slate-900 border border-slate-800' : 'bg-white'}`}>
                                <div className="flex items-center justify-between">
                                    <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Create New Task</h2>
                                    <button
                                        onClick={() => setShowNewTask(false)}
                                        className={`transition-colors ${isDark ? 'text-slate-500 hover:text-white' : 'text-slate-400 hover:text-slate-900'}`}
                                    >
                                        <MoreVertical className="w-6 h-6 rotate-90" />
                                    </button>
                                </div>

                                {error && (
                                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-500 text-sm font-medium">
                                        <AlertCircle className="w-4 h-4" />
                                        {error}
                                    </div>
                                )}

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className={`text-xs font-bold uppercase tracking-widest pl-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Task Title</label>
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
                                        <label className={`text-xs font-bold uppercase tracking-widest pl-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Priority Level</label>
                                        <div className="flex gap-3">
                                            {['low', 'medium', 'high'].map(p => (
                                                <button
                                                    key={p}
                                                    onClick={() => setNewTask({ ...newTask, priority: p })}
                                                    className={`
                                                        flex-1 py-2 rounded-xl text-xs font-bold uppercase border transition-all
                                                        ${newTask.priority === p
                                                            ? 'bg-emerald-600/20 border-emerald-500 text-emerald-600 dark:text-emerald-400'
                                                            : isDark
                                                                ? 'bg-white/5 border-white/5 text-slate-500 hover:border-white/10'
                                                                : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300'}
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
                                        className={`flex-1 py-3 rounded-xl border font-bold uppercase tracking-widest text-xs transition-all ${isDark
                                                ? 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                                                : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                            }`}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={addTask}
                                        className="flex-1 py-3 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-500/20 font-bold uppercase tracking-widest text-xs transition-all"
                                    >
                                        Create Task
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

function TaskColumn({ title, count, tasks, updateStatus, deleteTask, isDark }) {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <h3 className={`text-sm font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{title}</h3>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${isDark ? 'bg-white/5 text-slate-500 border-white/5' : 'bg-slate-100 text-slate-500 border-slate-200'
                    }`}>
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
                        isDark={isDark}
                    />
                ))}
            </div>
        </div>
    );
}

function TaskCard({ task, onStatusChange, onDelete, isDark }) {
    const priorityColors = {
        high: 'text-red-500 bg-red-500/10',
        medium: 'text-yellow-500 bg-yellow-500/10',
        low: 'text-emerald-500 bg-emerald-500/10'
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <GlassCard className="p-4 group hover:border-emerald-500/30 transition-all duration-300">
                <div className="flex justify-between items-start mb-3">
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${priorityColors[task.priority]}`}>
                        {task.priority}
                    </span>
                    <div className="flex gap-2">
                        {task.status !== 'done' && (
                            <button
                                onClick={() => onStatusChange(task.status === 'todo' ? 'in-progress' : 'done')}
                                className={`p-1 rounded-md transition-colors ${isDark
                                        ? 'bg-white/5 text-slate-500 hover:text-emerald-500'
                                        : 'bg-slate-100 text-slate-400 hover:text-emerald-600'
                                    }`}
                            >
                                <CheckCircle2 className="w-4 h-4" />
                            </button>
                        )}
                        <button
                            onClick={onDelete}
                            className={`p-1 rounded-md transition-colors ${isDark
                                    ? 'bg-white/5 text-slate-500 hover:text-red-500'
                                    : 'bg-slate-100 text-slate-400 hover:text-red-600'
                                }`}
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <h4 className={`font-medium mb-4 transition-colors ${isDark
                        ? 'text-slate-200 group-hover:text-white'
                        : 'text-slate-700 group-hover:text-slate-900'
                    }`}>
                    {task.title}
                </h4>

                <div className={`flex items-center justify-between mt-auto pt-3 border-t ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
                    <div className={`flex items-center gap-1.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                        <Clock className="w-3.5 h-3.5" />
                        <span className="text-[10px]">{task.date}</span>
                    </div>
                    <Sparkles className="w-3.5 h-3.5 text-emerald-500 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                </div>
            </GlassCard>
        </motion.div>
    );
}
