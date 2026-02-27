import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: "user" | "admin";
  balance: number;
  totalBets: number;
  roi: number;
  memberSince: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  adminLogin: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string, name: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const mockUsers: (AuthUser & { password: string })[] = [
  { id: "u1", email: "carlos@betai.com", password: "Carlos2026!", name: "Carlos Mendoza", role: "user", balance: 1847.50, totalBets: 156, roi: 18.5, memberSince: "2025-06-15" },
  { id: "u2", email: "maria@betai.com", password: "Maria2026!", name: "María López", role: "user", balance: 2340.00, totalBets: 210, roi: 22.1, memberSince: "2025-04-20" },
  { id: "u3", email: "jorge@betai.com", password: "Jorge2026!", name: "Jorge Ramírez", role: "user", balance: 980.25, totalBets: 89, roi: 12.3, memberSince: "2025-08-10" },
  { id: "u4", email: "ana@betai.com", password: "Ana20260!", name: "Ana Castillo", role: "user", balance: 3120.80, totalBets: 302, roi: 28.7, memberSince: "2025-02-01" },
  { id: "u5", email: "pedro@betai.com", password: "Pedro2026!", name: "Pedro Sánchez", role: "user", balance: 567.90, totalBets: 45, roi: 8.2, memberSince: "2025-11-30" },
];

const ADMIN_USERNAME = "admin_betai";
const ADMIN_PASSWORD = "Guardian2026!BRM";

const adminUser: AuthUser = {
  id: "admin1",
  email: "admin@betai.com",
  name: "Admin BetAI",
  role: "admin",
  balance: 0,
  totalBets: 0,
  roi: 0,
  memberSince: "2024-01-01",
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("betai_token");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed);
      } catch { localStorage.removeItem("betai_token"); }
    }
  }, []);

  const persist = (u: AuthUser) => {
    setUser(u);
    localStorage.setItem("betai_token", JSON.stringify(u));
  };

  const login = async (email: string, password: string) => {
    await new Promise(r => setTimeout(r, 600));
    const found = mockUsers.find(u => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...userData } = found;
      persist(userData);
      return { success: true };
    }
    return { success: false, error: "Credenciales inválidas. Verifica tu email y contraseña." };
  };

  const adminLogin = async (username: string, password: string) => {
    await new Promise(r => setTimeout(r, 800));
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      persist(adminUser);
      return { success: true };
    }
    return { success: false, error: "Acceso denegado. Credenciales de administrador incorrectas." };
  };

  const register = async (email: string, password: string, name: string) => {
    await new Promise(r => setTimeout(r, 700));
    if (mockUsers.some(u => u.email === email)) {
      return { success: false, error: "Este email ya está registrado." };
    }
    const newUser: AuthUser = {
      id: `u${Date.now()}`,
      email, name, role: "user",
      balance: 100, totalBets: 0, roi: 0,
      memberSince: new Date().toISOString().split("T")[0],
    };
    persist(newUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("betai_token");
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isAdmin: user?.role === "admin",
      login, adminLogin, register, logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export { mockUsers };
