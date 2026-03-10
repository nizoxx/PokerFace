import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../hooks/useGame';
import { generateRoomCode } from '../lib/gameUtils';
import PixelCard from '../components/PixelCard';
import PixelButton from '../components/PixelButton';
import PixelInput from '../components/PixelInput';

type Screen = 'main' | 'create' | 'join';

export default function HomePage() {
    const navigate = useNavigate();
    const { createGame, joinGame } = useGame(null);
    const [screen, setScreen] = useState<Screen>('main');
    const [nickname, setNickname] = useState('');
    const [roomCode, setRoomCode] = useState('');
    const [currencyName, setCurrencyName] = useState('chips');
    const [startingStack, setStartingStack] = useState(1000);
    const [rebuyAmount, setRebuyAmount] = useState(500);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleCreate = async () => {
        if (!nickname.trim()) { setError('Indtast et nickname'); return; }
        if (!currencyName.trim()) { setError('Vælg valutanavn'); return; }
        setLoading(true);
        setError('');
        try {
            const code = generateRoomCode();
            await createGame(currencyName, startingStack, rebuyAmount, nickname, code);
            navigate(`/room/${code}`);
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : 'Fejl');
        } finally {
            setLoading(false);
        }
    };

    const handleJoin = async () => {
        if (!nickname.trim()) { setError('Indtast et nickname'); return; }
        if (roomCode.length < 6) { setError('Indtast rum-kode (6 tegn)'); return; }
        setLoading(true);
        setError('');
        try {
            await joinGame(roomCode.toUpperCase(), nickname);
            navigate(`/room/${roomCode.toUpperCase()}`);
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : 'Rum ikke fundet');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pixel-bg flex flex-col items-center justify-center p-4 gap-6">
            <div className="text-center">
                <h1 className="pixel-title text-4xl mb-2">POKER</h1>
                <h1 className="pixel-title text-4xl text-yellow-400">FACE</h1>
                <p className="pixel-text text-xs text-green-400 mt-3">♠ VIRTUAL MONEY MANAGER ♠</p>
            </div>

            {screen === 'main' && (
                <PixelCard className="w-full max-w-sm space-y-4">
                    <PixelButton variant="primary" onClick={() => setScreen('create')} className="w-full">
                        ► NYT SPIL
                    </PixelButton>
                    <PixelButton variant="secondary" onClick={() => setScreen('join')} className="w-full">
                        ► TILSLUT RUM
                    </PixelButton>
                    <PixelButton variant="ghost" onClick={() => navigate('/display')} className="w-full">
                        ► FÆLLES SKÆRM
                    </PixelButton>
                </PixelCard>
            )}

            {screen === 'create' && (
                <PixelCard className="w-full max-w-sm space-y-3">
                    <h2 className="pixel-text text-center text-yellow-400">NYT SPIL</h2>
                    <PixelInput label="NICKNAME" value={nickname} onChange={setNickname} placeholder="DIT NAVN" />
                    <PixelInput label="VALUTA" value={currencyName} onChange={setCurrencyName} placeholder="chips" />
                    <PixelInput label="STARTBEHOLDNING" type="number" value={String(startingStack)} onChange={v => setStartingStack(Number(v))} />
                    <PixelInput label="REBUY BELØB" type="number" value={String(rebuyAmount)} onChange={v => setRebuyAmount(Number(v))} />
                    {error && <p className="pixel-text text-xs text-red-400 text-center">{error}</p>}
                    <div className="flex gap-2 pt-2">
                        <PixelButton variant="ghost" onClick={() => { setScreen('main'); setError(''); }} className="flex-1">◄ TILBAGE</PixelButton>
                        <PixelButton variant="primary" onClick={handleCreate} disabled={loading} className="flex-1">
                            {loading ? '...' : 'START ►'}
                        </PixelButton>
                    </div>
                </PixelCard>
            )}

            {screen === 'join' && (
                <PixelCard className="w-full max-w-sm space-y-3">
                    <h2 className="pixel-text text-center text-yellow-400">TILSLUT RUM</h2>
                    <PixelInput label="NICKNAME" value={nickname} onChange={setNickname} placeholder="DIT NAVN" />
                    <PixelInput
                        label="RUM-KODE"
                        value={roomCode}
                        onChange={v => setRoomCode(v.toUpperCase())}
                        placeholder="ABC123"
                        maxLength={6}
                    />
                    {error && <p className="pixel-text text-xs text-red-400 text-center">{error}</p>}
                    <div className="flex gap-2 pt-2">
                        <PixelButton variant="ghost" onClick={() => { setScreen('main'); setError(''); }} className="flex-1">◄ TILBAGE</PixelButton>
                        <PixelButton variant="primary" onClick={handleJoin} disabled={loading} className="flex-1">
                            {loading ? '...' : 'JOIN ►'}
                        </PixelButton>
                    </div>
                </PixelCard>
            )}
        </div>
    );
}
