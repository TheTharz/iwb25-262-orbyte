import React from "react";
import { useAuthPopup } from "./AuthPopupContext";
import SignInPopup from "../components/SignInPopup";
import SignUpPopup from "../components/SignUpPopup";

export const SignInPopupWrapper: React.FC = () => {
  const { currentPopup, closePopup, openSignUp } = useAuthPopup();
  return (
    <SignInPopup
      isOpen={currentPopup === "signIn"}
      onClose={closePopup}
      onSwitchToSignUp={openSignUp}
    />
  );
};

export const SignUpPopupWrapper: React.FC = () => {
  const { currentPopup, closePopup, openSignIn } = useAuthPopup();
  return (
    <SignUpPopup
      isOpen={currentPopup === "signUp"}
      onClose={closePopup}
      onSwitchToSignIn={openSignIn}
    />
  );
};
