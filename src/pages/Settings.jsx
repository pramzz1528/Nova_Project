import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../components/ui/GlassCard';
import { AnimatedButton } from '../components/ui/AnimatedButton';
import { storage } from '../utils/storage';
import { useBrain } from '../context/BrainContext';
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
    Layout
} from 'lucide-react';

export default function Settings() {
    const { systemHealth } = useBrain();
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
                <div className="flex items-center gap-3 mb-4 text-primary-500">
                    <Sparkles className="w-5 h-5" />
                    <span className="text-sm font-bold uppercase tracking-widest">Preferences</span>
                </div>
                <h1 className="text-4xl font-bold text-white mb-4">Workspace Customization</h1>
                <p className="text-slate-400 text-lg">
                    Personalize your interface and AI behavior for maximum productivity.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* AI Configuration */}
                <GlassCard className="space-y-6">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 rounded-xl bg-accent-cyan/10 text-accent-cyan font-bold">
                            <Cpu className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">Brain Core</h2>
                            <p className="text-sm text-slate-500">Customize logic patterns</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <label className="block">
                            <span className="text-sm text-slate-400 mb-2 block">Reasoning Depth (Temperature)</span>
                            <input
                                type="range"
                                min="0" max="100"
                                value={settings.aiCreativity}
                                onChange={(e) => setSettings({ ...settings, aiCreativity: e.target.value })}
                                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary-600"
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
                        />

                        <SettingToggle
                            label="Auto-Execution"
                            desc="Allow AI to prepare draft actions"
                            enabled={settings.autoExecute}
                            onToggle={() => setSettings({ ...settings, autoExecute: !settings.autoExecute })}
                        />
                    </div>
                </GlassCard>

                {/* Interface Settings */}
                <GlassCard className="space-y-6">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 rounded-xl bg-primary-600/10 text-primary-500 font-bold">
                            <Layout className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">Interface</h2>
                            <p className="text-sm text-slate-500">Visual and alert preferences</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block px-1">Glow Intensity</label>
                            <select
                                className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-3 text-sm text-white focus:ring-1 focus:ring-primary-500 outline-none appearance-none"
                                value={settings.themeIntensity}
                                onChange={(e) => setSettings({ ...settings, themeIntensity: e.target.value })}
                            >
                                <option value="low">Subtle</option>
                                <option value="medium">Balanced</option>
                                <option value="high">High Fidelity</option>
                            </select>
                        </div>

                        <div className="p-4 rounded-xl bg-primary-600/5 border border-primary-500/10 space-y-2">
                            <div className="flex items-center gap-2 text-primary-400">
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
                    className="flex items-center gap-2 px-8 py-4 shadow-2xl shadow-primary-900/50"
                >
                    {saved ? (
                        <>
                            <CheckCircle2 className="w-5 h-5 text-accent-cyan" />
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

function SettingToggle({ label, desc, enabled, onToggle }) {
    return (
        <div className="flex items-center justify-between p-2">
            <div>
                <h4 className="text-sm font-semibold text-white">{label}</h4>
                <p className="text-[11px] text-slate-500">{desc}</p>
            </div>
            <button
                onClick={onToggle}
                className={`
                    relative w-10 h-5 rounded-full transition-colors duration-300
                    ${enabled ? 'bg-primary-600' : 'bg-white/10'}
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
