// Nessart simple comments: clean file header
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WeatherCard from "./components/WeatherCard";
import Recommendations from "./components/Recommendations";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminPage from "./pages/AdminPage";

import ProtectedRoute from "./components/ProtectedRoute";
import CinematicBackground from "./components/CinematicBackground";

export default function App() {
  const [weather, setWeather] = useState(null);

  return (
    <Router>
      <div className="relative min-h-screen flex flex-col overflow-hidden">

        {/* Background Animation */}
        <CinematicBackground />

        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8 flex-1 relative z-10">

          <Routes>

            {/* Home Page */}
            <Route
              path="/"
              element={
                <>
                  <WeatherCard onWeatherChange={setWeather} />
                  <Recommendations weather={weather} />
                </>
              }
            />

            {/* Single Login page (User + Admin) */}
            <Route path="/login" element={<Login />} />

            {/* Register */}
            <Route path="/register" element={<Register />} />

            {/* Admin Panel - Protected */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute adminOnly={true}>
                  <AdminPage />
                </ProtectedRoute>
              }
            />

          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}
