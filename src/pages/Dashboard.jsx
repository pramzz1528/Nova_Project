import { useState, useEffect } from 'react';
import {
  Brain,
  TrendingUp,
  Code,
  Activity,
  Terminal,
  Database,
  BarChart3,
  Zap,
  Cpu,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Settings
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { storage } from '../utils/storage';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  // Stats Logic
  const [stats, setStats] = useState({
    tasks: { todo: 0, done: 0 },
    reminders: 0,
    systemStatus: 'Optimal'
  });

  useEffect(() => {
    const tasks = storage.get('nova_tasks', []);
    const reminders = storage.get('nova_reminders', []);
    const validTasks = Array.isArray(tasks) ? tasks : [];
    const validReminders = Array.isArray(reminders) ? reminders : [];

    setStats({
      tasks: {
        todo: validTasks.filter(t => t.status === 'todo').length,
        done: validTasks.filter(t => t.status === 'done').length
      },
      reminders: validReminders.filter(r => !r.completed).length,
      systemStatus: 'Optimal'
    });
  }, []);

  // Animated Metrics
  const [metrics, setMetrics] = useState({
    processing: 87,
    memory: 62,
    network: 41
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        processing: Math.min(99, Math.max(20, prev.processing + (Math.random() > 0.5 ? 2 : -2))),
        memory: Math.min(95, Math.max(30, prev.memory + (Math.random() > 0.5 ? 1 : -1))),
        network: Math.min(100, Math.max(10, prev.network + (Math.floor(Math.random() * 10) - 5)))
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Tech Quotes Logic
  const quotes = [
    { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
    { text: "Programs must be written for people to read, and only incidentally for machines to execute.", author: "Harold Abelson" },
    { text: "Truth can only be found in one place: the code.", author: "Robert C. Martin" },
    { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
    { text: "Experience is the name everyone gives to their mistakes.", author: "Oscar Wilde" },
    { text: "Java is to JavaScript what car is to Carpet.", author: "Chris Heilmann" },
    { text: "Knowledge is power.", author: "Francis Bacon" },
    { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" }
  ];

  const [currentQuote, setCurrentQuote] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 5000); // Change every 5 seconds
    return () => clearInterval(timer);
  }, []);

  const isDark = theme === 'dark';

  // Animation Variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-10">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ${isDark ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}`}>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            System Operational
          </div>
          <h1 className={`text-4xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Welcome Back, {user?.name || 'Commander'}
          </h1>
          <p className={`mt-2 text-lg ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Neural interface active. Ready for instructions.
          </p>
        </div>

        <div className={`flex items-center gap-4 px-6 py-3 rounded-2xl border backdrop-blur-sm ${isDark ? 'bg-slate-900/50 border-white/10' : 'bg-white/80 border-slate-200 shadow-sm'}`}>
          <div>
            <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">Active Model</div>
            <div className={`font-mono font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>GROQ-L3-70B</div>
          </div>
          <div className={`h-8 w-px ${isDark ? 'bg-white/10' : 'bg-slate-200'}`} />
          <div>
            <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">Latency</div>
            <div className={`font-mono font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>12ms</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Main AI Interaction Card */}
        <motion.div variants={item} className={`lg:col-span-2 relative overflow-hidden rounded-3xl border p-8 group ${isDark ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 border-white/10' : 'bg-white border-slate-200 shadow-xl'}`}>
          <div className={`absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity duration-700 ${isDark ? 'text-emerald-500' : 'text-emerald-900'}`}>
            <Brain size={200} />
          </div>

          <div className="relative z-10">
            <div className={`inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-lg ${isDark ? 'bg-white/5 text-white' : 'bg-slate-100 text-slate-900'}`}>
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold uppercase tracking-wider">Core Module</span>
            </div>

            <h2 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Interactive AI Assistant</h2>
            <p className={`max-w-lg text-lg mb-8 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Access advanced reasoning, code optimization, and creative problem solving through the neural interface.
            </p>

            <button
              onClick={() => navigate('/companion')}
              className={`flex items-center gap-3 px-8 py-4 rounded-xl font-bold transition-all active:scale-95 shadow-lg group
                  ${isDark
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-500/20'
                  : 'bg-slate-900 hover:bg-slate-800 text-white shadow-slate-900/20'}`}
            >
              <Zap className="w-5 h-5 fill-current" />
              Launch Interface
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>

        {/* System Metrics Card */}
        <motion.div variants={item} className={`rounded-3xl border p-8 flex flex-col justify-between ${isDark ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-xl'}`}>
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className={`p-3 rounded-xl ${isDark ? 'bg-emerald-500/10 text-emerald-500' : 'bg-emerald-100 text-emerald-700'}`}>
                <Activity className="w-6 h-6" />
              </div>
              <h3 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>System Status</h3>
            </div>

            <div className="space-y-6">
              {[
                { label: 'Neural Processing', value: metrics.processing },
                { label: 'Memory Allocation', value: metrics.memory },
                { label: 'Network Uplink', value: metrics.network }
              ].map((metric, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-2 text-slate-500">
                    <span>{metric.label}</span>
                    <span>{metric.value}%</span>
                  </div>
                  <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${metric.value}%` }}
                      transition={{ type: "spring", stiffness: 50 }}
                      className={`h-full rounded-full ${isDark ? 'bg-emerald-500' : 'bg-slate-900'}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`mt-8 pt-6 border-t ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Diagnostic</span>
              <span className={`text-sm font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>ALL SYSTEMS NOMINAL</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Quick Actions Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {[
          { title: 'Code Assistant', icon: Code, path: '/skills', color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { title: 'Project Planner', icon: Database, path: '/project-planner', color: 'text-purple-500', bg: 'bg-purple-500/10' },
          { title: 'Code Review', icon: ShieldCheck, path: '/code-review', color: 'text-amber-500', bg: 'bg-amber-500/10' },
        ].map((action, i) => (
          <motion.div
            key={i}
            variants={item}
            onClick={() => navigate(action.path)}
            className={`p-6 rounded-2xl border cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg group ${isDark ? 'bg-slate-900 border-white/5 hover:border-emerald-500/30' : 'bg-white border-slate-200 shadow-sm hover:border-emerald-500/30'}`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${isDark ? action.bg : 'bg-slate-50'} ${action.color}`}>
              <action.icon className="w-6 h-6" />
            </div>
            <h3 className={`font-bold mb-1 ${isDark ? 'text-slate-200 group-hover:text-white' : 'text-slate-700 group-hover:text-slate-900'}`}>{action.title}</h3>
            <p className="text-xs text-slate-500 font-medium">Launch Module</p>
          </motion.div>
        ))}

        {/* Tech Quotes Widget */}
        <motion.div
          variants={item}
          className={`p-6 rounded-2xl border flex flex-col justify-between relative overflow-hidden ${isDark ? 'bg-gradient-to-br from-rose-500/10 to-purple-500/10 border-white/5' : 'bg-slate-50 border-slate-200'}`}
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <sup className="text-4xl font-serif text-rose-500">"</sup>
          </div>

          <div className="relative z-10 h-full flex flex-col justify-center min-h-[100px]">
            <AnimatePresence mode='wait'>
              <motion.div
                key={currentQuote}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-3"
              >
                <p className={`text-sm font-medium italic leading-relaxed line-clamp-3 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  "{quotes[currentQuote].text}"
                </p>
                <p className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-rose-400' : 'text-rose-500'}`}>
                  — {quotes[currentQuote].author}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress Bar for Quote */}
          <div className="absolute bottom-0 left-0 h-1 bg-rose-500/20 w-full">
            <motion.div
              key={currentQuote} // Reset animation on new quote
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 5, ease: "linear" }}
              className="h-full bg-rose-500"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
