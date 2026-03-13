import { useState } from 'react';
import type { GameState } from '../types';
import PixelButton from './PixelButton';
import PixelCard from './PixelCard';

interface HostPanelProps {
    game: GameState;
    onAwardPot: (winnerIds: string[]) => void;
    onUpdateSettings: (patch: Partial<GameState>) => void;
    onClose: () => void;
}

export default function HostPanel({ game, onAwardPot, onUpdateSettings, onClose }: HostPanelProps) {
    const [selectedWinners, setSelectedWinners] = useState<string[]>([]);

    const toggleWinner = (id: string) => {
        setSelectedWinners(prev =>
            prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
        );
    };

    const handleAward = () => {
        if (selectedWinners.length === 0) return;
        onAwardPot(selectedWinners);
        setSelectedWinners([]);
        onClose();
    };

    const advanceBlind = () => {
        const next = Math.min(game.blindLevel + 1, game.blindLevels.length - 1);
        const newTimer = game.blindLevels[next].durationMinutes * 60;
        onUpdateSettings({ blindLevel: next, blindTimer: newTimer });
    };

    const togglePause = () => {
        onUpdateSettings({ status: game.status === 'paused' ? 'playing' : 'paused' });
    };

    const endGame = () => {
        if (confirm('Afslut spillet?')) onUpdateSettings({ status: 'ended' });
    };

    return (
        <PixelCard className="mx-3 mt-2 space-y-4" glow="purple">
            <div className="flex justify-between items-center">
                <span className="pixel-title text-xs text-purple-400 tracking-widest">★ HOST PANEL</span>
                <button onClick={onClose} className="pixel-text text-xs text-gray-500 hover:text-gray-300 transition-colors">✕ LUK</button>
            </div>

            {/* Award pot */}
            <div>
                <p className="pixel-text text-xs text-amber-400 mb-2 tracking-widest">
                    TILDEL PULJE — {game.pot.toLocaleString()} {game.currencyName}
                </p>
                <div className="space-y-1.5 max-h-44 overflow-y-auto">
                    {game.players.filter(p => !p.isFolded).map(player => (
                        <button
                            key={player.id}
                            onClick={() => toggleWinner(player.id)}
                            className={`w-full flex justify-between px-4 py-3 border-2 rounded-sm pixel-text text-sm transition-all ${
                                selectedWinners.includes(player.id)
                                    ? 'border-green-500 bg-green-900/40 text-green-300 shadow-[0_0_10px_rgba(34,197,94,0.2)]'
                                    : 'border-gray-800 text-gray-400 hover:border-gray-600'
                            }`}
                        >
                            <span>{player.nickname}</span>
                            <span className="text-gray-500">{player.balance.toLocaleString()}</span>
                        </button>
                    ))}
                </div>
                <PixelButton
                    variant="primary"
                    onClick={handleAward}
                    disabled={selectedWinners.length === 0}
                    className="w-full mt-2.5 py-4"
                >
                    GIVER POT TIL {selectedWinners.length > 0 ? `(${selectedWinners.length} spiller${selectedWinners.length > 1 ? 'e' : ''})` : '...'}
                </PixelButton>
            </div>

            {/* Game controls */}
            <div className="grid grid-cols-3 gap-2">
                <PixelButton variant="secondary" onClick={togglePause} className="py-3.5 text-xs">
                    {game.status === 'paused' ? '► FORTSÆT' : '⏸ PAUSE'}
                </PixelButton>
                <PixelButton variant="secondary" onClick={advanceBlind} className="py-3.5 text-xs">
                    BLIND +1
                </PixelButton>
                <PixelButton variant="danger" onClick={endGame} className="py-3.5 text-xs">
                    AFSLUT
                </PixelButton>
            </div>
        </PixelCard>
    );
}
