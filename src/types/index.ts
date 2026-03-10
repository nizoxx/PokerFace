export type PlayerAction = 'fold' | 'check' | 'call' | 'raise' | 'allin' | 'rebuy';

export interface Player {
    id: string;
    nickname: string;
    balance: number;
    totalBet: number; // amount bet in current round
    isActive: boolean; // still in hand
    isFolded: boolean;
    isAllIn: boolean;
    isHost: boolean;
}

export interface BlindLevel {
    level: number;
    smallBlind: number;
    bigBlind: number;
    ante: number;
    durationMinutes: number;
}

export interface GameState {
    roomCode: string;
    status: 'lobby' | 'playing' | 'paused' | 'ended';
    currencyName: string;
    startingStack: number;
    rebuyAmount: number;
    pot: number;
    sidePots: number[];
    currentPlayerIndex: number;
    dealerIndex: number;
    blindLevel: number;
    blindTimer: number; // seconds remaining
    blindLevels: BlindLevel[];
    players: Player[];
    round: 'preflop' | 'flop' | 'turn' | 'river';
    handNumber: number;
}

export interface GameAction {
    type: PlayerAction;
    playerId: string;
    amount?: number;
    timestamp: number;
}
