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
        <PixelCard className="mx-3 mt-2 border-purple-500 space-y-4">
            <div className="flex justify-between items-center">
                <span className="pixel-text text-xs text-purple-400">★ HOST PANEL</span>
                <button onClick={onClose} className="pixel-text text-xs text-gray-500">✕ LUK</button>
            </div>

            {/* Award pot */}
            <div>
                <p className="pixel-text text-xs text-yellow-400 mb-2">TILDEL PULJE ({game.pot.toLocaleString()} {game.currencyName})</p>
                <div className="space-y-1 max-h-40 overflow-y-auto">
                    {game.players.filter(p => !p.isFolded).map(player => (
                        <button
                            key={player.id}
                            onClick={() => toggleWinner(player.id)}
                            className={`w-full flex justify-between px-3 py-2 border pixel-text text-xs transition-colors ${selectedWinners.includes(player.id) ? 'border-green-400 bg-green-900 text-green-400' : 'border-gray-700 text-gray-400'}`}
                        >
                            <span>{player.nickname}</span>
                            <span>{player.balance.toLocaleString()}</span>
                        </button>
                    ))}
                </div>
                <PixelButton
                    variant="primary"
                    onClick={handleAward}
                    disabled={selectedWinners.length === 0}
                    className="w-full mt-2"
                >
                    GIVER POT TIL {selectedWinners.length > 0 ? `(${selectedWinners.length})` : '...'}
                </PixelButton>
            </div>

            {/* Game controls */}
            <div className="grid grid-cols-3 gap-2">
                <PixelButton variant="secondary" onClick={togglePause} className="text-xs">
                    {game.status === 'paused' ? '► FORTSÆT' : '⏸ PAUSE'}
                </PixelButton>
                <PixelButton variant="secondary" onClick={advanceBlind} className="text-xs">
                    BLIND +1
                </PixelButton>
                <PixelButton variant="danger" onClick={endGame} className="text-xs">
                    AFSLUT
                </PixelButton>
            </div>
        </PixelCard>
    );
}
