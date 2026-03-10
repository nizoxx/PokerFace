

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
            <label className="pixel-text text-xs text-gray-400 block mb-1">{label}</label>
            <input
                type={type}
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder={placeholder}
                maxLength={maxLength}
                className="w-full bg-black border-2 border-gray-600 focus:border-green-400 outline-none px-3 py-2 pixel-text text-sm text-green-400 placeholder-gray-700"
            />
        </div>
    );
}
