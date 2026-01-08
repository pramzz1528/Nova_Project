import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    Bot,
    CheckSquare,
    Bell,
    Terminal,
    Settings as SettingsIcon,
    Menu,
    X,
    Cpu,
    Zap,
    User as UserIcon,
    ChevronDown,
    Activity,
    ShieldAlert,
    LogOut,
    Sun,
    Moon,
    Sparkles,
    Command
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useBrain } from '../context/BrainContext';

export default function MainLayout({ children }) {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const { activeBrain, setBrain, brains, systemHealth } = useBrain();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [showBrains, setShowBrains] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: Bot, label: 'AI Companion', path: '/companion' },
        { icon: CheckSquare, label: 'Tasks', path: '/tasks' },
        { icon: Bell, label: 'Reminders', path: '/reminders' },
        { icon: Command, label: 'Commands', path: '/commands' },
        { icon: Terminal, label: 'Code Assistant', path: '/skills' },
    ];

    return (
        <div className={`min-h-screen flex transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
            {/* Sidebar */}
            <motion.aside
                initial={false}
                animate={{ width: isSidebarOpen ? 280 : 80 }}
                className={`relative z-50 border-r border-white/5 bg-slate-950/40 backdrop-blur-xl flex flex-col`}
            >
                <div className="h-20 flex items-center px-6 border-b border-white/5">
                    <Link to="/companion" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-accent-cyan flex items-center justify-center shadow-lg shadow-primary-900/40 group-hover:scale-110 transition-transform">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        {isSidebarOpen && (
                            <span className="font-black text-2xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">NOVA</span>
                        )}
                    </Link>
                </div>

                <nav className="flex-1 py-8 px-4 space-y-2 overflow-y-auto custom-scrollbar">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 group relative ${location.pathname === item.path
                                    ? 'bg-primary-600/10 text-primary-500 shadow-inner border border-primary-500/20'
                                    : 'hover:bg-white/5 text-slate-500'
                                }`}
                        >
                            <item.icon className={`w-5 h-5 ${location.pathname === item.path ? 'text-primary-500' : 'group-hover:text-white'}`} />
                            {isSidebarOpen && <span className="font-bold text-sm tracking-wide uppercase">{item.label}</span>}
                            {location.pathname === item.path && (
                                <motion.div layoutId="activeNav" className="absolute left-0 w-1 h-6 bg-primary-600 rounded-r-full" />
                            )}
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/5">
                    <Link
                        to="/settings"
                        className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 ${location.pathname === '/settings' ? 'bg-primary-600/10 text-primary-500 border border-primary-500/20' : 'text-slate-500 hover:bg-white/5'
                            }`}
                    >
                        <SettingsIcon className="w-5 h-5" />
                        {isSidebarOpen && <span className="font-bold text-sm tracking-wide uppercase text-slate-400">Settings</span>}
                    </Link>
                </div>
            </motion.aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                <header className="h-20 border-b border-white/5 bg-slate-950/20 backdrop-blur-md flex items-center justify-between px-8 z-40">
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => navigate('/profile')}>
                            <div className="relative">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-cyan to-accent-violet p-[2px] animate-glow group-hover:scale-110 transition-transform duration-300">
                                    <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
                                        <UserIcon className="w-5 h-5 text-accent-cyan" />
                                    </div>
                                </div>
                                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-950" />
                            </div>
                            <div className="hidden sm:block">
                                <h2 className="font-semibold text-white group-hover:text-primary-500 transition-colors">Commander</h2>
                                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Neural Link Active</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Brain Selector */}
                        <div className="relative">
                            <button
                                onClick={() => setShowBrains(!showBrains)}
                                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:border-primary-500 transition-all duration-300"
                            >
                                <Cpu className="w-4 h-4" style={{ color: activeBrain?.color }} />
                                <span className="text-sm font-medium hidden md:block">{activeBrain?.name}</span>
                                <ChevronDown className={`w-4 h-4 transition-transform ${showBrains ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {showBrains && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute top-full right-0 mt-2 w-48 rounded-2xl bg-slate-900 border border-white/10 shadow-2xl p-2 z-50"
                                    >
                                        {Object.values(brains).map((brain) => (
                                            <button
                                                key={brain.id}
                                                onClick={() => {
                                                    setBrain(brain.id);
                                                    setShowBrains(false);
                                                }}
                                                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${activeBrain?.id === brain.id ? 'bg-primary-600/20 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                                    }`}
                                            >
                                                <Cpu className="w-4 h-4" style={{ color: brain.color }} />
                                                <span className="text-sm font-medium">{brain.name}</span>
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="w-[1px] h-6 bg-white/5 mx-2" />

                        <button onClick={toggleTheme} className="p-2.5 rounded-xl bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>

                        <button onClick={logout} className="p-2.5 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all">
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto custom-scrollbar relative">
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-600/5 blur-[120px] -z-10 rounded-full" />
                    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent-cyan/5 blur-[100px] -z-10 rounded-full" />
                    {children}
                </div>
            </main>
        </div>
    );
}
