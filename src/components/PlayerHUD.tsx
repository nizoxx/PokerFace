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
        <div className="border-t-2 border-green-900/60 bg-black/95 px-4 pt-3 pb-5 space-y-3">
            {/* Balance bar */}
            <div className="flex justify-between items-center px-1 pb-1 border-b border-gray-900">
                <span className="pixel-text text-xs text-gray-600 tracking-widest">BEHOLDNING</span>
                <span className="pixel-title text-base text-green-400 tabular-nums">
                    {me.balance.toLocaleString()}
                    <span className="pixel-text text-xs text-gray-500 ml-1.5">{game.currencyName}</span>
                </span>
            </div>

            {!isMyTurn && (
                <p className="pixel-text text-sm text-center text-gray-700 py-4 tracking-widest">
                    ⌛ VENTER PÅ DIN TUR...
                </p>
            )}

            {isMyTurn && !showRaise && (
                <div className="space-y-2.5">
                    {/* Main actions row */}
                    <div className="grid grid-cols-3 gap-2.5">
                        <PixelButton variant="danger" onClick={() => action('fold')} className="py-5 text-sm font-bold">
                            ✕ FOLD
                        </PixelButton>
                        <PixelButton variant="ghost" onClick={() => action('check')} className="py-5 text-sm border-gray-600 hover:border-gray-400 hover:text-gray-200">
                            CHECK
                        </PixelButton>
                        <PixelButton variant="secondary" onClick={() => action('call')} className="py-5 text-sm font-bold">
                            CALL
                        </PixelButton>
                    </div>
                    {/* Raise + All-in row */}
                    <div className="grid grid-cols-2 gap-2.5">
                        <PixelButton
                            variant="raise"
                            onClick={() => { setShowRaise(true); setRaiseAmount(Math.min(100, maxBet)); }}
                            className="py-5 text-sm font-bold"
                        >
                            ▲ RAISE
                        </PixelButton>
                        <PixelButton
                            variant="allin"
                            onClick={() => action('allin')}
                            disabled={me.balance === 0}
                            className="py-5 text-sm font-bold"
                        >
                            ALL-IN ♦
                        </PixelButton>
                    </div>
                </div>
            )}

            {isMyTurn && showRaise && (
                <PixelCard className="space-y-3" glow="amber">
                    {/* Amount display */}
                    <div className="flex justify-between items-center">
                        <p className="pixel-text text-xs text-amber-500 tracking-widest uppercase">Raise beløb</p>
                        <span className="pixel-title text-xl text-amber-300 tabular-nums">
                            {raiseAmount.toLocaleString()}
                        </span>
                    </div>

                    {/* Slider */}
                    <input
                        type="range"
                        min={0}
                        max={maxBet}
                        step={25}
                        value={raiseAmount}
                        onChange={e => setRaiseAmount(Number(e.target.value))}
                        className="w-full"
                    />
                    <div className="flex justify-between pixel-text text-xs text-gray-600">
                        <span>0</span>
                        <span>MAX {maxBet.toLocaleString()}</span>
                    </div>

                    {/* Quick amounts */}
                    <div className="grid grid-cols-4 gap-2">
                        {[
                            { label: '¼ POT', val: Math.floor(pot * 0.25) },
                            { label: '½ POT', val: Math.floor(pot * 0.5) },
                            { label: '¾ POT', val: Math.floor(pot * 0.75) },
                            { label: 'POT',   val: pot },
                        ].map(({ label, val }) => (
                            <button
                                key={label}
                                onClick={() => setRaiseAmount(Math.min(val, maxBet))}
                                className="pixel-text text-xs border-2 border-amber-900/60 bg-amber-950/30 py-3 text-amber-400 hover:bg-amber-900/50 hover:border-amber-700 rounded-sm transition-all"
                            >
                                {label}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                        <PixelButton variant="ghost" onClick={() => setShowRaise(false)} className="py-4">
                            ◄ TILBAGE
                        </PixelButton>
                        <PixelButton
                            variant="raise"
                            onClick={() => action('raise', raiseAmount)}
                            disabled={raiseAmount <= 0}
                            className="py-4"
                        >
                            RAISE {raiseAmount > 0 ? raiseAmount.toLocaleString() : '—'}
                        </PixelButton>
                    </div>
                </PixelCard>
            )}

            {/* Rebuy — always visible */}
            <PixelButton
                variant="secondary"
                onClick={() => action('rebuy')}
                className="w-full py-3.5"
            >
                ↺ REBUY &nbsp;+{game.rebuyAmount.toLocaleString()} {game.currencyName}
            </PixelButton>
        </div>
    );
}
