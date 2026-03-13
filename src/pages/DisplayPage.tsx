import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../hooks/useGame';
import { getCurrentBlind } from '../lib/gameUtils';
import PixelButton from '../components/PixelButton';
import PixelInput from '../components/PixelInput';
import PixelCard from '../components/PixelCard';

export default function DisplayPage() {
    const navigate = useNavigate();
    const [inputCode, setInputCode] = useState('');
    const [activeCode, setActiveCode] = useState<string | null>(null);
    const { game, loading } = useGame(activeCode);

    const handleConnect = () => {
        if (inputCode.length === 6) setActiveCode(inputCode.toUpperCase());
    };

    if (!activeCode) {
        return (
            <div className="min-h-screen pixel-bg flex flex-col items-center justify-center gap-6 p-5">
                <div className="text-center">
                    <h1 className="pixel-title text-2xl text-amber-400 mb-1">FÆLLES SKÆRM</h1>
                    <p className="pixel-text text-xs text-gray-600 tracking-widest">LIVE OVERBLIK FOR ALLE</p>
                </div>
                <PixelCard className="w-full max-w-xs space-y-4" glow="amber">
                    <PixelInput label="RUM-KODE" value={inputCode} onChange={v => setInputCode(v.toUpperCase())} placeholder="ABC123" maxLength={6} />
                    <PixelButton variant="primary" onClick={handleConnect} className="w-full py-4">TILSLUT ►</PixelButton>
                    <PixelButton variant="ghost" onClick={() => navigate('/')} className="w-full py-3">◄ TILBAGE</PixelButton>
                </PixelCard>
            </div>
        );
    }

    if (loading) return (
        <div className="min-h-screen pixel-bg flex items-center justify-center">
            <p className="pixel-text text-green-400 animate-pulse tracking-widest">TILSLUTTER...</p>
        </div>
    );

    if (!game) return (
        <div className="min-h-screen pixel-bg flex flex-col items-center justify-center gap-4">
            <p className="pixel-title text-sm text-red-400 tracking-widest">RUM IKKE FUNDET</p>
            <button onClick={() => setActiveCode(null)} className="pixel-text text-xs text-gray-500 hover:text-gray-300 transition-colors">◄ PRØV IGEN</button>
        </div>
    );

    const blind = getCurrentBlind(game);
    const currentPlayer = game.players[game.currentPlayerIndex];
    const minutes = Math.floor(game.blindTimer / 60);
    const seconds = game.blindTimer % 60;

    return (
        <div className="min-h-screen pixel-bg p-4 flex flex-col gap-3">
            {/* Header */}
            <div className="flex justify-between items-center py-1">
                <span className="pixel-text text-xs text-gray-600 tracking-widest">RUM: {activeCode}</span>
                <span className="pixel-title text-sm text-amber-400 tracking-widest">♠ POKER FACE ♠</span>
                <span className="pixel-text text-xs text-gray-600 tracking-widest">HAND #{game.handNumber}</span>
            </div>

            {/* Pot */}
            <PixelCard className="text-center py-5" glow="amber">
                <p className="pixel-text text-xs text-gray-500 mb-1 tracking-widest">PULJE</p>
                <p className="pixel-title text-5xl text-amber-400 tabular-nums"
                   style={{ textShadow: '0 0 28px rgba(251,191,36,0.45)' }}>
                    {game.pot.toLocaleString()}
                </p>
                <p className="pixel-text text-xs text-gray-500 mt-1 tracking-widest">{game.currencyName.toUpperCase()}</p>
            </PixelCard>

            {/* Blinds + Timer */}
            <div className="grid grid-cols-2 gap-3">
                <PixelCard className="text-center" glow="green">
                    <p className="pixel-text text-xs text-gray-500 tracking-widest">BLINDS</p>
                    <p className="pixel-title text-base text-green-400 mt-1 tabular-nums">
                        {blind.smallBlind} / {blind.bigBlind}
                    </p>
                    {blind.ante > 0 && (
                        <p className="pixel-text text-xs text-gray-600 mt-0.5">ANTE: {blind.ante}</p>
                    )}
                    <p className="pixel-text text-xs text-purple-400 mt-1">LV. {blind.level}</p>
                </PixelCard>
                <PixelCard className="text-center" glow="red">
                    <p className="pixel-text text-xs text-gray-500 tracking-widest">NÆSTE LEVEL</p>
                    <p className="pixel-title text-3xl text-red-400 mt-1 tabular-nums">
                        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                    </p>
                </PixelCard>
            </div>

            {/* Current player */}
            {currentPlayer && (
                <PixelCard className="text-center" glow="green">
                    <p className="pixel-text text-xs text-gray-500 tracking-widest mb-1">AKTUEL SPILLER</p>
                    <p className="pixel-title text-xl text-green-400">► {currentPlayer.nickname}</p>
                    <p className="pixel-text text-xs text-gray-500 mt-1 tabular-nums">
                        {currentPlayer.balance.toLocaleString()} {game.currencyName}
                    </p>
                </PixelCard>
            )}

            {/* All balances */}
            <div className="flex-1">
                <p className="pixel-text text-xs text-gray-600 mb-2 tracking-widest">ALLE SPILLERE</p>
                <div className="grid grid-cols-2 gap-2">
                    {game.players.map(player => {
                        const isActive = player.id === currentPlayer?.id;
                        return (
                            <PixelCard
                                key={player.id}
                                className={`text-center py-3 ${player.isFolded ? 'opacity-40' : ''}`}
                                glow={isActive ? 'green' : 'none'}
                            >
                                <p className="pixel-text text-xs truncate text-gray-400">{player.nickname}</p>
                                <p className="pixel-title text-base text-amber-400 mt-1 tabular-nums">
                                    {player.balance.toLocaleString()}
                                </p>
                                {player.totalBet > 0 && (
                                    <p className="pixel-text text-xs text-amber-600 mt-0.5">+{player.totalBet}</p>
                                )}
                                {player.isFolded && <p className="pixel-text text-xs text-red-500 mt-0.5">FOLD</p>}
                                {player.isAllIn && <p className="pixel-text text-xs text-purple-400 mt-0.5">ALL-IN</p>}
                            </PixelCard>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
