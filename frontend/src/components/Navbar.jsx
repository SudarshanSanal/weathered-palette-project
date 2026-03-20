// Nessart simple comments: clean file header
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));

  useEffect(() => {
    setToken(localStorage.getItem("token"));
    setRole(localStorage.getItem("role"));
  }, [location]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <header className="bg-white/5 backdrop-blur-sm border-b border-white/5 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">

        <h1
          className="text-xl font-semibold text-white cursor-pointer"
          onClick={() => navigate("/")}
        >
          The Weathered Palette
        </h1>

        <div className="flex items-center gap-3">

          {/* NOT LOGGED IN → Show Login + Register */}
          {!token && (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-md bg-amber-400 text-black font-semibold hover:bg-amber-300"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-4 py-2 rounded-md bg-green-400 text-black font-semibold hover:bg-green-300"
              >
                Register
              </Link>
            </>
          )}

          {/* NORMAL USER */}
          {token && role === "user" && (
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-md bg-red-500 text-white font-semibold hover:bg-red-400"
            >
              Logout
            </button>
          )}

          {/* ADMIN USER */}
          {token && role === "admin" && (
            <>
              <button
                onClick={() => navigate("/admin")}
                className="px-4 py-2 rounded-md bg-yellow-400 text-black font-semibold hover:bg-yellow-300"
              >
                Admin Panel
              </button>

              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-md bg-red-500 text-white font-semibold hover:bg-red-400"
              >
                Logout
              </button>
            </>
          )}

        </div>
      </div>
    </header>
  );
}
