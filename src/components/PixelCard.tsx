
interface PixelCardProps {
    children: React.ReactNode;
    className?: string;
    glow?: 'green' | 'amber' | 'red' | 'cyan' | 'purple' | 'none';
}

export default function PixelCard({ children, className = '', glow = 'none' }: PixelCardProps) {
    const glows: Record<string, string> = {
        green:  'border-green-700/70 shadow-[0_0_16px_rgba(34,197,94,0.18)]',
        amber:  'border-amber-700/70 shadow-[0_0_16px_rgba(251,191,36,0.18)]',
        red:    'border-red-700/70 shadow-[0_0_16px_rgba(248,113,113,0.18)]',
        cyan:   'border-cyan-700/70 shadow-[0_0_16px_rgba(34,211,238,0.18)]',
        purple: 'border-purple-700/70 shadow-[0_0_16px_rgba(192,132,252,0.18)]',
        none:   'border-gray-800/80',
    };
    return (
        <div className={`bg-gray-950/80 border-2 rounded-sm p-4 ${glows[glow]} ${className}`}>
            {children}
        </div>
    );
}
