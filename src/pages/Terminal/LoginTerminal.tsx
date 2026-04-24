import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { ShieldCheck, Loader2, Zap } from 'lucide-react';
import terminalBg from '../../assets/terminal_bg.png';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const LoginTerminal: React.FC = () => {
  const [sessionId] = useState(() => Math.random().toString(36).substring(2, 11));
  const [status, setStatus] = useState<'waiting' | 'scanned' | 'authorized'>('waiting');
  const [heroData, setHeroData] = useState<any>(null);

  const { register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      // Check if the event is for our specific session
      if (e.key === `gameid_auth_${sessionId}` && e.newValue) {
        const data = JSON.parse(e.newValue);
        if (data.status === 'confirmed') {
          setHeroData(data.user);
          setStatus('authorized');
          // Clean up storage
          localStorage.removeItem(e.key);
        } else if (data.status === 'scanned') {
          setStatus('scanned');
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [sessionId]);

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      backgroundImage: `url(${terminalBg})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--color-ivory)',
      fontFamily: 'var(--font-title)',
      overflow: 'hidden',
      position: 'relative'
    }}>
      {/* Background Overlay */}
      <div style={{ 
        position: 'absolute', 
        inset: 0, 
        background: 'radial-gradient(circle, rgba(8,10,12,0.6) 0%, rgba(8,10,12,0.95) 100%)',
        zIndex: 1
      }}></div>

      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', maxWidth: '600px' }}>
        {status === 'waiting' && (
          <div className="float">
            <h1 className="gold-gradient" style={{ fontSize: '3rem', marginBottom: '10px' }}>QUEST FOR AETHER</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '40px', letterSpacing: '4px' }}>ACCESS TERMINAL</p>
            
            <div style={{ 
              background: '#fff', 
              padding: '24px', 
              borderRadius: '24px', 
              display: 'inline-block',
              boxShadow: '0 0 40px rgba(212, 175, 55, 0.4)',
              border: '4px solid var(--color-gold)'
            }}>
              <QRCodeSVG value={`gameid_session:${sessionId}`} size={250} />
            </div>
            
            <div style={{ marginTop: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px' }}>
              <Loader2 className="animate-spin" size={20} color="var(--color-gold)" />
              <p style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Waiting for Hero ID...</p>
            </div>
          </div>
        )}

        {status === 'scanned' && (
          <div>
            <Zap className="animate-pulse" size={64} color="var(--color-gold)" style={{ margin: '0 auto 20px' }} />
            <h2 className="gold-gradient" style={{ fontSize: '2.5rem' }}>HERO DETECTED</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Establishing secure link. Please confirm on your device.</p>
          </div>
        )}

        {status === 'authorized' && (
          <div className="magic-glow" style={{ padding: '40px', background: 'rgba(212, 175, 55, 0.1)', borderRadius: '32px', border: '1px solid var(--color-gold)' }}>
            <ShieldCheck size={80} color="var(--color-gold)" style={{ margin: '0 auto 20px' }} />
            <h2 className="gold-gradient" style={{ fontSize: '3rem', marginBottom: '10px' }}>ACCESS GRANTED</h2>
            <p style={{ fontSize: '1.2rem', marginBottom: '5px' }}>WELCOME BACK, <span style={{ color: '#fff' }}>{heroData?.heroId}</span></p>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-gold)', textTransform: 'uppercase' }}>REALM: {heroData?.realm}</p>
            
            <div style={{ marginTop: '30px' }}>
              <button className="btn-primary" onClick={() => { if(heroData) { register(heroData); navigate('/'); } }}>
                ENTER THE WORLD
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Decorative Borders */}
      <div style={{ position: 'absolute', top: '40px', left: '40px', width: '200px', height: '2px', background: 'linear-gradient(90deg, var(--color-gold), transparent)', zIndex: 10 }}></div>
      <div style={{ position: 'absolute', bottom: '40px', right: '40px', width: '200px', height: '2px', background: 'linear-gradient(270deg, var(--color-gold), transparent)', zIndex: 10 }}></div>
    </div>
  );
};
