import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GlassCard } from '../components/ui/GlassCard';
import { AnimatedButton } from '../components/ui/AnimatedButton';
import { GlassInput } from '../components/ui/GlassInput';
import { Sparkles, Mail, Lock, User, Briefcase, AlertCircle } from 'lucide-react';

export default function Auth() {
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const navigate = useNavigate();
    const { login, register } = useAuth();

    // Form states
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        profession: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (error) setError('');
    };

    const toggleAuth = () => {
        setIsLogin(!isLogin);
        setError('');
        setSuccessMsg('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            let result;
            if (isLogin) {
                result = await login(formData.email, formData.password);
            } else {
                result = await register(formData);
            }

            if (result.success) {
                if (isLogin) {
                    navigate('/companion');
                } else {
                    setIsLogin(true);
                    setFormData({ name: '', email: '', password: '', profession: '' });
                    setSuccessMsg('Registration successful! Please sign in.');
                }
            } else {
                setError(result.error);
            }
        } catch (err) {
            setError('An unexpected error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            {/* Background blobs for depth */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    x: [0, 50, 0],
                    y: [0, 30, 0]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-[100px]"
            />
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    x: [0, -40, 0],
                    y: [0, -50, 0]
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-violet/10 rounded-full blur-[100px]"
            />

            <motion.div
                animate={{
                    y: [0, -15, 0],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="w-full max-w-md relative z-10"
            >
                <GlassCard className="w-full overflow-hidden">
                    <div className="text-center mb-8">
                        <motion.div
                            initial={{ scale: 0.5, rotate: -20 }}
                            animate={{ scale: 1, rotate: 0 }}
                            className="inline-block p-3 rounded-2xl bg-gradient-to-br from-accent-cyan to-accent-violet mb-4"
                        >
                            <Sparkles className="w-8 h-8 text-white" />
                        </motion.div>
                        <h1 className="text-3xl font-bold text-white mb-2">
                            {isLogin ? 'Welcome Back' : 'Join NOVA'}
                        </h1>
                        <p className="text-slate-400">
                            {isLogin ? 'Your adaptive AI companion is waiting.' : 'Step into the future of personal assistance.'}
                        </p>
                    </div>

                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <AnimatePresence mode="wait">
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400 text-sm"
                                >
                                    <AlertCircle className="w-4 h-4" />
                                    {error}
                                </motion.div>
                            )}
                            {successMsg && isLogin && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-3 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center gap-3 text-green-400 text-sm"
                                >
                                    <Sparkles className="w-4 h-4" />
                                    {successMsg}
                                </motion.div>
                            )}
                            {!isLogin && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="space-y-4"
                                >
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                        <GlassInput
                                            type="text"
                                            name="name"
                                            placeholder="Full Name"
                                            className="pl-12"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="relative">
                                        <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                        <select
                                            name="profession"
                                            defaultValue=""
                                            className="glass-input w-full pl-12 appearance-none text-slate-200"
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="" disabled>Select Profession</option>
                                            <option value="it">IT Professional</option>
                                            <option value="student">Student</option>
                                            <option value="manager">HR / Manager</option>
                                            <option value="freelancer">Freelancer</option>
                                        </select>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                            <GlassInput
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                className="pl-12"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                            <GlassInput
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                className="pl-12"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            <button
                                type="button"
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>

                        <AnimatedButton
                            type="submit"
                            disabled={loading}
                            className="w-full mt-6 py-3 text-lg"
                        >
                            {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
                        </AnimatedButton>
                    </form>

                    <div className="mt-8 text-center">
                        <button
                            onClick={toggleAuth}
                            className="text-slate-400 hover:text-white transition-colors text-sm"
                        >
                            {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
                        </button>
                    </div>
                </GlassCard>
            </motion.div>
        </div>
    );
}
