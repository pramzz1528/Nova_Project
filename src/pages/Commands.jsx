import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Terminal,
    ChevronRight,
    Command,
    Zap,
    History,
    Trash2,
    Play,
    Info,
    AlertCircle
} from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';

const COMMANDS = {
    'help': 'Display all available commands.',
    'status': 'Check NOVA system and brain status.',
    'clear': 'Clear the terminal history.',
    'task --new': 'Create a new quick task.',
    'analyze --code': 'Run AI deep-code analysis.',
    'reset --all': 'Reset all local workspace data.'
};

export default function Commands() {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState([
        { type: 'system', text: 'NOVA Command Terminal [Version 1.0.4]' },
        { type: 'system', text: 'Type "help" to see available commands.' }
    ]);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [history]);

    const handleCommand = (e) => {
        if (e.key !== 'Enter' || !input.trim()) return;

        const cmd = input.trim().toLowerCase();
        const newHistory = [...history, { type: 'user', text: input }];

        // Execute command logic
        if (cmd === 'help') {
            Object.entries(COMMANDS).forEach(([name, desc]) => {
                newHistory.push({ type: 'res', text: `${name.padEnd(15)} - ${desc}` });
            });
        } else if (cmd === 'clear') {
            setHistory([{ type: 'system', text: 'Terminal cleared.' }]);
            setInput('');
            return;
        } else if (cmd === 'status') {
            newHistory.push({ type: 'res', text: 'System: HEALTHY' });
            newHistory.push({ type: 'res', text: 'Brain Core: SYNCED (GPT-4o)' });
            newHistory.push({ type: 'res', text: 'Uptime: 102:45:12' });
        } else {
            newHistory.push({ type: 'error', text: `Command not found: ${cmd}` });
        }

        setHistory(newHistory);
        setInput('');
    };

    return (
        <div className="p-8 max-w-5xl mx-auto h-[calc(100vh-80px)] flex flex-col">
            <header className="mb-8 shrink-0">
                <div className="flex items-center gap-3 text-accent-cyan mb-2">
                    <Command className="w-5 h-5" />
                    <span className="text-sm font-bold uppercase tracking-widest text-shadow-glow">System Core</span>
                </div>
                <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Command Control</h1>
                <p className="text-slate-500 text-sm">Direct interface for system triggers and advanced AI operations.</p>
            </header>

            <GlassCard className="flex-1 bg-slate-950/40 border-white/5 overflow-hidden flex flex-col font-mono text-sm">
                {/* Terminal Header */}
                <div className="h-10 bg-white/5 border-b border-white/5 flex items-center justify-between px-4 shrink-0">
                    <div className="flex gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
                    </div>
                    <div className="flex items-center gap-4 text-[10px] text-slate-500 uppercase tracking-widest font-bold">
                        <span className="flex items-center gap-1.5"><Zap className="w-3 h-3" /> Execute</span>
                        <span className="flex items-center gap-1.5"><History className="w-3 h-3" /> History</span>
                    </div>
                </div>

                {/* Terminal Content */}
                <div
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto p-6 scroll-smooth custom-scrollbar"
                >
                    <div className="space-y-2">
                        {history.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -5 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={`
                                    flex gap-3 leading-relaxed
                                    ${item.type === 'user' ? 'text-white' : ''}
                                    ${item.type === 'system' ? 'text-primary-500' : ''}
                                    ${item.type === 'res' ? 'text-slate-400' : ''}
                                    ${item.type === 'error' ? 'text-red-400' : ''}
                                `}
                            >
                                {item.type === 'user' && <ChevronRight className="w-4 h-4 mt-0.5 shrink-0 text-primary-500" />}
                                <span className="whitespace-pre-wrap">{item.text}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white/5 border-t border-white/5 shrink-0">
                    <div className="flex items-center gap-3">
                        <ChevronRight className="w-5 h-5 text-primary-500" />
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleCommand}
                            className="flex-1 bg-transparent border-none outline-none text-white placeholder-slate-700"
                            placeholder="Type command here..."
                            autoFocus
                        />
                    </div>
                </div>
            </GlassCard>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <QuickTile icon={<History className="w-4 h-4" />} title="Clear Session" command="clear" />
                <QuickTile icon={<Play className="w-4 h-4" />} title="System Status" command="status" />
                <QuickTile icon={<Info className="w-4 h-4" />} title="Available Docs" command="help" />
            </div>
        </div>
    );
}

function QuickTile({ icon, title, command }) {
    return (
        <GlassCard className="p-4 flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-all group">
            <div className="p-2 rounded-lg bg-white/5 text-slate-500 group-hover:text-primary-500 transition-colors">
                {icon}
            </div>
            <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">{title}</h4>
                <p className="text-[10px] text-slate-500 font-mono">/{command}</p>
            </div>
        </GlassCard>
    );
}
