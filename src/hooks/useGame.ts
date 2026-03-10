import { useEffect, useState, useCallback } from 'react';
import { ref, onValue, set, update, get } from 'firebase/database';
import { db } from '../lib/firebase';
import type { GameState, Player, GameAction } from '../types';
import { createInitialGameState, generatePlayerId } from '../lib/gameUtils';

export function useGame(roomCode: string | null) {
    const [game, setGame] = useState<GameState | null>(null);
    const [playerId] = useState(() => {
        const stored = sessionStorage.getItem('pokerface_player_id');
        if (stored) return stored;
        const id = generatePlayerId();
        sessionStorage.setItem('pokerface_player_id', id);
        return id;
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!roomCode) { setLoading(false); return; }
        const gameRef = ref(db, `games/${roomCode}`);
        const unsub = onValue(gameRef, (snap) => {
            setGame(snap.exists() ? snap.val() as GameState : null);
            setLoading(false);
        }, (err) => {
            setError(err.message);
            setLoading(false);
        });
        return () => unsub();
    }, [roomCode]);

    const createGame = useCallback(async (
        currencyName: string,
        startingStack: number,
        rebuyAmount: number,
        nickname: string,
        code: string,
    ) => {
        const state = createInitialGameState(code, currencyName, startingStack, rebuyAmount);
        const hostPlayer: Player = {
            id: playerId,
            nickname,
            balance: startingStack,
            totalBet: 0,
            isActive: true,
            isFolded: false,
            isAllIn: false,
            isHost: true,
        };
        state.players = [hostPlayer];
        await set(ref(db, `games/${code}`), state);
        return code;
    }, [playerId]);

    const joinGame = useCallback(async (code: string, nickname: string) => {
        const snap = await get(ref(db, `games/${code}`));
        if (!snap.exists()) throw new Error('Rum ikke fundet');
        const state = snap.val() as GameState;
        if (state.players.some((p: Player) => p.id === playerId)) return; // already in
        const newPlayer: Player = {
            id: playerId,
            nickname,
            balance: state.startingStack,
            totalBet: 0,
            isActive: true,
            isFolded: false,
            isAllIn: false,
            isHost: false,
        };
        const updatedPlayers = [...state.players, newPlayer];
        await update(ref(db, `games/${code}`), { players: updatedPlayers });
    }, [playerId]);

    const performAction = useCallback(async (action: GameAction) => {
        if (!game || !roomCode) return;
        const players = [...game.players];
        const playerIdx = players.findIndex(p => p.id === action.playerId);
        if (playerIdx === -1) return;

        let pot = game.pot;
        let nextPlayerIndex = game.currentPlayerIndex;

        switch (action.type) {
            case 'fold':
                players[playerIdx].isFolded = true;
                players[playerIdx].isActive = false;
                break;
            case 'check':
                // no change
                break;
            case 'call': {
                const callAmount = action.amount ?? 0;
                players[playerIdx].balance -= callAmount;
                players[playerIdx].totalBet += callAmount;
                pot += callAmount;
                break;
            }
            case 'raise': {
                const raiseAmount = action.amount ?? 0;
                players[playerIdx].balance -= raiseAmount;
                players[playerIdx].totalBet += raiseAmount;
                pot += raiseAmount;
                break;
            }
            case 'allin': {
                const allinAmount = players[playerIdx].balance;
                players[playerIdx].totalBet += allinAmount;
                pot += allinAmount;
                players[playerIdx].balance = 0;
                players[playerIdx].isAllIn = true;
                break;
            }
            case 'rebuy': {
                players[playerIdx].balance += game.rebuyAmount;
                break;
            }
        }

        // Advance to next active player
        if (action.type !== 'rebuy') {
            const activePlayers = players.filter(p => p.isActive && !p.isFolded && !p.isAllIn);
            if (activePlayers.length > 0) {
                let next = (game.currentPlayerIndex + 1) % players.length;
                while (!players[next].isActive || players[next].isFolded || players[next].isAllIn) {
                    next = (next + 1) % players.length;
                }
                nextPlayerIndex = next;
            }
        }

        await update(ref(db, `games/${roomCode}`), { players, pot, currentPlayerIndex: nextPlayerIndex });
    }, [game, roomCode]);

    const awardPot = useCallback(async (winnerIds: string[]) => {
        if (!game || !roomCode) return;
        const share = Math.floor(game.pot / winnerIds.length);
        const players = game.players.map(p =>
            winnerIds.includes(p.id)
                ? { ...p, balance: p.balance + share, isFolded: false, isAllIn: false, totalBet: 0, isActive: true }
                : { ...p, isFolded: false, isAllIn: false, totalBet: 0, isActive: p.balance > 0 }
        );
        await update(ref(db, `games/${roomCode}`), {
            players,
            pot: 0,
            sidePots: [],
            handNumber: game.handNumber + 1,
            round: 'preflop',
        });
    }, [game, roomCode]);

    const updateGameSettings = useCallback(async (patch: Partial<GameState>) => {
        if (!roomCode) return;
        await update(ref(db, `games/${roomCode}`), patch);
    }, [roomCode]);

    const me = game?.players.find(p => p.id === playerId) ?? null;

    return { game, me, playerId, loading, error, createGame, joinGame, performAction, awardPot, updateGameSettings };
}
