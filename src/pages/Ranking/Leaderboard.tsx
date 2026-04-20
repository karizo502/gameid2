import React from 'react';
import { MagicCard } from '../../components/UI';
import { Trophy, Medal } from 'lucide-react';

export const Leaderboard: React.FC = () => {
  const players = [
    { rank: 1, name: 'Aurelius', score: 98500, title: 'Grandmaster' },
    { rank: 2, name: 'Vespera', score: 92400, title: 'Warlord' },
    { rank: 3, name: 'Kaelthas', score: 88100, title: 'Sentinel' },
    { rank: 4, name: 'Luna_Moon', score: 85200, title: 'Gladiator' },
    { rank: 5, name: 'Stormbringer', score: 81000, title: 'Gladiator' },
    { rank: 6, name: 'IronClad', score: 79500, title: 'Veteran' },
  ];

  return (
    <div className="ranking-page">
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <Trophy size={48} color="var(--color-gold)" style={{ marginBottom: '10px' }} />
        <h2 style={{ fontSize: '1.5rem' }}>Global Rankings</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Season of the Phoenix</p>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <GoldTag label="OVERALL" active />
        <GoldTag label="QUESTS" />
        <GoldTag label="PVP" />
      </div>

      <MagicCard>
        {players.map((player, index) => (
          <div key={player.name} style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '15px', 
            padding: '12px 0',
            borderBottom: index === players.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.05)'
          }}>
            <div style={{ 
              width: '30px', 
              fontSize: '1.1rem', 
              fontWeight: 700, 
              color: index < 3 ? 'var(--color-gold)' : 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {index === 0 ? <Medal size={20} /> : index + 1}
            </div>
            
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, margin: 0 }}>{player.name}</p>
              <p style={{ fontSize: '0.7rem', color: 'var(--color-gold)', letterSpacing: '1px', textTransform: 'uppercase' }}>{player.title}</p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <p style={{ fontWeight: 700, margin: 0 }}>{player.score.toLocaleString()}</p>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>pts</p>
            </div>
          </div>
        ))}
      </MagicCard>

      <div style={{ marginTop: '20px' }}>
        <MagicCard style={{ background: 'rgba(212, 175, 55, 0.1)', borderColor: 'var(--color-gold)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ width: '30px', fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-gold)', textAlign: 'center' }}>
              452
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, margin: 0 }}>You (Hero)</p>
              <p style={{ fontSize: '0.7rem', color: 'var(--color-gold)' }}>INITIATE</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontWeight: 700, margin: 0 }}>1,250</p>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>pts</p>
            </div>
          </div>
        </MagicCard>
      </div>
    </div>
  );
};

const GoldTag = ({ label, active = false }: { label: string, active?: boolean }) => (
  <div style={{ 
    padding: '6px 16px', 
    borderRadius: '20px', 
    border: `1px solid ${active ? 'var(--color-gold)' : 'rgba(255,255,255,0.1)'}`,
    background: active ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
    color: active ? 'var(--color-gold)' : 'var(--text-secondary)',
    fontSize: '0.7rem',
    fontWeight: 700,
    cursor: 'pointer'
  }}>
    {label}
  </div>
);
