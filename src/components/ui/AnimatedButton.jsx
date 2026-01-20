import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const AnimatedButton = ({ children, onClick, className, variant = 'primary', ...props }) => {
    const variants = {
        primary: 'btn-primary text-white',
        secondary: 'bg-white/10 hover:bg-white/20 border border-white/10 text-white',
        ghost: 'hover:bg-white/5 text-slate-400 hover:text-white',
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={cn(
                "px-6 py-2 rounded-xl font-medium transition-all duration-300",
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
};
