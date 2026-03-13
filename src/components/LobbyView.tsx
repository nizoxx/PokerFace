import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import type { GameState, Player } from '../types';
import PixelCard from './PixelCard';
import PixelButton from './PixelButton';

interface LobbyViewProps {
    game: GameState;
    me: Player | null;
    onStart: () => void;
}

export default function LobbyView({ game, me, onStart }: LobbyViewProps) {
    const [qrDataUrl, setQrDataUrl] = useState('');
    const joinUrl = `${window.location.origin}?join=${game.roomCode}`;

    useEffect(() => {
        QRCode.toDataURL(joinUrl, { width: 200, margin: 2, color: { dark: '#22c55e', light: '#070c07' } })
            .then(setQrDataUrl);
    }, [joinUrl]);

    return (
        <div className="min-h-screen pixel-bg flex flex-col items-center p-4 gap-4">
            <div className="w-full max-w-sm mt-6 text-center">
                <h1 className="pixel-title text-2xl text-amber-400 mb-1">LOBBY</h1>
                <p className="pixel-text text-xs text-gray-600 tracking-widest">VENTER PÅ SPILLERE</p>
            </div>

            {/* Room code */}
            <PixelCard className="w-full max-w-sm text-center" glow="amber">
                <p className="pixel-text text-xs text-gray-500 mb-2 tracking-widest">RUM-KODE</p>
                <p className="pixel-title text-5xl text-amber-400 tracking-[0.2em]"
                   style={{ textShadow: '0 0 24px rgba(251,191,36,0.4)' }}>
                    {game.roomCode}
                </p>
            </PixelCard>

            {/* QR Code */}
            {qrDataUrl && (
                <PixelCard className="w-full max-w-sm text-center" glow="green">
                    <p className="pixel-text text-xs text-gray-500 mb-3 tracking-widest">SCAN FOR AT TILSLUTTE</p>
                    <img src={qrDataUrl} alt="QR Code" className="mx-auto w-44 h-44 rounded-sm" />
                    <p className="pixel-text text-xs text-gray-700 mt-2 break-all">{joinUrl}</p>
                </PixelCard>
            )}

            {/* Game settings */}
            <PixelCard className="w-full max-w-sm">
                <p className="pixel-text text-xs text-gray-500 mb-3 tracking-widest">INDSTILLINGER</p>
                <div className="space-y-2">
                    {[
                        { label: 'VALUTA',          val: game.currencyName,                   color: 'text-green-400' },
                        { label: 'STARTBEHOLDNING', val: game.startingStack.toLocaleString(), color: 'text-cyan-400' },
                        { label: 'REBUY',           val: game.rebuyAmount.toLocaleString(),   color: 'text-cyan-400' },
                    ].map(({ label, val, color }) => (
                        <div key={label} className="flex justify-between items-center py-1.5 border-b border-gray-900 last:border-0">
                            <span className="pixel-text text-xs text-gray-600">{label}</span>
                            <span className={`pixel-text text-sm ${color}`}>{val}</span>
                        </div>
                    ))}
                </div>
            </PixelCard>

            {/* Players */}
            <PixelCard className="w-full max-w-sm">
                <p className="pixel-text text-xs text-gray-500 mb-3 tracking-widest">
                    SPILLERE <span className="text-green-400">({game.players.length})</span>
                </p>
                <div className="space-y-2">
                    {game.players.map(p => (
                        <div key={p.id} className="flex justify-between items-center py-2 px-3 bg-gray-900/40 rounded-sm border border-gray-800/60">
                            <span className="pixel-text text-sm text-green-400">
                                {p.isHost ? '★ ' : '· '}{p.nickname}
                            </span>
                            <span className="pixel-text text-sm text-gray-500 tabular-nums">{p.balance.toLocaleString()}</span>
                        </div>
                    ))}
                </div>
            </PixelCard>

            {me?.isHost && (
                <PixelButton
                    variant="primary"
                    onClick={onStart}
                    disabled={game.players.length < 2}
                    className="w-full max-w-sm py-5 text-base"
                >
                    {game.players.length < 2 ? '⌛ VENTER PÅ SPILLERE...' : '► START SPIL'}
                </PixelButton>
            )}
            {!me?.isHost && (
                <p className="pixel-text text-xs text-gray-700 text-center tracking-widest py-2">VENTER PÅ HOST...</p>
            )}
        </div>
    );
}
