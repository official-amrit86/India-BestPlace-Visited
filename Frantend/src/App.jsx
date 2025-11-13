import "./App.css";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DestinationList from "./components/DestinationList";
import DestinationDetails from "./components/DestinationDetails";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import Login from "./pages/Login";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux"; // 👈 Redux for auth state
import GoogleRedirect from "./pages/GoogleRedirect";
// Theme provider
function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return children({ darkMode, setDarkMode });
}

// 👇 Component to hide Navbar/Footer on login/register pages
function Layout({ children, darkMode, setDarkMode }) {
  const location = useLocation();
  const hideLayout = ["/login", "/register"].includes(location.pathname);

  return (
    <>
      {!hideLayout && <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />}
      {children}
      {!hideLayout && <Footer />}
    </>
  );
}

export default function App() {
  const { user } = useSelector((state) => state.auth || {}); // 🔐 Check login

  return (
    <ThemeProvider>
      {({ darkMode, setDarkMode }) => (
        <Router>
          <Layout darkMode={darkMode} setDarkMode={setDarkMode}>
            <Routes>
              <Route
                path="/"
                element={
                  user ? (
                    <>
                      <Hero darkMode={darkMode} setDarkMode={setDarkMode} />
                      <DestinationList />
                    </>
                  ) : (
                    <Navigate to="/login" /> // 🔐 redirect if not logged in
                  )
                }
              />
              <Route
                path="/login-success"
                element={
                  user ? (
                    <>
                      <Hero darkMode={darkMode} setDarkMode={setDarkMode} />
                      <DestinationList />
                    </>
                  ) : (
                    <Navigate to="/login" /> // 🔐 redirect if not logged in
                  )
                }
              />
              <Route path="/destinations" element={<DestinationList />} />
              <Route path="/destination/:id" element={<DestinationDetails />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
              <Route path="/auth/google/callback" element={<GoogleRedirect />} />

            </Routes>
          </Layout>
        </Router>
      )}
    </ThemeProvider>
  );
}
