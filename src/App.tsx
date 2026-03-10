import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useSearchParams } from 'react-router-dom';
import HomePage from './pages/HomePage';
import RoomPage from './pages/RoomPage';
import DisplayPage from './pages/DisplayPage';

// Helper to auto-redirect QR code join links: /?join=ROOMCODE → joins room
function QRJoinRedirect() {
    const navigate = useNavigate();
    const [params] = useSearchParams();
    useEffect(() => {
        const code = params.get('join');
        if (code) navigate('/', { replace: true, state: { joinCode: code } });
    }, [navigate, params]);
    return null;
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<><QRJoinRedirect /><HomePage /></>} />
                <Route path="/room/:code" element={<RoomPage />} />
                <Route path="/display" element={<DisplayPage />} />
            </Routes>
        </BrowserRouter>
    );
}
