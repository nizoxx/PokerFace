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
        QRCode.toDataURL(joinUrl, { width: 200, margin: 2, color: { dark: '#00ff00', light: '#0a0a0a' } })
            .then(setQrDataUrl);
    }, [joinUrl]);

    return (
        <div className="min-h-screen pixel-bg flex flex-col items-center p-4 gap-4">
            <h1 className="pixel-title text-2xl text-yellow-400 mt-6">LOBBY</h1>

            {/* Room code */}
            <PixelCard className="w-full max-w-sm text-center border-yellow-400">
                <p className="pixel-text text-xs text-gray-400 mb-1">RUM-KODE</p>
                <p className="pixel-title text-4xl text-yellow-400 tracking-widest">{game.roomCode}</p>
            </PixelCard>

            {/* QR Code */}
            {qrDataUrl && (
                <PixelCard className="w-full max-w-sm text-center">
                    <p className="pixel-text text-xs text-gray-400 mb-2">SCAN FOR AT TILSLUTTE</p>
                    <img src={qrDataUrl} alt="QR Code" className="mx-auto w-40 h-40" />
                    <p className="pixel-text text-xs text-gray-600 mt-2 break-all">{joinUrl}</p>
                </PixelCard>
            )}

            {/* Game settings */}
            <PixelCard className="w-full max-w-sm">
                <p className="pixel-text text-xs text-gray-400 mb-2">INDSTILLINGER</p>
                <div className="space-y-1">
                    <div className="flex justify-between"><span className="pixel-text text-xs text-gray-500">VALUTA</span><span className="pixel-text text-xs text-green-400">{game.currencyName}</span></div>
                    <div className="flex justify-between"><span className="pixel-text text-xs text-gray-500">STARTBEHOLDNING</span><span className="pixel-text text-xs text-green-400">{game.startingStack}</span></div>
                    <div className="flex justify-between"><span className="pixel-text text-xs text-gray-500">REBUY</span><span className="pixel-text text-xs text-green-400">{game.rebuyAmount}</span></div>
                </div>
            </PixelCard>

            {/* Players */}
            <PixelCard className="w-full max-w-sm">
                <p className="pixel-text text-xs text-gray-400 mb-2">SPILLERE ({game.players.length})</p>
                <div className="space-y-1">
                    {game.players.map(p => (
                        <div key={p.id} className="flex justify-between items-center">
                            <span className="pixel-text text-xs text-green-400">
                                {p.isHost ? '★ ' : '• '}{p.nickname}
                            </span>
                            <span className="pixel-text text-xs text-gray-500">{p.balance.toLocaleString()}</span>
                        </div>
                    ))}
                </div>
            </PixelCard>

            {me?.isHost && (
                <PixelButton
                    variant="primary"
                    onClick={onStart}
                    disabled={game.players.length < 2}
                    className="w-full max-w-sm py-4 text-base"
                >
                    {game.players.length < 2 ? 'VENTER PÅ SPILLERE...' : '► START SPIL'}
                </PixelButton>
            )}
            {!me?.isHost && (
                <p className="pixel-text text-xs text-gray-600 text-center">VENTER PÅ HOST...</p>
            )}
        </div>
    );
}
