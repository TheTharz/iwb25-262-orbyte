import React, { createContext, useState, type ReactNode, useContext } from "react";
import { storageManagement } from "./storageManagement";

interface AuthContextType {
  role: string | null;
  token: string | null;
  setAuth: (role: string, token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<string | null>(storageManagement.get("ROLE"));
  const [token, setToken] = useState<string | null>(storageManagement.get("AUTHTOKEN"));

  const setAuth = (Role: string, Token: string) => {
    //alert(Role);
    setRole(Role);
    setToken(Token);
    storageManagement.set("AUTHTOKEN", Token);
    storageManagement.set("ROLE", Role);
  };

  const logout = () => {
    setRole(null);
    setToken(null);
    storageManagement.delete("AUTHTOKEN");
    storageManagement.delete("ROLE");
  };

  return (
    <AuthContext.Provider value={{ role, token, setAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
