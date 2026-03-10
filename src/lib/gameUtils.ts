import type { GameState, BlindLevel } from '../types';

export function generateRoomCode(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

export function generatePlayerId(): string {
    return Math.random().toString(36).slice(2, 10).toUpperCase();
}

export const DEFAULT_BLIND_LEVELS: BlindLevel[] = [
    { level: 1, smallBlind: 25,  bigBlind: 50,   ante: 0,   durationMinutes: 20 },
    { level: 2, smallBlind: 50,  bigBlind: 100,  ante: 0,   durationMinutes: 20 },
    { level: 3, smallBlind: 75,  bigBlind: 150,  ante: 25,  durationMinutes: 20 },
    { level: 4, smallBlind: 100, bigBlind: 200,  ante: 25,  durationMinutes: 20 },
    { level: 5, smallBlind: 150, bigBlind: 300,  ante: 50,  durationMinutes: 20 },
    { level: 6, smallBlind: 200, bigBlind: 400,  ante: 50,  durationMinutes: 20 },
    { level: 7, smallBlind: 300, bigBlind: 600,  ante: 100, durationMinutes: 20 },
    { level: 8, smallBlind: 400, bigBlind: 800,  ante: 100, durationMinutes: 20 },
];

export function createInitialGameState(
    roomCode: string,
    currencyName: string,
    startingStack: number,
    rebuyAmount: number,
): GameState {
    return {
        roomCode,
        status: 'lobby',
        currencyName,
        startingStack,
        rebuyAmount,
        pot: 0,
        sidePots: [],
        currentPlayerIndex: 0,
        dealerIndex: 0,
        blindLevel: 0,
        blindTimer: DEFAULT_BLIND_LEVELS[0].durationMinutes * 60,
        blindLevels: DEFAULT_BLIND_LEVELS,
        players: [],
        round: 'preflop',
        handNumber: 0,
    };
}

export function getCurrentBlind(game: GameState): BlindLevel {
    return game.blindLevels[Math.min(game.blindLevel, game.blindLevels.length - 1)];
}

export function getActivePlayers(game: GameState) {
    return game.players.filter(p => p.isActive && !p.isFolded);
}
