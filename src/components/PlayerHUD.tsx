import { useState } from 'react';
import type { GameState, Player, GameAction } from '../types';
import PixelButton from './PixelButton';
import PixelCard from './PixelCard';

interface PlayerHUDProps {
    game: GameState;
    me: Player;
    isMyTurn: boolean;
    onAction: (action: GameAction) => void;
}

export default function PlayerHUD({ game, me, isMyTurn, onAction }: PlayerHUDProps) {
    const [raiseAmount, setRaiseAmount] = useState(0);
    const [showRaise, setShowRaise] = useState(false);

    const action = (type: GameAction['type'], amount?: number) => {
        onAction({ type, playerId: me.id, amount, timestamp: Date.now() });
        setShowRaise(false);
        setRaiseAmount(0);
    };

    const maxBet = me.balance;
    const pot = game.pot;

    return (
        <div className="border-t-2 border-green-800 bg-black p-3 space-y-3">
            {/* Status */}
            <div className="flex justify-between items-center">
                <span className="pixel-text text-xs text-gray-400">DIN BEHOLDNING</span>
                <span className="pixel-text text-sm text-green-400">{me.balance.toLocaleString()} {game.currencyName}</span>
            </div>

            {!isMyTurn && (
                <p className="pixel-text text-xs text-center text-gray-600 py-2">VENTER PÅ DIN TUR...</p>
            )}

            {isMyTurn && !showRaise && (
                <div className="grid grid-cols-3 gap-2">
                    <PixelButton variant="danger" onClick={() => action('fold')} className="py-4">
                        ✕ FOLD
                    </PixelButton>
                    <PixelButton variant="ghost" onClick={() => action('check')}>
                        CHECK
                    </PixelButton>
                    <PixelButton variant="secondary" onClick={() => action('call')}>
                        CALL
                    </PixelButton>
                    <PixelButton variant="primary" onClick={() => { setShowRaise(true); setRaiseAmount(Math.min(100, maxBet)); }} className="col-span-2">
                        RAISE ▲
                    </PixelButton>
                    <PixelButton variant="danger" onClick={() => action('allin')} disabled={me.balance === 0}>
                        ALL-IN
                    </PixelButton>
                </div>
            )}

            {isMyTurn && showRaise && (
                <PixelCard className="space-y-3">
                    <p className="pixel-text text-xs text-yellow-400">RAISE BELØB</p>
                    <input
                        type="range"
                        min={0}
                        max={maxBet}
                        step={25}
                        value={raiseAmount}
                        onChange={e => setRaiseAmount(Number(e.target.value))}
                        className="w-full accent-green-400"
                    />
                    <div className="flex justify-between">
                        <span className="pixel-text text-xs text-gray-400">MIN: 0</span>
                        <span className="pixel-text text-sm text-green-400">{raiseAmount.toLocaleString()}</span>
                        <span className="pixel-text text-xs text-gray-400">MAX: {maxBet}</span>
                    </div>
                    {/* Quick amounts */}
                    <div className="grid grid-cols-4 gap-1">
                        {[Math.floor(pot * 0.25), Math.floor(pot * 0.5), Math.floor(pot * 0.75), pot].map((v, i) => (
                            <button
                                key={i}
                                onClick={() => setRaiseAmount(Math.min(v, maxBet))}
                                className="pixel-text text-xs border border-gray-600 py-1 text-gray-300 hover:border-green-400"
                            >
                                {['¼', '½', '¾', 'POT'][i]}
                            </button>
                        ))}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <PixelButton variant="ghost" onClick={() => setShowRaise(false)}>◄ TILBAGE</PixelButton>
                        <PixelButton variant="primary" onClick={() => action('raise', raiseAmount)} disabled={raiseAmount <= 0}>
                            RAISE {raiseAmount > 0 ? raiseAmount.toLocaleString() : ''}
                        </PixelButton>
                    </div>
                </PixelCard>
            )}

            {/* Rebuy — always available */}
            <PixelButton
                variant="secondary"
                onClick={() => action('rebuy')}
                className="w-full text-xs"
            >
                ↺ REBUY (+{game.rebuyAmount.toLocaleString()} {game.currencyName})
            </PixelButton>
        </div>
    );
}
