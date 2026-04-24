import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { MobileLayout } from './components/Layout/MobileLayout';
import { Home } from './pages/Dashboard/Home';
import { Feed } from './pages/Social/Feed';
import { Leaderboard } from './pages/Ranking/Leaderboard';
import { Store } from './pages/Shop/Store';
import { Profile } from './pages/Avatar/Profile';
import { Login } from './pages/Auth/Login';
import { Register } from './pages/Auth/Register';
import { QRLogin } from './pages/Scanner/QRLogin';
import { LoginTerminal } from './pages/Terminal/LoginTerminal';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  
  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-obsidian)' }}>
      <div className="magic-glow" style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid var(--color-gold)' }}></div>
    </div>
  );
  
  if (!user) return <Navigate to="/login" replace />;
  
  return <>{children}</>;
};

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/terminal" element={<LoginTerminal />} />

      {/* Protected App Routes */}
      <Route path="/" element={
        <ProtectedRoute>
          <MobileLayout />
        </ProtectedRoute>
      }>
        <Route index element={<Home />} />
        <Route path="social" element={<Feed />} />
        <Route path="ranking" element={<Leaderboard />} />
        <Route path="shop" element={<Store />} />
        <Route path="avatar" element={<Profile />} />
        <Route path="scan" element={<QRLogin />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
