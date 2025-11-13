import React from "react";
import { FaGoogle, FaInstagram } from "react-icons/fa";

export default function OAuthButtons() {
  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:5000/api/auth/google"; // Backend Google route
  };

  const handleInstagramLogin = () => {
    window.location.href = "http://localhost:5000/api/auth/instagram"; // Backend Instagram route
  };

  return (
    <div className="mt-4 flex justify-evenly items-center gap-6">
      <button
        onClick={handleGoogleLogin}
        className="flex items-center justify-center "
      >
        <img src="./src/assets/Google.png" alt="Google" className="w-18 h-18" />
      </button>

      <button
        onClick={handleInstagramLogin}
        className="flex items-center justify-center "
      >
        <img
          src="./src/assets/Instagram.png"
          alt="Instagram"
          className="w-13 h-10 rounded-2xl"
        />
      </button>
    </div>
  );
}
