import React from 'react';
import { GoldButton } from '../../components/UI';
import { useAuth } from '../../context/AuthContext';
import { Edit3, Grid, List, Activity } from 'lucide-react';
import avatarImg from '../../assets/avatar.png';

export const Profile: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <div className="profile-page">
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <div className="magic-glow" style={{ 
            width: '120px', 
            height: '120px', 
            borderRadius: '50%', 
            border: '3px solid var(--color-gold)', 
            overflow: 'hidden',
            margin: '0 auto 15px'
          }}>
            <img src={user?.avatarUrl || avatarImg} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <button style={{ 
            position: 'absolute', 
            bottom: '15px', 
            right: 0, 
            background: 'var(--color-gold)', 
            color: 'var(--color-obsidian)',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid var(--color-obsidian)'
          }}>
            <Edit3 size={16} />
          </button>
        </div>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '5px' }}>{user?.heroId || 'Unknown Hero'}</h2>
        <p style={{ color: 'var(--color-gold)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '15px' }}>RANK: INITIATE • LVL {user?.lvl || 1} • {user?.realm || 'The Void'}</p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
          <GoldButton variant="outline" style={{ padding: '8px 20px' }} onClick={logout}>
            Logout
          </GoldButton>
          <GoldButton style={{ padding: '8px 20px' }}>
            Edit Avatar
          </GoldButton>
        </div>
      </header>

      <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: '20px' }}>
        <TabItem label="Collection" icon={<Grid size={18} />} active />
        <TabItem label="History" icon={<List size={18} />} />
        <TabItem label="Stats" icon={<Activity size={18} />} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => (
          <div key={i} style={{ 
            aspectRatio: '1/1', 
            background: 'rgba(212, 175, 55, 0.05)', 
            border: '1px solid rgba(212, 175, 55, 0.1)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-gold)',
            opacity: 0.5
          }}>
            <Activity size={24} />
          </div>
        ))}
      </div>
    </div>
  );
};

const TabItem = ({ label, icon, active = false }: { label: string, icon: React.ReactNode, active?: boolean }) => (
  <div style={{ 
    flex: 1, 
    textAlign: 'center', 
    padding: '12px 0', 
    color: active ? 'var(--color-gold)' : 'var(--text-secondary)',
    borderBottom: active ? '2px solid var(--color-gold)' : 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    cursor: 'pointer'
  }}>
    {icon}
    <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{label}</span>
  </div>
);
