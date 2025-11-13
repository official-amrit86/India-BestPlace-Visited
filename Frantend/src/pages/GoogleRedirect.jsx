import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../features/auth/authSlice";
function GoogleRedirect() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const ranOnce = useRef(false);

  useEffect(() => {
    if (ranOnce.current) return; // 👈 Prevent running twice in StrictMode
    ranOnce.current = true;

    const queryParams = new URLSearchParams(window.location.search);
    const token = queryParams.get("token");
    const user = queryParams.get("user");

    if (token && user) {
      const parsedUser = JSON.parse(decodeURIComponent(user));
      console.log("✅ Received token:", token);
      console.log("✅ Received user:", parsedUser);

      localStorage.setItem("token", token);
      dispatch(loginSuccess({ user: parsedUser, token }));
      navigate("/");
    } else {
      console.warn("⚠️ Missing token or user in redirect URL");
      navigate("/login");
    }
  }, [navigate, dispatch]);

  return <p>Redirecting...</p>;
}

export default GoogleRedirect;
