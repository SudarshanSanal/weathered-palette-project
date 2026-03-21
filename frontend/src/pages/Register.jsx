// Nessart simple comments: clean file header
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";

export default function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await API.post("/api/auth/register", { email, password });

      if (res.data.success) {
        setSuccess("Account created successfully! Redirecting to login...");
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setError(res.data.message || "Registration failed");
      }
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-black flex justify-center items-center text-white">
      <div className="bg-white/5 p-8 rounded-xl w-full max-w-sm space-y-5 shadow-lg">

        <h1 className="text-3xl font-bold text-center">Create Account</h1>

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label>Email</label>
            <input
              type="email"
              className="w-full p-2 rounded bg-white/10 text-white"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Password</label>
            <input
              type="password"
              className="w-full p-2 rounded bg-white/10 text-white"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}
          {success && <p className="text-green-400 text-sm">{success}</p>}

          <button
            type="submit"
            className="w-full bg-blue-400 text-black font-semibold py-2 rounded hover:bg-blue-300"
          >
            Register
          </button>
        </form>

        <p className="text-center text-gray-300 text-sm mt-2">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-yellow-400 cursor-pointer"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
