
interface PixelInputProps {
    label: string;
    value: string;
    onChange: (v: string) => void;
    placeholder?: string;
    type?: string;
    maxLength?: number;
}

export default function PixelInput({ label, value, onChange, placeholder, type = 'text', maxLength }: PixelInputProps) {
    return (
        <div>
            <label className="pixel-text text-xs text-gray-500 block mb-1.5 tracking-widest uppercase">{label}</label>
            <input
                type={type}
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder={placeholder}
                maxLength={maxLength}
                className="w-full bg-black/60 border-2 border-gray-700 focus:border-green-500 focus:shadow-[0_0_12px_rgba(34,197,94,0.3)] outline-none px-4 py-3.5 pixel-text text-base text-green-300 placeholder-gray-700 rounded-sm transition-all duration-150"
            />
        </div>
    );
}
