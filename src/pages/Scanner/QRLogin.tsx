import React, { useEffect, useRef, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { MagicCard, GoldButton } from '../../components/UI';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Scan, ShieldCheck, XCircle } from 'lucide-react';

export const QRLogin: React.FC = () => {
  const [scanResult, setScanResult] = useState<string | null>(null);
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Initialize scanner
    const scanner = new Html5QrcodeScanner(
      "reader",
      { 
        fps: 10, 
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0
      },
      /* verbose= */ false
    );

    scanner.render(onScanSuccess, onScanFailure);
    scannerRef.current = scanner;

    function onScanSuccess(decodedText: string) {
      if (decodedText.startsWith('gameid_session:')) {
        const sessionId = decodedText.split(':')[1];
        setScanResult(sessionId);
        
        // Notify terminal that it's being scanned
        localStorage.setItem(`gameid_auth_${sessionId}`, JSON.stringify({ status: 'scanned' }));
        scanner.clear();
      } else {
        console.warn("Unknown glyph detected");
      }
    }

    function onScanFailure() {
      // Common to have many failures while searching for QR code
    }

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(err => console.error("Failed to clear scanner", err));
      }
    };
  }, []);

  const { user } = useAuth();

  const handleConfirmLogin = () => {
    if (!scanResult || !user) return;

    // Broadcast authentication to the terminal
    const authData = {
      status: 'confirmed',
      user: user
    };

    localStorage.setItem(`gameid_auth_${scanResult}`, JSON.stringify(authData));
    
    alert(`Establishing connection to the other realm... Welcome, ${user.heroId}!`);
    navigate('/');
  };

  return (
    <div className="scanner-page">
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Magic Monocle</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Align the Glyph to reveal the Gateway</p>
      </div>

      <MagicCard>
        {!scanResult ? (
          <div style={{ position: 'relative' }}>
            <div id="reader" style={{ 
              width: '100%', 
              borderRadius: 'var(--radius-md)', 
              overflow: 'hidden',
              background: '#000',
              border: '2px solid var(--color-gold)'
            }}></div>
            <div style={{ 
              position: 'absolute', 
              top: '50%', 
              left: '50%', 
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'none',
              opacity: 0.3
            }}>
              <Scan size={100} color="var(--color-gold)" />
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <div className="magic-glow" style={{ 
              width: '80px', 
              height: '80px', 
              background: 'rgba(34, 197, 94, 0.1)', 
              borderRadius: '50%', 
              margin: '0 auto 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#22c55e',
              border: '2px solid #22c55e'
            }}>
              <ShieldCheck size={40} />
            </div>
            <h3 style={{ color: '#22c55e', marginBottom: '10px' }}>Gateway Detected!</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Realm Session identified. Confirm your presence to establish the link.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <GoldButton fullWidth onClick={handleConfirmLogin}>
                Confirm Access
              </GoldButton>
              <GoldButton variant="outline" onClick={() => window.location.reload()}>
                <XCircle size={18} /> Rescan
              </GoldButton>
            </div>
          </div>
        )}
      </MagicCard>

      <div style={{ marginTop: '20px' }}>
        <MagicCard title="Scanning Instructions">
          <ul style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', paddingLeft: '20px', lineHeight: '1.6' }}>
            <li>Open the GameID login page on your secondary device.</li>
            <li>Position the Magical Glyph within the center of the lens.</li>
            <li>Maintain steady focus until the link is established.</li>
          </ul>
        </MagicCard>
      </div>
    </div>
  );
};
