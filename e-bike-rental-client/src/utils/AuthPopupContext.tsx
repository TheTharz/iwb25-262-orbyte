import React, { createContext, useContext, useState, type ReactNode } from "react";

type AuthPopupType = "signIn" | "signUp" | null;

interface AuthPopupContextType {
  openSignIn: () => void;
  openSignUp: () => void;
  closePopup: () => void;
  currentPopup: AuthPopupType;
}

const AuthPopupContext = createContext<AuthPopupContextType | undefined>(undefined);

export const AuthPopupProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentPopup, setCurrentPopup] = useState<AuthPopupType>(null);

  const openSignIn = () => setCurrentPopup("signIn");
  const openSignUp = () => setCurrentPopup("signUp");
  const closePopup = () => setCurrentPopup(null);

  return (
    <AuthPopupContext.Provider value={{ openSignIn, openSignUp, closePopup, currentPopup }}>
      {children}
    </AuthPopupContext.Provider>
  );
};

export const useAuthPopup = () => {
  const context = useContext(AuthPopupContext);
  if (!context) throw new Error("useAuthPopup must be used within AuthPopupProvider");
  return context;
};
