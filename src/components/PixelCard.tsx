

interface PixelCardProps {
    children: React.ReactNode;
    className?: string;
}

export default function PixelCard({ children, className = '' }: PixelCardProps) {
    return (
        <div className={`bg-gray-900 border-2 border-gray-700 shadow-[4px_4px_0px_rgba(0,0,0,0.8)] p-4 ${className}`}>
            {children}
        </div>
    );
}
