import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { GoldButton, MagicCard } from '../../components/UI';
import { Key, User, Zap } from 'lucide-react';

export const Login: React.FC = () => {
  const [heroId, setHeroId] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(heroId);
    navigate('/');
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      padding: '20px',
      background: 'radial-gradient(circle at center, #1a1c24 0%, #080a0c 100%)'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ 
          width: '80px', 
          height: '80px', 
          background: 'rgba(212, 175, 55, 0.1)', 
          border: '2px solid var(--color-gold)',
          borderRadius: '50%', 
          margin: '0 auto 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-gold)'
        }}>
          <Key size={40} className="float" />
        </div>
        <h1 className="gold-gradient" style={{ fontSize: '2rem', marginBottom: '10px' }}>Return to Realm</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Validate your Hero Identity</p>
      </div>

      <MagicCard>
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-gold)', fontSize: '0.8rem', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase' }}>
              <User size={14} /> Hero ID
            </label>
            <input 
              type="text" 
              placeholder="Your Hero Name"
              value={heroId}
              onChange={(e) => setHeroId(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-primary)',
                outline: 'none',
                fontSize: '1rem'
              }}
            />
          </div>

          <GoldButton fullWidth type="submit">
            <Zap size={18} /> Enter Gateway
          </GoldButton>
        </form>
      </MagicCard>

      <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
        New to this world? <Link to="/register" style={{ color: 'var(--color-gold)', textDecoration: 'none', fontWeight: 600 }}>Forge Identity</Link>
      </p>
    </div>
  );
};
