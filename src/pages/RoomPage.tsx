import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGame } from '../hooks/useGame';
import PlayerHUD from '../components/PlayerHUD';
import HostPanel from '../components/HostPanel';
import LobbyView from '../components/LobbyView';
import PixelCard from '../components/PixelCard';

export default function RoomPage() {
    const { code } = useParams<{ code: string }>();
    const navigate = useNavigate();
    const { game, me, loading, error, performAction, awardPot, updateGameSettings } = useGame(code ?? null);
    const [showHostPanel, setShowHostPanel] = useState(false);

    if (loading) return <div className="min-h-screen pixel-bg flex items-center justify-center"><p className="pixel-text text-green-400 animate-pulse">INDLÆSER...</p></div>;
    if (error || !game) return (
        <div className="min-h-screen pixel-bg flex flex-col items-center justify-center gap-4">
            <p className="pixel-text text-red-400">RUM IKKE FUNDET</p>
            <button onClick={() => navigate('/')} className="pixel-text text-xs text-gray-400">◄ TILBAGE</button>
        </div>
    );

    if (game.status === 'lobby') {
        return <LobbyView game={game} me={me} onStart={() => updateGameSettings({ status: 'playing' })} />;
    }

    return (
        <div className="min-h-screen pixel-bg flex flex-col">
            {/* Top bar */}
            <div className="flex items-center justify-between px-4 py-2 border-b-2 border-green-800">
                <span className="pixel-text text-xs text-gray-400">RUM: {code}</span>
                <span className="pixel-text text-xs text-yellow-400">
                    ♠ {game.currencyName.toUpperCase()} ♠
                </span>
                {me?.isHost && (
                    <button onClick={() => setShowHostPanel(!showHostPanel)} className="pixel-text text-xs text-purple-400">
                        HOST ▼
                    </button>
                )}
            </div>

            {showHostPanel && me?.isHost && (
                <HostPanel game={game} onAwardPot={awardPot} onUpdateSettings={updateGameSettings} onClose={() => setShowHostPanel(false)} />
            )}

            {/* Main player area */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {game.players.map((player, idx) => (
                    <PixelCard
                        key={player.id}
                        className={`${idx === game.currentPlayerIndex ? 'border-yellow-400' : 'border-gray-700'} ${player.id === me?.id ? 'border-green-400' : ''}`}
                    >
                        <div className="flex justify-between items-center">
                            <div>
                                <span className="pixel-text text-sm">
                                    {idx === game.currentPlayerIndex && '► '}
                                    {player.nickname}
                                    {player.isHost && ' ★'}
                                    {player.id === me?.id && ' (DIG)'}
                                </span>
                                {player.isFolded && <span className="pixel-text text-xs text-red-400 ml-2">FOLD</span>}
                                {player.isAllIn && <span className="pixel-text text-xs text-orange-400 ml-2">ALL-IN</span>}
                            </div>
                            <span className="pixel-text text-green-400">
                                {player.balance.toLocaleString()} {game.currencyName}
                            </span>
                        </div>
                        {player.totalBet > 0 && (
                            <p className="pixel-text text-xs text-yellow-300 mt-1">
                                INDSATS: {player.totalBet.toLocaleString()}
                            </p>
                        )}
                    </PixelCard>
                ))}
            </div>

            {/* Player action HUD */}
            {me && !me.isFolded && (
                <PlayerHUD
                    game={game}
                    me={me}
                    isMyTurn={game.players[game.currentPlayerIndex]?.id === me.id}
                    onAction={performAction}
                />
            )}
        </div>
    );
}
