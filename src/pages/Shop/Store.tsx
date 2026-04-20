import React from 'react';
import { MagicCard, GoldButton } from '../../components/UI';
import { ShoppingBag, Sparkles, Gem } from 'lucide-react';
import rewardImg from '../../assets/reward_item.png';

export const Store: React.FC = () => {
  const items = [
    { name: 'Crystal Chest', price: 500, type: 'Loot', rarity: 'rare' },
    { name: 'Golden Scimitar', price: 1200, type: 'Weapon', rarity: 'legendary' },
    { name: 'Phoenix Wing', price: 800, type: 'Utility', rarity: 'epic' },
    { name: 'Glow Potion', price: 150, type: 'Consumable', rarity: 'common' }
  ];

  return (
    <div className="store-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Magic Store</h2>
        <div style={{ display: 'flex', gap: '5px', color: 'var(--color-gold)', fontWeight: 600 }}>
          <Gem size={20} /> 1,250
        </div>
      </div>

      <MagicCard title="Featured Items">
        <div style={{ display: 'flex', gap: '15px', overflowX: 'auto', paddingBottom: '10px' }}>
          <div style={{ minWidth: '150px', textAlign: 'center' }}>
            <div className="magic-glow" style={{ height: '120px', background: 'rgba(212, 175, 55, 0.05)', borderRadius: '12px', marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={rewardImg} alt="Special" style={{ width: '80%' }} />
            </div>
            <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>Ancient Vault</p>
            <p style={{ color: 'var(--color-gold)', fontSize: '0.8rem' }}>2,500 🪙</p>
          </div>
          <div style={{ minWidth: '150px', textAlign: 'center' }}>
            <div style={{ height: '120px', background: 'rgba(139, 92, 246, 0.05)', borderRadius: '12px', marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Sparkles size={40} color="var(--color-magic)" />
            </div>
            <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>Aura of Might</p>
            <p style={{ color: 'var(--color-gold)', fontSize: '0.8rem' }}>1,800 🪙</p>
          </div>
        </div>
      </MagicCard>

      <h3 style={{ fontSize: '1rem', marginBottom: '15px', marginTop: '20px' }}>All Items</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {items.map(item => (
          <MagicCard key={item.name} style={{ padding: '12px' }}>
            <div style={{ height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', marginBottom: '10px' }}>
               {item.type === 'Weapon' ? <Shield size={30} /> : <ShoppingBag size={30} />}
            </div>
            <p style={{ fontSize: '0.8rem', fontWeight: 600, margin: 0 }}>{item.name}</p>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>{item.type}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <span style={{ color: 'var(--color-gold)', fontWeight: 700, fontSize: '0.9rem' }}>{item.price}</span>
               <GoldButton variant="outline" style={{ padding: '4px 8px', fontSize: '0.7rem' }}>Buy</GoldButton>
            </div>
          </MagicCard>
        ))}
      </div>
    </div>
  );
};

const Shield = ({ size }: { size: number }) => (
  <div style={{ color: 'var(--color-gold)' }}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  </div>
);
