import { NavLink, Outlet } from 'react-router-dom';
import { Home, Users, ShoppingBag, Trophy, Scan } from 'lucide-react';

export const MobileLayout: React.FC = () => {
  return (
    <div className="mobile-container">
      {/* Top Bar / Balance */}
      <header style={{ 
        padding: '16px 20px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        background: 'var(--color-obsidian)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderBottom: '1px solid rgba(212, 175, 55, 0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '32px', height: '32px', background: 'var(--color-gold)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: 'var(--color-obsidian)', fontWeight: 'bold' }}>G</span>
          </div>
          <h1 style={{ fontSize: '1.2rem', margin: 0 }} className="gold-gradient">GameID</h1>
        </div>
        
        <div className="glass-panel" style={{ padding: '4px 12px', display: 'flex', alignItems: 'center', gap: '6px', borderRadius: '20px' }}>
          <span style={{ color: 'var(--color-gold)', fontSize: '0.9rem' }}>🪙</span>
          <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>1,250</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '20px', paddingBottom: '90px' }}>
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav style={{ 
        position: 'fixed', 
        bottom: 0, 
        left: '50%', 
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: '480px',
        padding: '8px 12px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        background: 'var(--color-glass)',
        backdropFilter: 'blur(15px)',
        borderTop: '1px solid rgba(212, 175, 55, 0.2)',
        zIndex: 1000,
        boxShadow: '0 -4px 20px rgba(0,0,0,0.5)'
      }}>
        <div style={{ display: 'flex', flex: 1, justifyContent: 'space-around', paddingBottom: '4px' }}>
          <NavigationItem to="/" icon={<Home size={22} />} label="Home" />
          <NavigationItem to="/social" icon={<Users size={22} />} label="Social" />
        </div>

        {/* Central Scan Jewel */}
        <NavLink to="/scan" style={{ 
          marginBottom: '10px',
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--color-gold-light), var(--color-gold-dark))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-obsidian)',
          boxShadow: '0 0 20px var(--color-gold)',
          border: '3px solid var(--color-obsidian)',
          zIndex: 1001,
          transition: 'all 0.3s ease',
          textDecoration: 'none'
        }}
        className={({ isActive }) => isActive ? 'magic-glow' : ''}
        >
          <Scan size={32} />
        </NavLink>

        <div style={{ display: 'flex', flex: 1, justifyContent: 'space-around', paddingBottom: '4px' }}>
          <NavigationItem to="/ranking" icon={<Trophy size={22} />} label="Ranking" />
          <NavigationItem to="/shop" icon={<ShoppingBag size={22} />} label="Shop" />
        </div>
      </nav>
    </div>
  );
};

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
}

const NavigationItem: React.FC<NavItemProps> = ({ to, icon, label }) => {
  return (
    <NavLink 
      to={to} 
      style={({ isActive }) => ({
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
        color: isActive ? 'var(--color-gold)' : 'var(--text-secondary)',
        textDecoration: 'none',
        transition: 'all 0.3s ease',
      })}
    >
      <div>{icon}</div>
      <span style={{ fontSize: '0.65rem', fontWeight: 600, textTransform: 'uppercase' }}>{label}</span>
    </NavLink>
  );
};
