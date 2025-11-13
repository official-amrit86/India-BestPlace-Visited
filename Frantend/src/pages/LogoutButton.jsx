import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout as logoutAction } from "../features//auth/authSlice"; // अगर Redux use कर रहे हों

export default function LogoutButton() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    // 1) Clear localStorage/sessionStorage
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user"); // अगर आप user info save कर रहे हैं

    // 2) Clear Redux state (optional)
    dispatch(logoutAction());

    // 3) Redirect to login page
    navigate("/login", { replace: true });
  };

  return (
    <button
      onClick={handleLogout}
     className="px-3 py-2 w-20 bg-blue-500 text-white rounded shadow-[0_4px_0_#b91c1c] hover:translate-y-[2px] hover:shadow-[0_2px_0_#b91c1c] active:translate-y-[3px] active:shadow-none transition-all duration-150 ease-in-out"
  aria-label="Logout"
    >
Logout
     
      {/* <img src="./src/assets/Logout.png" alt="Logout" /> */}
    </button>
  );
}
