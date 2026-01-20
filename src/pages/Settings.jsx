import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../components/ui/GlassCard';
import { AnimatedButton } from '../components/ui/AnimatedButton';
// import { storage } from '../utils/storage';
import { useBrain } from '../context/BrainContext';
import { useTheme } from '../context/ThemeContext';
import {
    Cpu,
    Bell,
    Shield,
    Globe,
    Save,
    Sparkles,
    CheckCircle2,
    Volume2,
    Zap,
    Layout,
    Moon,
    Sun
} from 'lucide-react';

export default function Settings() {
    const { systemHealth } = useBrain();
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === 'dark';
    const [saved, setSaved] = useState(false);
    const [settings, setSettings] = useState({
        autoExecute: true,
        notificationLevel: 'normal',
        privacyMode: 'balanced',
        aiCreativity: 70,
        voiceFeedback: false,
        themeIntensity: 'high'
    });

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="p-8 max-w-5xl mx-auto pb-40">
            <header className="mb-12">
                <div className="flex items-center gap-3 mb-4 text-emerald-500">
                    <Sparkles className="w-5 h-5" />
                    <span className="text-sm font-bold uppercase tracking-widest">Preferences</span>
                </div>
                <h1 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Workspace Customization</h1>
                <p className={`text-lg ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Personalize your interface and AI behavior for maximum productivity.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* AI Configuration */}
                <GlassCard className="space-y-6">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-500 font-bold">
                            <Cpu className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Brain Core</h2>
                            <p className="text-sm text-slate-500">Customize logic patterns</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <label className="block">
                            <span className={`text-sm mb-2 block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Reasoning Depth (Temperature)</span>
                            <input
                                type="range"
                                min="0" max="100"
                                value={settings.aiCreativity}
                                onChange={(e) => setSettings({ ...settings, aiCreativity: e.target.value })}
                                className={`w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-emerald-600 ${isDark ? 'bg-white/10' : 'bg-slate-200'}`}
                            />
                            <div className="flex justify-between text-[10px] text-slate-500 mt-1 uppercase">
                                <span>Precise</span>
                                <span>Balanced</span>
                            </div>
                        </label>

                        <SettingToggle
                            label="Voice Synthesis"
                            desc="Enable natural language responses"
                            enabled={settings.voiceFeedback}
                            onToggle={() => setSettings({ ...settings, voiceFeedback: !settings.voiceFeedback })}
                            isDark={isDark}
                        />

                        <SettingToggle
                            label="Auto-Execution"
                            desc="Allow AI to prepare draft actions"
                            enabled={settings.autoExecute}
                            onToggle={() => setSettings({ ...settings, autoExecute: !settings.autoExecute })}
                            isDark={isDark}
                        />
                    </div>
                </GlassCard>

                {/* Interface Settings */}
                <GlassCard className="space-y-6">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 rounded-xl bg-emerald-600/10 text-emerald-500 font-bold">
                            <Layout className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Interface</h2>
                            <p className="text-sm text-slate-500">Visual and alert preferences</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block px-1">Theme Preference</label>
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => theme === 'light' && toggleTheme()}
                                    className={`flex-1 p-3 rounded-xl border flex items-center justify-center gap-2 transition-all ${isDark ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400' : 'bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200'}`}
                                >
                                    <Moon className="w-4 h-4" />
                                    <span className="text-sm font-bold">Dark</span>
                                </button>
                                <button
                                    onClick={() => theme === 'dark' && toggleTheme()}
                                    className={`flex-1 p-3 rounded-xl border flex items-center justify-center gap-2 transition-all ${!isDark ? 'bg-emerald-600/10 border-emerald-500 text-emerald-600' : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'}`}
                                >
                                    <Sun className="w-4 h-4" />
                                    <span className="text-sm font-bold">Light</span>
                                </button>
                            </div>
                        </div>

                        <div className={`p-4 rounded-xl space-y-2 ${isDark ? 'bg-emerald-600/5 border border-emerald-500/10' : 'bg-emerald-50 border border-emerald-100'}`}>
                            <div className="flex items-center gap-2 text-emerald-500">
                                <Zap className="w-4 h-4" />
                                <span className="text-xs font-bold uppercase tracking-tight">System Status: Nominal</span>
                            </div>
                            <p className="text-[10px] text-slate-500">All neural links are maintaining optimal synchronization with the primary core.</p>
                        </div>
                    </div>
                </GlassCard>
            </div>

            <div className="fixed bottom-10 right-10 z-50">
                <AnimatedButton
                    onClick={handleSave}
                    className="flex items-center gap-2 px-8 py-4 shadow-2xl shadow-emerald-900/20"
                >
                    {saved ? (
                        <>
                            <CheckCircle2 className="w-5 h-5 text-emerald-200" />
                            Configuration Saved
                        </>
                    ) : (
                        <>
                            <Save className="w-5 h-5" />
                            Update Workspace
                        </>
                    )}
                </AnimatedButton>
            </div>
        </div>
    );
}

function SettingToggle({ label, desc, enabled, onToggle, isDark }) {
    return (
        <div className="flex items-center justify-between p-2">
            <div>
                <h4 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{label}</h4>
                <p className="text-[11px] text-slate-500">{desc}</p>
            </div>
            <button
                onClick={onToggle}
                className={`
                    relative w-10 h-5 rounded-full transition-colors duration-300
                    ${enabled ? 'bg-emerald-600' : isDark ? 'bg-white/10' : 'bg-slate-200'}
                `}
            >
                <div className={`
                    absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform duration-300
                    ${enabled ? 'translate-x-5' : 'translate-x-0'}
                `} />
            </button>
        </div>
    );
}
