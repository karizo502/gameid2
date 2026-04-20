import React from 'react';
import { MagicCard, GoldButton } from '../../components/UI';
import { Play, Flame, Shield, Zap } from 'lucide-react';
import gameBanner from '../../assets/game_banner.png';

export const Home: React.FC = () => {
  return (
    <div className="home-page">
      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>Welcome back, Hero</h2>
        <div className="magic-glow" style={{ position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden', height: '200px' }}>
          <img 
            src={gameBanner} 
            alt="Feature Game" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{ 
            position: 'absolute', 
            bottom: 0, 
            left: 0, 
            right: 0, 
            padding: '20px', 
            background: 'linear-gradient(transparent, rgba(8,10,12,0.9))',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end'
          }}>
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-gold)', fontWeight: 600 }}>FEATURED GAME</p>
              <h3 style={{ margin: 0 }}>Quest for Aether</h3>
            </div>
            <GoldButton>
              <Play size={18} fill="currentColor" /> Play
            </GoldButton>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Active Quests</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--color-gold)' }}>View All</span>
        </div>
        
        <MagicCard title="Daily Challenge">
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            <div style={{ padding: '10px', background: 'rgba(212, 175, 55, 0.1)', borderRadius: '12px', color: 'var(--color-gold)' }}>
              <Flame size={24} />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600 }}>Slayer of Shadows</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Defeat 10 monsters in any game</p>
              <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', marginTop: '8px' }}>
                <div style={{ width: '60%', height: '100%', background: 'var(--color-gold)', borderRadius: '3px' }}></div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>6/10</p>
            </div>
          </div>
        </MagicCard>
      </section>

      <section>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '12px' }}>Quick Stats</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <MagicCard className="magic-glow" style={{ padding: '15px' }}>
            <Shield size={20} color="var(--color-gold)" style={{ marginBottom: '8px' }} />
            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>PRESTIGE</p>
            <h4 style={{ fontSize: '1.2rem', margin: 0 }}>Level 24</h4>
          </MagicCard>
          <MagicCard style={{ padding: '15px' }}>
            <Zap size={20} color="var(--color-gold)" style={{ marginBottom: '8px' }} />
            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>ACHIEVEMENTS</p>
            <h4 style={{ fontSize: '1.2rem', margin: 0 }}>42 / 100</h4>
          </MagicCard>
        </div>
      </section>
    </div>
  );
};
