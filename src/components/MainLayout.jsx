// import { useState, useEffect } from 'react';
// import { useNavigate, useLocation, Link } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//     LayoutDashboard,
//     Bot,
//     CheckSquare,
//     Bell,
//     Terminal,
//     Settings as SettingsIcon,
//     Menu,
//     X,
//     Cpu,
//     Zap,
//     User as UserIcon,
//     ChevronDown,
//     Activity,
//     ShieldAlert,
//     LogOut,
//     Sun,
//     Moon,
//     Sparkles
// } from 'lucide-react';
// import { useAuth } from '../context/AuthContext';
// import { useTheme } from '../context/ThemeContext';
// import { useBrain } from '../context/BrainContext';

// export default function MainLayout({ children }) {
//     const { user, logout } = useAuth();
//     const { theme, toggleTheme } = useTheme();
//     const { activeBrain, setBrain, brains, systemHealth } = useBrain();
//     const [isSidebarOpen, setIsSidebarOpen] = useState(true);
//     const [showBrains, setShowBrains] = useState(false);
//     const navigate = useNavigate();
//     const location = useLocation();

//     const handleLogout = () => {
//         logout();
//         navigate('/auth');
//     };

//     const menuItems = [
//         { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
//         { icon: Bot, label: 'AI Companion', path: '/companion' },
//         { icon: CheckSquare, label: 'Tasks', path: '/tasks' },
//         { icon: Bell, label: 'Reminders', path: '/reminders' },
//         { icon: Terminal, label: 'Code Assistant', path: '/skills' },
//     ];

//     return (
//         <div className={`min-h-screen flex transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
//             {/* Sidebar */}
//             <motion.aside
//                 initial={false}
//                 animate={{ width: isSidebarOpen ? 280 : 80 }}
//                 className={`relative z-50 border-r border-white/5 flex flex-col transition-all duration-300 ${theme === 'dark' ? 'bg-gradient-to-br from-slate-950 to-slate-900' : 'bg-gradient-to-br from-white to-slate-100'} ${isSidebarOpen ? 'w-72 sm:w-80' : 'w-20 sm:w-24'}`}
//             >
//                 <div className={`h-20 flex items-center px-6 border-b ${theme === 'dark' ? 'border-white/10' : 'border-slate-300'}`}>
//                     <button
//                         onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//                         className={`absolute right-4 top-1/2 -translate-y-1/2 ${theme === 'dark' ? 'text-slate-500 hover:text-white' : 'text-slate-600 hover:text-slate-800'} transition-colors`}
//                     >
//                         {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
//                     </button>
//                     <Link to="/companion" className="flex items-center gap-3 group">
//                         <div className={`w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-accent-cyan flex items-center justify-center shadow-lg ${theme === 'dark' ? 'shadow-primary-900/40' : 'shadow-slate-300/40'} group-hover:scale-110 transition-transform`}>
//                             <Sparkles className="w-6 h-6 text-white" />
//                         </div>
//                         {isSidebarOpen && (
//                             <span className={`font-black text-2xl tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-700'}`}>NOVA</span>
//                         )}
//                     </Link>
//                 </div>

//                 <nav className="flex-1 py-8 px-4 space-y-2 overflow-y-auto custom-scrollbar">
//                     {menuItems.map((item) => (
//                         <Link
//                             key={item.path}
//                             to={item.path}
//                             className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 group relative ${location.pathname === item.path
//                                 ? `${theme === 'dark' ? 'bg-primary-600/10 text-primary-500 shadow-inner border border-primary-500/20' : 'bg-blue-500/10 text-blue-500 shadow-inner border border-blue-500/20'}`
//                                 : `${theme === 'dark' ? 'hover:bg-white/5 text-slate-500' : 'hover:bg-slate-200 text-slate-600'}`
//                                 }`}
//                         >
//                             <item.icon className={`w-5 h-5 ${location.pathname === item.path ? `${theme === 'dark' ? 'text-primary-500' : 'text-blue-500'}` : `${theme === 'dark' ? 'group-hover:text-white' : 'group-hover:text-slate-800'}`}`} />
//                             {isSidebarOpen && <span className={`font-bold text-sm tracking-wide uppercase ${theme === 'dark' ? 'text-white' : 'text-slate-700'}`}>{item.label}</span>}
//                             {location.pathname === item.path && (
//                                 <motion.div layoutId="activeNav" className={`absolute left-0 w-1 h-6 ${theme === 'dark' ? 'bg-primary-600' : 'bg-blue-500'} rounded-r-full`} />
//                             )}
//                         </Link>
//                     ))}
//                 </nav>

