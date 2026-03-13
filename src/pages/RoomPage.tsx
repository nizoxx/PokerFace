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

    if (loading) return (
        <div className="min-h-screen pixel-bg flex items-center justify-center">
            <p className="pixel-text text-green-400 animate-pulse tracking-widest">INDLÆSER...</p>
        </div>
    );

    if (error || !game) return (
        <div className="min-h-screen pixel-bg flex flex-col items-center justify-center gap-4">
            <p className="pixel-title text-sm text-red-400 tracking-widest">RUM IKKE FUNDET</p>
            <button onClick={() => navigate('/')} className="pixel-text text-xs text-gray-500 hover:text-gray-300 transition-colors">
                ◄ TILBAGE
            </button>
        </div>
    );

    if (game.status === 'lobby') {
        return <LobbyView game={game} me={me} onStart={() => updateGameSettings({ status: 'playing' })} />;
    }

    return (
        <div className="min-h-screen pixel-bg flex flex-col">
            {/* Top bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b-2 border-green-900/60 bg-black/60">
                <span className="pixel-text text-xs text-gray-600 tracking-widest">RUM: {code}</span>
                <span className="pixel-title text-xs text-amber-400 tracking-widest">
                    ♠ {game.currencyName.toUpperCase()} ♠
                </span>
                {me?.isHost && (
                    <button
                        onClick={() => setShowHostPanel(!showHostPanel)}
                        className="pixel-text text-xs text-purple-400 hover:text-purple-300 transition-colors tracking-widest"
                    >
                        HOST {showHostPanel ? '▲' : '▼'}
                    </button>
                )}
                {!me?.isHost && <span className="w-12" />}
            </div>

            {showHostPanel && me?.isHost && (
                <HostPanel
                    game={game}
                    onAwardPot={awardPot}
                    onUpdateSettings={updateGameSettings}
                    onClose={() => setShowHostPanel(false)}
                />
            )}

            {/* Player list */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
                {game.players.map((player, idx) => {
                    const isActive = idx === game.currentPlayerIndex;
                    const isMe = player.id === me?.id;
                    const glow = isMe ? 'green' : isActive ? 'amber' : 'none';

                    return (
                        <PixelCard key={player.id} glow={glow}>
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2 min-w-0">
                                    {isActive && (
                                        <span className="text-amber-400 text-base flex-shrink-0">►</span>
                                    )}
                                    <div className="min-w-0">
                                        <span className="pixel-text text-sm truncate block">
                                            {player.nickname}
                                            {player.isHost && <span className="text-amber-400 ml-1">★</span>}
                                            {isMe && <span className="text-green-500 ml-1">(DIG)</span>}
                                        </span>
                                        <div className="flex gap-2 mt-0.5">
                                            {player.isFolded && (
                                                <span className="pixel-text text-xs text-red-400">FOLD</span>
                                            )}
                                            {player.isAllIn && (
                                                <span className="pixel-text text-xs text-purple-400">ALL-IN</span>
                                            )}
                                            {player.totalBet > 0 && (
                                                <span className="pixel-text text-xs text-amber-500">
                                                    BET: {player.totalBet.toLocaleString()}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <span className="pixel-title text-sm text-green-400 tabular-nums flex-shrink-0 ml-2">
                                    {player.balance.toLocaleString()}
                                    <span className="pixel-text text-xs text-gray-600 ml-1">{game.currencyName}</span>
                                </span>
                            </div>
                        </PixelCard>
                    );
                })}

                {/* Pot summary */}
                {game.pot > 0 && (
                    <PixelCard glow="amber" className="text-center py-3">
                        <p className="pixel-text text-xs text-gray-500 tracking-widest mb-1">PULJE</p>
                        <p className="pixel-title text-2xl text-amber-400 tabular-nums"
                           style={{ textShadow: '0 0 16px rgba(251,191,36,0.4)' }}>
                            {game.pot.toLocaleString()}
                            <span className="pixel-text text-xs text-gray-500 ml-2">{game.currencyName}</span>
                        </p>
                    </PixelCard>
                )}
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
