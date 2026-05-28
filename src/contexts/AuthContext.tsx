import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { AuthDB, User } from '../services/db';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const current = await AuthDB.current();
      setUser(current);
      setLoading(false);
    })();
  }, []);

  const login = async (email: string, password: string) => {
    const u = await AuthDB.login(email, password);
    setUser(u);
  };

  const register = async (email: string, password: string, name: string) => {
    const u = await AuthDB.register(email, password, name);
    setUser(u);
  };

  const logout = async () => {
    await AuthDB.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