//                 <div className={`p-4 border-t ${theme === 'dark' ? 'border-white/10' : 'border-slate-300'}`}>
//                     <Link
//                         to="/settings"
//                         className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 ${location.pathname === '/settings' ? `${theme === 'dark' ? 'bg-primary-600/10 text-primary-500 border border-primary-500/20' : 'bg-blue-500/10 text-blue-500 border border-blue-500/20'}` : `${theme === 'dark' ? 'text-slate-500 hover:bg-white/5' : 'text-slate-600 hover:bg-slate-200'}`}`}
//                     >
//                         <SettingsIcon className="w-5 h-5" />
//                         {isSidebarOpen && <span className={`font-bold text-sm tracking-wide uppercase ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>Settings</span>}
//                     </Link>
//                 </div>
//             </motion.aside>

//             {/* Main Content */}
//             <main className="flex-1 flex flex-col h-screen overflow-hidden">
//                 <header className={`h-20 border-b flex items-center justify-between px-4 sm:px-8 transition-colors duration-300 ${theme === 'dark' ? 'bg-slate-950 border-white/10 text-white' : 'bg-white border-slate-300 text-slate-900'}`}>
//                     <div className="flex items-center gap-6">
//                         <div className="flex items-center gap-4 cursor-pointer group" onClick={() => navigate('/profile')}>
//                             <div className="relative">
//                                 <div className={`w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 p-[2px] animate-glow group-hover:scale-110 transition-transform duration-300 ${theme === 'dark' ? 'shadow-primary-900/40' : 'shadow-slate-300/40'}`}>
//                                     <div className={`w-full h-full rounded-full ${theme === 'dark' ? 'bg-slate-950' : 'bg-white'} flex items-center justify-center overflow-hidden`}>
//                                         {user?.avatarUrl ? (
//                                             <img src={user.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
//                                         ) : (
//                                             <UserIcon className={`w-5 h-5 ${theme === 'dark' ? 'text-cyan-500' : 'text-blue-500'}`} />
//                                         )}
//                                     </div>
//                                 </div>
//                                 <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 ${theme === 'dark' ? 'border-slate-950' : 'border-white'}`} />
//                             </div>
//                             <div className="hidden sm:block">
//                                 <h2 className={`font-semibold group-hover:text-primary-500 transition-colors ${theme === 'dark' ? 'text-white' : 'text-slate-700'}`}>{user?.name || 'Commander'}</h2>
//                                 <p className={`text-[10px] uppercase tracking-widest font-bold ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>{user ? 'Neural Link Active' : 'Offline'}</p>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="flex items-center gap-4">
//                         {/* Brain Selector */}
//                         <div className="relative">
//                             <button
//                                 onClick={() => setShowBrains(!showBrains)}
//                                 className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all duration-300 ${theme === 'dark' ? 'bg-slate-900 border-white/10 text-slate-300 hover:border-primary-500' : 'bg-slate-200 border-slate-300 text-slate-600 hover:border-blue-500'}`}
//                             >
//                                 <Cpu className="w-4 h-4" style={{ color: activeBrain?.color }} />
//                                 <span className="text-sm font-medium hidden md:block">{activeBrain?.name}</span>
//                                 <ChevronDown className={`w-4 h-4 transition-transform ${showBrains ? 'rotate-180' : ''}`} />
//                             </button>

//                             <AnimatePresence>
//                                 {showBrains && (
//                                     <motion.div
//                                         initial={{ opacity: 0, y: 10 }}
//                                         animate={{ opacity: 1, y: 0 }}
//                                         exit={{ opacity: 0, y: 10 }}
//                                         className={`absolute top-full right-0 mt-2 w-48 rounded-2xl border shadow-2xl p-2 z-50 ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-300'}`}
//                                     >
//                                         {Object.values(brains).map((brain) => (
//                                             <button
//                                                 key={brain.id}
//                                                 onClick={() => {
//                                                     setBrain(brain.id);
//                                                     setShowBrains(false);
//                                                 }}
//                                                 className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${activeBrain?.id === brain.id ? 'bg-primary-600/20 text-white' : `${theme === 'dark' ? 'text-slate-400 hover:bg-white/5 hover:text-white' : 'text-slate-600 hover:bg-slate-200 hover:text-slate-700'}`}`}
//                                             >
//                                                 <Cpu className="w-4 h-4" style={{ color: brain.color }} />
//                                                 <span className="text-sm font-medium">{brain.name}</span>
//                                             </button>
//                                         ))}
//                                     </motion.div>
//                                 )}
//                             </AnimatePresence>
//                         </div>

//                         <div className={`w-[1px] h-6 mx-2 ${theme === 'dark' ? 'bg-white/5' : 'bg-slate-300'}`} />

