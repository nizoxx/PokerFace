

interface PixelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
}

export default function PixelButton({ variant = 'primary', className = '', children, ...props }: PixelButtonProps) {
    const variants = {
        primary:   'bg-green-700 hover:bg-green-600 text-white border-green-400 active:translate-y-px',
        secondary: 'bg-blue-800 hover:bg-blue-700 text-white border-blue-400 active:translate-y-px',
        danger:    'bg-red-800 hover:bg-red-700 text-white border-red-400 active:translate-y-px',
        ghost:     'bg-transparent hover:bg-gray-800 text-gray-400 border-gray-600',
    };
    return (
        <button
            {...props}
            className={`pixel-text text-xs px-4 py-3 border-2 shadow-[2px_2px_0px_rgba(0,0,0,0.8)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors ${variants[variant]} ${className}`}
        >
            {children}
        </button>
    );
}
