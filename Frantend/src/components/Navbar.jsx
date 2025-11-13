import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { destinations as staticDestinations } from "../data";
import { Search } from "lucide-react";
import LogoutButton from "../pages/LogoutButton";
export default function Navbar({ darkMode, setDarkMode }) {
  //data and time
  const [time, setTime] = useState(new Date());
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [apiDestinations, setApiDestinations] = useState([]);
  const navigate = useNavigate();

  //date and time
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = String(time.getHours()).padStart(2, "0");
  const minutes = String(time.getMinutes()).padStart(2, "0");
  const seconds = String(time.getSeconds()).padStart(2, "0");
  const year = time.getFullYear();
  const month = time.toLocaleString("default", { month: "long" });
  // ✅ Fetch data from backend
  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/destinations"
        );
        setApiDestinations(response.data);
      } catch (error) {
        console.error("API fetch failed:", error.message);
      }
    };
    fetchDestinations();
  }, []);

  // ✅ Combine static + API data
  const allDestinations = [...staticDestinations, ...apiDestinations];

  // ✅ Filtered destinations
  const filteredDestinations = allDestinations.filter((place) => {
    const search = searchTerm.toLowerCase();
    return (
      place.name?.toLowerCase().includes(search) ||
      place.details?.toLowerCase().includes(search) ||
      place.travel?.toLowerCase().includes(search)
    );
  });

  // ✅ Navigate to destination
  const handleView = (id) => {
    navigate(`/destination/${id}`);
    setSearchTerm("");
  };

  // ✅ Handle Enter key press
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && filteredDestinations.length > 0) {
      handleView(filteredDestinations[0]._id || filteredDestinations[0].id);
    }
  };
  //logout button
  const logoutOnServer = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include", // important to send/receive cookies
        headers: {
          "Content-Type": "application/json",
        },
      });
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      // Always clear client side state too
      localStorage.removeItem("accessToken");
      dispatch(logoutAction());
      navigate("/login", { replace: true });
    }
  };

  return (
    <nav
      className={`fixed w-full border-b border-white/20 px-6 md:px-12 py-4 flex justify-between items-center shadow-lg shadow-indigo-900/20 z-50 transition-colors duration-300 ${
        darkMode
          ? "bg-gray-900 text-gray-200"
          : "bg-white/30 backdrop-blur-lg text-gray-800"
      }`}
    >
      {/* 🌏 Logo */}
      <Link to="/">
        <h1
          className={`text-2xl md:text-3xl font-extrabold tracking-wide bg-clip-text text-transparent bg-gradient-to-r ${
            darkMode
              ? "from-blue-400 via-purple-400 to-pink-400"
              : "from-indigo-600 via-purple-600 to-pink-500"
          }`}
        >
          Incredible Indiaaaa 🇮🇳
        </h1>
      </Link>

      {/* 🌗 Dark Mode Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className={`px-3 py-1 rounded-lg shadow transition ${
          darkMode
            ? "bg-gray-700 text-gray-200 hover:bg-gray-600"
            : "bg-white text-indigo-600 hover:bg-gray-100"
        }`}
      >
        {darkMode ? "🌞 Light" : "🌙 Dark"}
      </button>

      {/* 🔍 Search Bar */}
      <div className="relative w-full sm:w-80">
        <input
          type="text"
          placeholder="Search destination..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={handleKeyDown}
          className={`w-full border rounded-lg pl-10 pr-12 py-2 shadow-md focus:ring-2 focus:ring-indigo-400 focus:outline-none transition-colors duration-300 ${
            darkMode
              ? "bg-gray-800 border-gray-700 text-gray-200 placeholder-gray-400"
              : "bg-white border-gray-300 text-gray-800 placeholder-gray-500"
          }`}
        />
        <button
          onClick={() => {
            if (filteredDestinations.length > 0) {
              handleView(
                filteredDestinations[0]._id || filteredDestinations[0].id
              );
            }
          }}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-indigo-500 hover:text-indigo-700"
        >
          <Search className="h-5 w-5" />
        </button>

        {/* 🔽 Dropdown Results */}
        {searchTerm && (
          <div
            className={`fixed left-0 top-16 w-full shadow-lg rounded-lg border max-h-[70vh] overflow-y-auto z-[9999] p-6 transition-colors duration-300 ${
              darkMode
                ? "bg-gray-900 border-gray-700 text-gray-200"
                : "bg-white border-gray-200 text-gray-800"
            }`}
          >
            {filteredDestinations.length > 0 ? (
              <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {filteredDestinations.map((place) => (
                  <div
                    key={place._id || place.id}
                    className={`border rounded-lg shadow hover:shadow-lg transition flex flex-col justify-between ${
                      darkMode
                        ? "border-gray-700 bg-gray-800"
                        : "border-gray-200 bg-white"
                    }`}
                  >
                    <img
                      src={place.image}
                      alt={place.name}
                      className="w-full h-40 object-cover rounded-t-lg"
                    />
                    <div className="p-3 flex flex-col justify-between h-full">
                      <div>
                        <h2
                          className={`font-bold text-lg ${
                            darkMode ? "text-blue-400" : "text-indigo-700"
                          }`}
                        >
                          {place.name}
                        </h2>
                        <p
                          className={`text-sm ${
                            darkMode ? "text-gray-400" : "text-gray-600"
                          }`}
                        >
                          {place.details?.slice(0, 60)}...
                        </p>
                      </div>
                      <button
                        onClick={() => handleView(place._id || place.id)}
                        className={`mt-3 w-full py-1.5 rounded-md font-semibold transition ${
                          darkMode
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "bg-indigo-600 text-white hover:bg-indigo-700"
                        }`}
                      >
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="px-4 py-2 text-center">No results found 😕</p>
            )}
          </div>
        )}
      </div>
      <div
        className={`px-3 py-1 rounded-lg transition duration-300 hover:shadow-md ${
          darkMode
            ? "hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 hover:text-white"
            : "hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-500 hover:text-white"
        }`}
      >
        <h1>
          Time:
          {hours}:{minutes}:{seconds}
        </h1>
        <p>
          Year: {month} {year}
        </p>
      </div>

      {/* 🧭 Desktop Links */}
      <div className="hidden md:flex space-x-8 text-lg font-semibold">
        <Link
          to="/"
          className={`px-3 py-1 rounded-lg transition duration-300 hover:shadow-md ${
            darkMode
              ? "hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 hover:text-white"
              : "hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-500 hover:text-white"
          }`}
        >
          Home
        </Link>
        <Link
          to="/destinations"
          className={`px-3 py-1 rounded-lg transition duration-300 hover:shadow-md ${
            darkMode
              ? "hover:bg-gradient-to-r hover:from-pink-500 hover:to-orange-400 hover:text-white"
              : "hover:bg-gradient-to-r hover:from-pink-500 hover:to-orange-400 hover:text-white"
          }`}
        >
          Destinations
        </Link>
        <div
          className={`px-3 py-1 rounded-lg transition duration-300 hover:shadow-md ${
            darkMode
              ? "hover:bg-gradient-to-r hover:from-pink-500 hover:to-orange-400 hover:text-white"
              : "hover:bg-gradient-to-r hover:from-pink-500 hover:to-orange-400 hover:text-white"
          }`}
        >
          <LogoutButton />
        </div>
      </div>

      {/* 📱 Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`md:hidden p-2 rounded-lg ml-auto ${
          darkMode ? "hover:bg-gray-700" : "hover:bg-white/20"
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-7 h-7"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
          />
        </svg>
      </button>

      {/* 📱 Mobile Menu */}
      {isOpen && (
        <div
          className={`absolute top-full left-0 w-full backdrop-blur-lg border-t border-white/20 shadow-md flex flex-col items-center space-y-4 py-6 md:hidden ${
            darkMode ? "bg-gray-900 text-gray-200" : "bg-white text-gray-800"
          }`}
        >
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="text-lg font-semibold hover:text-indigo-500"
          >
            Home
          </Link>
          <Link
            to="/destinations"
            onClick={() => setIsOpen(false)}
            className="text-lg font-semibold hover:text-pink-500"
          >
            Destinations
          </Link>
          <LogoutButton />
        </div>
      )}
    </nav>
  );
}
