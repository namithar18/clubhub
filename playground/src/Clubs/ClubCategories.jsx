// src/ClubCategories.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./ClubCategories.css";

const ClubCategories = () => {
  const navigate = useNavigate();

  const categories = [
    { name: "Technical Clubs", path: "/technical-clubs", emoji: "💻" },
    { name: "Sports Clubs", path: "/sports-clubs", emoji: "🏀" },
    { name: "Cultural Clubs", path: "/cultural-clubs", emoji: "🎭" },
    { name: "Favourites ❤️", path: "/favourites", emoji: "❤️" }, // ✅ Added
  ];

  return (
    <div className="categories-page">
      <div className="categories-header">
        <h1>Explore Clubs</h1>
        <p>Discover technical, sports, cultural, and your favourite clubs at PESU</p>
      </div>

      <div className="categories-grid">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="category-card"
            onClick={() => navigate(cat.path)}
          >
            <h2>
              {cat.emoji} {cat.name}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClubCategories;
