// Nessart simple comments: clean file header
import React, { useEffect, useState } from "react";
import "./CinematicBackground.css";

export default function CinematicBackground() {
  const images = [
    "https://as1.ftcdn.net/jpg/02/94/97/28/1000_F_294972831_167e8wPwB7NfeYAefruKeuiMPGkx6Dfy.jpg",
    "https://wallpaperaccess.com/full/6454473.jpg",
    "https://www.bing.com/th/id/OIP.wFNupsS7IqzLjF0cH0yk7gHaEp?w=271&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    "https://th.bing.com/th/id/OIP.U9F3fx4pyLw6B4Yxsw5j0wHaE7?w=281&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  ];


  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % images.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="cinematic-bg-container">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt=""
          className={`cinematic-bg-image ${
            index === activeIndex ? "active" : ""
          }`}
        />
      ))}

      {/* Film grain overlay */}
      <div className="film-grain" />

      {/* Dark blur overlay */}
      <div className="cinematic-bg-overlay" />
    </div>
  );
}
