import React from 'react';
import { MagicCard } from '../../components/UI';
import { MessageSquare, Heart, Share2, Award } from 'lucide-react';
import avatarImg from '../../assets/avatar.png';
import rewardImg from '../../assets/reward_item.png';

export const Feed: React.FC = () => {
  const posts = [
    {
      id: 1,
      user: 'Eldorin the Wise',
      avatar: avatarImg,
      action: 'just looted a Legendary Chest!',
      content: rewardImg,
      time: '2h ago',
      likes: 124,
      comments: 12
    },
    {
      id: 2,
      user: 'ShadowBlade',
      avatar: avatarImg,
      action: 'reached Level 50 in Quest for Aether',
      content: null,
      time: '4h ago',
      likes: 89,
      comments: 5
    }
  ];

  return (
    <div className="feed-page">
      <h2 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Social Feed</h2>
      
      {posts.map(post => (
        <MagicCard key={post.id} className="feed-item">
          <div style={{ display: 'flex', gap: '12px', marginBottom: '15px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid var(--color-gold)', overflow: 'hidden' }}>
              <img src={post.avatar} alt={post.user} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div>
              <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{post.user}</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{post.action} • {post.time}</p>
            </div>
          </div>

          {post.content && (
            <div style={{ borderRadius: 'var(--radius-sm)', overflow: 'hidden', marginBottom: '15px' }}>
              <img src={post.content} alt="Loot" style={{ width: '100%', maxHeight: '250px', objectFit: 'contain' }} />
            </div>
          )}

          <div style={{ display: 'flex', gap: '20px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
              <Heart size={18} /> <span style={{ fontSize: '0.8rem' }}>{post.likes}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
              <MessageSquare size={18} /> <span style={{ fontSize: '0.8rem' }}>{post.comments}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', marginLeft: 'auto' }}>
              <Share2 size={18} />
            </div>
          </div>
        </MagicCard>
      ))}
      
      <div style={{ position: 'fixed', bottom: '110px', right: '20px', zIndex: 10 }}>
        <button className="magic-glow" style={{ 
          width: '56px', 
          height: '56px', 
          borderRadius: '50%', 
          background: 'var(--color-gold)', 
          color: 'var(--color-obsidian)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 15px rgba(0,0,0,0.5)'
        }}>
          <Award size={28} />
        </button>
      </div>
    </div>
  );
};
