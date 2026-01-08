import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const GlassInput = ({ className, ...props }) => {
    return (
        <input
            className={cn("glass-input w-full", className)}
            {...props}
        />
    );
};
