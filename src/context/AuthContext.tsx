import React, { createContext, useContext, useState, useEffect } from 'react';

interface UserProfile {
  heroId: string;
  realm: string;
  lvl: number;
  balance: number;
  avatarUrl: string;
}

interface AuthContextType {
  user: UserProfile | null;
  login: (heroId: string) => void;
  register: (profile: UserProfile) => void;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('gameid_hero');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (heroId: string) => {
    // Mock login logic: if registered, load it
    const savedUser = localStorage.getItem('gameid_hero');
    if (savedUser) {
      const profile = JSON.parse(savedUser);
      if (profile.heroId === heroId) {
        setUser(profile);
        return;
      }
    }
    alert("Hero not found in this realm.");
  };

  const register = (profile: UserProfile) => {
    localStorage.setItem('gameid_hero', JSON.stringify(profile));
    setUser(profile);
  };

  const logout = () => {
    // localStorage.removeItem('gameid_hero'); // Keep it for persistence
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
