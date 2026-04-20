import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { GoldButton, MagicCard } from '../../components/UI';
import { Shield, Sparkles, User, Globe } from 'lucide-react';

export const Register: React.FC = () => {
  const [heroId, setHeroId] = useState('');
  const [realm, setRealm] = useState('Aetheria');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroId) return alert("Please enter your Hero ID");

    register({
      heroId,
      realm,
      lvl: 1,
      balance: 1000,
      avatarUrl: '/src/assets/avatar.png'
    });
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
        <div className="magic-glow float" style={{ 
          width: '80px', 
          height: '80px', 
          background: 'var(--color-gold)', 
          borderRadius: '50%', 
          margin: '0 auto 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-obsidian)'
        }}>
          <Shield size={40} />
        </div>
        <h1 className="gold-gradient" style={{ fontSize: '2rem', marginBottom: '10px' }}>Create Identity</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Welcome to the GameID Multiverse</p>
      </div>

      <MagicCard>
        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-gold)', fontSize: '0.8rem', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase' }}>
              <User size={14} /> Hero Identifier
            </label>
            <input 
              type="text" 
              placeholder="e.g. ShadowBlade_X"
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

          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-gold)', fontSize: '0.8rem', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase' }}>
              <Globe size={14} /> Starting Realm
            </label>
            <select 
              value={realm}
              onChange={(e) => setRealm(e.target.value)}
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
            >
              <option value="Aetheria">Aetheria (The Sky Kingdom)</option>
              <option value="Dreadfall">Dreadfall (The Dark Woods)</option>
              <option value="IronPeak">IronPeak (The Industrial Core)</option>
            </select>
          </div>

          <GoldButton fullWidth type="submit" style={{ marginTop: '10px' }}>
            <Sparkles size={18} /> Awaken Hero
          </GoldButton>
        </form>
      </MagicCard>

      <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
        Already a Hero? <Link to="/login" style={{ color: 'var(--color-gold)', textDecoration: 'none', fontWeight: 600 }}>Enter the Realm</Link>
      </p>
    </div>
  );
};
