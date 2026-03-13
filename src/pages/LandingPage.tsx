import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen pixel-bg flex flex-col items-center justify-between p-5 overflow-hidden relative">
            {/* Background suit decorations */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden select-none">
                <span className="absolute text-[16rem] font-bold top-[-3rem] left-[-3rem] text-green-950 opacity-60"
                      style={{ fontFamily: 'serif' }}>♠</span>
                <span className="absolute text-[16rem] font-bold bottom-[-3rem] right-[-3rem] text-red-950 opacity-60"
                      style={{ fontFamily: 'serif' }}>♥</span>
                <span className="absolute text-[8rem] font-bold top-1/2 right-4 -translate-y-1/2 text-gray-900 opacity-40"
                      style={{ fontFamily: 'serif' }}>♣</span>
                <span className="absolute text-[8rem] font-bold top-1/3 left-4 -translate-y-1/2 text-gray-900 opacity-40"
                      style={{ fontFamily: 'serif' }}>♦</span>
            </div>

            {/* Skip link */}
            <div className="w-full max-w-sm flex justify-end relative z-10">
                <button
                    onClick={() => navigate('/play')}
                    className="pixel-text text-xs text-gray-700 hover:text-gray-500 tracking-widest transition-colors py-2"
                >
                    SKIP ►
                </button>
            </div>

            {/* Hero section */}
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-7 py-4 relative z-10 w-full max-w-sm">
                {/* Title */}
                <div className="space-y-2">
                    <div className="flex items-baseline gap-3 justify-center">
                        <span
                            className="pixel-title text-5xl text-green-400"
                            style={{ textShadow: '0 0 32px rgba(34,197,94,0.55)' }}
                        >
                            POKER
                        </span>
                        <span
                            className="pixel-title text-5xl text-amber-400"
                            style={{ textShadow: '0 0 32px rgba(251,191,36,0.55)' }}
                        >
                            FACE
                        </span>
                    </div>
                    <p className="pixel-text text-xs text-gray-500 tracking-[0.3em] uppercase">
                        No chips — no problem
                    </p>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-3 w-full">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-green-900 to-transparent"></div>
                    <span className="pixel-text text-xs text-green-900 tracking-widest">♠ ♣ ♦ ♥</span>
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent via-green-900 to-transparent"></div>
                </div>

                {/* Features */}
                <div className="space-y-2.5 w-full text-left">
                    {[
                        {
                            icon: '♦',
                            iconColor: 'text-cyan-400',
                            label: 'VIRTUAL CHIPS',
                            labelColor: 'text-cyan-400',
                            text: 'Spil poker uden fysiske chips — fuldt digitalt og i realtid',
                        },
                        {
                            icon: '♣',
                            iconColor: 'text-green-400',
                            label: 'HURTIG ADGANG',
                            labelColor: 'text-green-400',
                            text: 'Alle tilslutter via QR-kode eller rum-kode — ingen konto nødvendig',
                        },
                        {
                            icon: '♥',
                            iconColor: 'text-amber-400',
                            label: 'LIVE TRACKING',
                            labelColor: 'text-amber-400',
                            text: 'Se beholdning, pulje og blinds for alle spillere live',
                        },
                    ].map(({ icon, iconColor, label, labelColor, text }) => (
                        <div
                            key={label}
                            className="flex gap-3 items-start bg-gray-950/70 border border-gray-800/70 rounded-sm p-3.5"
                        >
                            <span className={`${iconColor} text-lg mt-0.5 flex-shrink-0`} style={{ fontFamily: 'serif' }}>{icon}</span>
                            <div>
                                <p className={`pixel-text text-xs ${labelColor} tracking-widest mb-1`}>{label}</p>
                                <p className="pixel-text text-xs text-gray-600 leading-relaxed">{text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <div className="w-full max-w-sm space-y-3 pb-2 relative z-10">
                <button
                    onClick={() => navigate('/play')}
                    className="w-full pixel-title text-sm text-green-300 bg-green-900/40 hover:bg-green-800/60 border-2 border-green-700 rounded-sm py-5 tracking-[0.15em] shadow-[0_0_24px_rgba(34,197,94,0.25)] hover:shadow-[0_0_36px_rgba(34,197,94,0.45)] transition-all active:scale-[0.98]"
                >
                    ► SPIL NU
                </button>
                <button
                    onClick={() => navigate('/display')}
                    className="w-full pixel-text text-xs text-gray-600 hover:text-gray-400 py-3 tracking-widest transition-colors"
                >
                    FÆLLES SKÆRM ►
                </button>
                <p className="pixel-text text-xs text-center text-gray-800 tracking-widest">
                    GRATIS · INGEN KONTO · ÅBEN PÅ MOBILEN
                </p>
            </div>
        </div>
    );
}
