
interface PixelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'raise' | 'allin';
}

export default function PixelButton({ variant = 'primary', className = '', children, ...props }: PixelButtonProps) {
    const variants: Record<string, string> = {
        primary:   'bg-green-900/50 hover:bg-green-800/70 text-green-300 border-green-600 shadow-[0_0_12px_rgba(34,197,94,0.25)] hover:shadow-[0_0_20px_rgba(34,197,94,0.45)]',
        secondary: 'bg-cyan-900/50 hover:bg-cyan-800/70 text-cyan-300 border-cyan-600 shadow-[0_0_12px_rgba(34,211,238,0.25)] hover:shadow-[0_0_20px_rgba(34,211,238,0.45)]',
        danger:    'bg-red-900/50 hover:bg-red-800/70 text-red-300 border-red-600 shadow-[0_0_12px_rgba(248,113,113,0.25)] hover:shadow-[0_0_20px_rgba(248,113,113,0.45)]',
        raise:     'bg-amber-900/50 hover:bg-amber-800/70 text-amber-300 border-amber-600 shadow-[0_0_12px_rgba(251,191,36,0.25)] hover:shadow-[0_0_20px_rgba(251,191,36,0.45)]',
        allin:     'bg-purple-900/50 hover:bg-purple-800/70 text-purple-300 border-purple-600 shadow-[0_0_12px_rgba(192,132,252,0.25)] hover:shadow-[0_0_20px_rgba(192,132,252,0.45)]',
        ghost:     'bg-transparent hover:bg-white/5 text-gray-500 border-gray-700 hover:text-gray-300 hover:border-gray-500',
    };
    return (
        <button
            {...props}
            className={`pixel-text text-sm px-4 py-4 border-2 rounded-sm active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150 tracking-wider ${variants[variant]} ${className}`}
        >
            {children}
        </button>
    );
}
