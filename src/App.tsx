import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useSearchParams } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import RoomPage from './pages/RoomPage';
import DisplayPage from './pages/DisplayPage';

// Auto-redirect QR join links: /?join=ROOMCODE → /play with join state
function QRJoinRedirect() {
    const navigate = useNavigate();
    const [params] = useSearchParams();
    useEffect(() => {
        const code = params.get('join');
        if (code) navigate('/play', { replace: true, state: { joinCode: code } });
    }, [navigate, params]);
    return null;
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<><QRJoinRedirect /><LandingPage /></>} />
                <Route path="/play" element={<HomePage />} />
                <Route path="/room/:code" element={<RoomPage />} />
                <Route path="/display" element={<DisplayPage />} />
            </Routes>
        </BrowserRouter>
    );
}
