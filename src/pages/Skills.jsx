import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    Code,
    Terminal,
    Zap,
    Wand2,
    Copy,
    Check,
    Play,
    History,
    Sparkles,
    Bug,
    Layout,
    Settings as SettingsIcon,
    ShieldAlert
} from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { aiService } from '../services/aiService';
import { GlassCard } from '../components/ui/GlassCard';
import { AnimatedButton } from '../components/ui/AnimatedButton';
import { useBrain } from '../context/BrainContext';

export default function CodeAssistant() {
    const navigate = useNavigate();
    const { systemHealth } = useBrain();
    const [prompt, setPrompt] = useState('');
    const [code, setCode] = useState('// Your code will appear here...');
    const [explanation, setExplanation] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleGenerate = async (type = 'generic') => {
        if (!prompt && type === 'generic') return;
        setIsGenerating(true);

        try {
            const result = await aiService.generateCode(type === 'generic' ? prompt : code, 'javascript', type);
            setCode(result.code);
            setExplanation(result.explanation || "Analysis complete.");
            if (type === 'generic') setPrompt('');
        } catch (error) {
            console.warn("[CodeAssistant] Using internal logic core.");
        } finally {
            setIsGenerating(false);
        }
    };

    const copyCode = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-80px)] overflow-hidden">
            {/* Toolbar */}
            <div className="h-14 border-b border-white/5 bg-slate-950/20 backdrop-blur-sm flex items-center justify-between px-6 shrink-0">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-primary-600/20 text-primary-400 text-xs font-bold uppercase tracking-wider">
                        <Terminal className="w-3.5 h-3.5" />
                        Code Assistant
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 mr-2">
                        <AnimatedButton variant="secondary" size="sm" className="h-8 px-3 flex items-center gap-2 border-white/5 hover:bg-white/5" onClick={() => handleGenerate('optimize')}>
                            <Zap className="w-3 h-3 text-yellow-500" />
                            <span className="text-[10px]">Optimize</span>
                        </AnimatedButton>
                        <AnimatedButton variant="secondary" size="sm" className="h-8 px-3 flex items-center gap-2 border-white/5 hover:bg-white/5" onClick={() => handleGenerate('debug')}>
                            <Bug className="w-3 h-3 text-accent-cyan" />
                            <span className="text-[10px]">Fix Bugs</span>
                        </AnimatedButton>
                    </div>
                    <div className="w-[1px] h-6 bg-white/5 mx-2" />
                    <button onClick={() => navigate('/settings')} className="p-2 rounded-lg hover:bg-white/5 text-slate-500 transition-all">
                        <SettingsIcon className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <main className="flex-1 flex overflow-hidden">
                {/* Editor */}
                <div className="flex-1 flex flex-col bg-slate-950/40 overflow-hidden border-r border-white/5">
                    <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/5 shrink-0">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2">Output Stream</span>
                        <button onClick={copyCode} className="p-1.5 rounded-md hover:bg-white/5 text-slate-500 hover:text-white transition-all">
                            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                        </button>
                    </div>
                    <div className="flex-1 overflow-auto custom-scrollbar bg-slate-950 p-4">
                        <SyntaxHighlighter
                            language="javascript"
                            style={atomDark}
                            customStyle={{ background: 'transparent', padding: 0, margin: 0, fontSize: '0.8rem' }}
                        >
                            {code}
                        </SyntaxHighlighter>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="w-80 flex flex-col bg-slate-900/20 backdrop-blur-md overflow-hidden shrink-0">
                    <div className="p-4 flex-1 overflow-y-auto space-y-6 custom-scrollbar">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Logic Stream</h3>
                            <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-400 leading-relaxed italic">
                                {explanation || "Awaiting code generation for logic analysis..."}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">System Insights</h3>
                            <div className="p-3 rounded-xl bg-primary-600/5 border border-primary-500/10 text-[10px] text-primary-400 leading-relaxed font-medium">
                                <Sparkles className="w-3 h-3 mb-2" />
                                <p>Integrated logic active. System performance is maintaining optimal efficiency.</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-slate-950/50 border-t border-white/5">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-primary-600/10 blur-xl group-focus-within:bg-primary-600/20 transition-all rounded-xl" />
                            <textarea
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="Describe the code you want..."
                                className="relative w-full h-32 bg-slate-900/80 border border-white/10 rounded-xl p-3 text-xs text-white placeholder:text-slate-600 focus:border-primary-500/50 transition-all outline-none resize-none"
                            />
                        </div>
                        <AnimatedButton
                            onClick={() => handleGenerate('generic')}
                            disabled={!prompt || isGenerating}
                            className="w-full mt-3 h-10 flex items-center justify-center gap-2 shadow-lg shadow-primary-900/40"
                        >
                            {isGenerating ? (
                                <>
                                    <div className="w-3 h-3 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                    <span className="text-[10px]">Processing...</span>
                                </>
                            ) : (
                                <>
                                    <Wand2 className="w-4 h-4" />
                                    <span className="text-[10px]">Synthesize Code</span>
                                </>
                            )}
                        </AnimatedButton>
                    </div>
                </div>
            </main>
        </div>
    );
}