//                         <button onClick={toggleTheme} className={`p-2.5 rounded-xl transition-all ${theme === 'dark' ? 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10' : 'bg-slate-200 text-slate-600 hover:text-slate-700 hover:bg-slate-300'}`}>
//                             {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
//                         </button>

//                         <button onClick={handleLogout} className="p-2.5 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all">
//                             <LogOut className="w-5 h-5" />
//                         </button>
//                     </div>
//                 </header>

//                 <div className="flex-1 overflow-y-auto custom-scrollbar relative">
//                     {/* Background decoration */}
//                     <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] -z-10 rounded-full" />
//                     <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-cyan-500/5 blur-[100px] -z-10 rounded-full" />
//                     {children}
//                 </div>
//             </main>
//         </div>
//     );
// }





import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Bot,
  Terminal,
  Menu,
  X,
  Cpu,
  User as UserIcon,
  LogOut,
  Sun,
  Moon,
  Sparkles,
  Zap,
  Shield,
  Briefcase
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useBrain } from '../context/BrainContext';

export default function MainLayout({ children }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { activeBrain, setBrain, brains } = useBrain();

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showBrains, setShowBrains] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Bot, label: 'AI Companion', path: '/companion' },
    { icon: Terminal, label: 'Code Assistant', path: '/skills' },
    { icon: Shield, label: 'Code Review', path: '/code-review' },
    { icon: Briefcase, label: 'Project Planner', path: '/project-planner' },
  ];

  return (
    <div className={`min-h-screen flex transition-colors duration-300 ${theme === 'dark' ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>

      {/* SIDEBAR */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className={`relative z-50 flex flex-col border-r transition-all duration-300 
          ${theme === 'dark' ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}
      >
        {/* LOGO */}
        <div className={`h-20 flex items-center px-6 border-b ${theme === 'dark' ? 'border-slate-800' : 'border-slate-200'}`}>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className={`absolute right-4 top-1/2 -translate-y-1/2 ${theme === 'dark' ? 'text-slate-500 hover:text-white' : 'text-slate-600 hover:text-slate-900'} transition-colors`}
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <Link to="/companion" className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded flex items-center justify-center ${theme === 'dark' ? 'bg-white' : 'bg-slate-900'}`}>
              <Terminal className={`w-4 h-4 ${theme === 'dark' ? 'text-slate-900' : 'text-white'}`} />
            </div>
            {isSidebarOpen && <span className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>NOVA</span>}
          </Link>
        </div>

        {/* MENU */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto custom-scrollbar">
          {menuItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all
                ${location.pathname === item.path
                  ? 'bg-primary-500/10 text-primary-500' // Emerald
                  : theme === 'dark'
                    ? 'text-slate-500 hover:bg-slate-900 hover:text-white'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                }
              `}
            >
              <item.icon size={18} />
              {isSidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* BOTTOM */}
        <div className={`p-4 border-t ${theme === 'dark' ? 'border-slate-800' : 'border-slate-200'}`}>
        </div>
      </motion.aside>

      {/* MAIN CONTENT WRAPPER */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">

        {/* HEADER */}
        <header className={`h-20 border-b flex items-center justify-between px-8 transition-colors duration-300 
          ${theme === 'dark' ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>

          {/* USER INFO */}
          <div className="flex items-center gap-3" onClick={() => navigate('/profile')}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center overflow-hidden border ${theme === 'dark' ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-100'}`}>
              {user?.avatarUrl ? (
                <img src={user.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <UserIcon size={20} className="text-slate-400" />
              )}
            </div>
            <div>
              <h2 className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{user?.name || 'John Doe'}</h2>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-3">

            {/* GROQ BADGE */}
            <div className={`px-3 py-1 text-xs rounded-full flex items-center gap-1.5 border
              ${theme === 'dark'
                ? 'text-emerald-400 bg-emerald-950/50 border-emerald-900'
                : 'text-emerald-700 bg-emerald-50 border-emerald-200'}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${theme === 'dark' ? 'bg-emerald-400' : 'bg-emerald-600'}`}></span>
              GROQ ACTIVE
            </div>

            {/* THEME TOGGLE */}
            <button
              onClick={toggleTheme}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors
                ${theme === 'dark' ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* LOGOUT */}
            <button
              onClick={handleLogout}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors
                ${theme === 'dark' ? 'hover:bg-red-500/10 hover:text-red-400 text-slate-400' : 'hover:bg-red-50 hover:text-red-600 text-slate-600'}`}
            >
              <LogOut size={18} />
            </button>

          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>

      </main>
    </div>
  );
}
