import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { GlassCard } from '../components/ui/GlassCard';
import { AnimatedButton } from '../components/ui/AnimatedButton';
import { GlassInput } from '../components/ui/GlassInput';
import {
    User,
    Mail,
    Briefcase,
    Camera,
    Save,
    CheckCircle2,
    AlertCircle,
    UserCircle
} from 'lucide-react';

export default function Profile() {
    const { user, updateUser } = useAuth(); // Assuming updateUser will be added to AuthContext
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        profession: user?.profession || '',
        bio: user?.bio || 'Passionate about AI and productivity.'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (error) setError('');
    };

    const validateForm = () => {
        if (!formData.name.trim()) return "Name cannot be empty";
        if (!formData.email.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/)) return "Invalid email format";
        if (!formData.profession) return "Please select a profession";
        return null;
    };

    const handleSave = async () => {
        const validationError = validateForm();
        if (validationError) {
            setError(validationError);
            return;
        }

        try {
            // Simulate update
            await new Promise(r => setTimeout(r, 1000));
            // if (updateUser) await updateUser(formData); 

            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        } catch (err) {
            setError('Failed to update profile. Please try again.');
        }
    };

    return (
        <div className="p-8 max-w-4xl mx-auto pb-20">
            <header className="mb-12">
                <h1 className="text-4xl font-bold text-white mb-4">Your Profile</h1>
                <p className="text-slate-400 text-lg">
                    Manage your identity and how NOVA perceives you.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Avatar Section */}
                <GlassCard className="lg:col-span-1 flex flex-col items-center justify-center p-8 space-y-6">
                    <div className="relative group">
                        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-600 to-accent-cyan p-1 shadow-2xl shadow-primary-900/40">
                            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
                                <UserCircle className="w-20 h-20 text-slate-700" />
                            </div>
                        </div>
                        <button className="absolute bottom-1 right-1 p-2 rounded-full bg-white text-slate-900 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <Camera className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="text-center">
                        <h2 className="text-xl font-bold text-white uppercase tracking-tight">{formData.name || 'Anonymous User'}</h2>
                        <p className="text-sm text-primary-500 font-medium uppercase tracking-widest mt-1">{formData.profession || 'Level 1 User'}</p>
                    </div>

                    <div className="w-full pt-6 border-t border-white/5 space-y-4">
                        <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-500 uppercase tracking-wider">Account Status</span>
                            <span className="text-green-500 font-bold uppercase">Verified</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-500 uppercase tracking-wider">Member Since</span>
                            <span className="text-slate-300">Jan 2024</span>
                        </div>
                    </div>
                </GlassCard>

                {/* Info Section */}
                <GlassCard className="lg:col-span-2 space-y-6">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 rounded-xl bg-primary-600/10 text-primary-500">
                            <User className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">Basic Information</h2>
                            <p className="text-sm text-slate-500">Update your primary account details</p>
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400 text-sm"
                            >
                                <AlertCircle className="w-4 h-4" />
                                <span className="font-medium tracking-tight whitespace-pre-wrap">{error}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <GlassInput
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="e.g. John Doe"
                                    className="pl-12 py-3"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <GlassInput
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="e.g. john@example.com"
                                    className="pl-12 py-3"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Profession</label>
                            <div className="relative">
                                <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <select
                                    name="profession"
                                    value={formData.profession}
                                    onChange={handleChange}
                                    className="glass-input w-full pl-12 appearance-none text-slate-200 py-3 rounded-xl border border-white/10 bg-white/5 focus:ring-2 focus:ring-primary-500/50 outline-none transition-all"
                                >
                                    <option value="" disabled>Select Profession</option>
                                    <option value="it">IT Professional</option>
                                    <option value="student">Student</option>
                                    <option value="manager">HR / Manager</option>
                                    <option value="freelancer">Freelancer</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Short Bio</label>
                        <textarea
                            name="bio"
                            value={formData.bio}
                            onChange={handleChange}
                            rows="4"
                            className="glass-input w-full p-4 rounded-xl border border-white/10 bg-white/5 text-slate-200 placeholder-slate-600 focus:ring-2 focus:ring-primary-500/50 outline-none transition-all resize-none"
                            placeholder="Tell NOVA a bit about yourself..."
                        />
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
                            Profile Updated
                        </>
                    ) : (
                        <>
                            <Save className="w-5 h-5" />
                            Save Changes
                        </>
                    )}
                </AnimatedButton>
            </div>
        </div>
    );
}
