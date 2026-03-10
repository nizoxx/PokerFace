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
            <div className="min-h-screen pixel-bg flex flex-col items-center justify-center gap-6 p-4">
                <h1 className="pixel-title text-3xl text-yellow-400">FÆLLES SKÆRM</h1>
                <PixelCard className="w-full max-w-xs space-y-3">
                    <PixelInput label="RUM-KODE" value={inputCode} onChange={v => setInputCode(v.toUpperCase())} placeholder="ABC123" maxLength={6} />
                    <PixelButton variant="primary" onClick={handleConnect} className="w-full">TILSLUT ►</PixelButton>
                    <PixelButton variant="ghost" onClick={() => navigate('/')} className="w-full">◄ TILBAGE</PixelButton>
                </PixelCard>
            </div>
        );
    }

    if (loading) return <div className="min-h-screen pixel-bg flex items-center justify-center"><p className="pixel-text text-green-400 animate-pulse">TILSLUTTER...</p></div>;
    if (!game) return (
        <div className="min-h-screen pixel-bg flex flex-col items-center justify-center gap-4">
            <p className="pixel-text text-red-400">RUM IKKE FUNDET</p>
            <button onClick={() => setActiveCode(null)} className="pixel-text text-xs text-gray-400">◄ PRØV IGEN</button>
        </div>
    );

    const blind = getCurrentBlind(game);
    const currentPlayer = game.players[game.currentPlayerIndex];
    const minutes = Math.floor(game.blindTimer / 60);
    const seconds = game.blindTimer % 60;

    return (
        <div className="min-h-screen pixel-bg p-4 flex flex-col gap-4">
            {/* Header */}
            <div className="flex justify-between items-center">
                <span className="pixel-text text-xs text-gray-500">RUM: {activeCode}</span>
                <span className="pixel-title text-lg text-yellow-400">♠ POKER FACE ♠</span>
                <span className="pixel-text text-xs text-gray-500">HAND #{game.handNumber}</span>
            </div>

            {/* Pot */}
            <PixelCard className="text-center py-6 border-yellow-400">
                <p className="pixel-text text-xs text-gray-400 mb-1">PULJE</p>
                <p className="pixel-title text-5xl text-yellow-400">{game.pot.toLocaleString()}</p>
                <p className="pixel-text text-sm text-gray-400 mt-1">{game.currencyName.toUpperCase()}</p>
            </PixelCard>

            {/* Blinds + Timer */}
            <div className="grid grid-cols-2 gap-3">
                <PixelCard className="text-center">
                    <p className="pixel-text text-xs text-gray-400">BLINDS</p>
                    <p className="pixel-text text-sm text-green-400 mt-1">
                        {blind.smallBlind} / {blind.bigBlind}
                    </p>
                    {blind.ante > 0 && <p className="pixel-text text-xs text-gray-500">ANTE: {blind.ante}</p>}
                    <p className="pixel-text text-xs text-purple-400 mt-1">LV. {blind.level}</p>
                </PixelCard>
                <PixelCard className="text-center">
                    <p className="pixel-text text-xs text-gray-400">NÆSTE LEVEL</p>
                    <p className="pixel-title text-3xl text-red-400 mt-1">
                        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                    </p>
                </PixelCard>
            </div>

            {/* Current player */}
            {currentPlayer && (
                <PixelCard className="border-green-400 text-center">
                    <p className="pixel-text text-xs text-gray-400">AKTUEL SPILLER</p>
                    <p className="pixel-title text-2xl text-green-400 mt-1">► {currentPlayer.nickname}</p>
                    <p className="pixel-text text-xs text-gray-400 mt-1">{currentPlayer.balance.toLocaleString()} {game.currencyName}</p>
                </PixelCard>
            )}

            {/* All balances */}
            <div className="flex-1">
                <p className="pixel-text text-xs text-gray-500 mb-2">ALLE SPILLERE</p>
                <div className="grid grid-cols-2 gap-2">
                    {game.players.map(player => (
                        <PixelCard
                            key={player.id}
                            className={`text-center py-3 ${player.isFolded ? 'opacity-40' : ''} ${player.id === currentPlayer?.id ? 'border-green-400' : 'border-gray-700'}`}
                        >
                            <p className="pixel-text text-xs truncate">{player.nickname}</p>
                            <p className="pixel-text text-sm text-yellow-400 mt-1">{player.balance.toLocaleString()}</p>
                            {player.totalBet > 0 && <p className="pixel-text text-xs text-orange-400">+{player.totalBet}</p>}
                            {player.isFolded && <p className="pixel-text text-xs text-red-400">FOLD</p>}
                            {player.isAllIn && <p className="pixel-text text-xs text-orange-400">ALL-IN</p>}
                        </PixelCard>
                    ))}
                </div>
            </div>
        </div>
    );
}
