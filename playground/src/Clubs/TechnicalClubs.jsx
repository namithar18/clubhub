import React, { useState, useEffect } from "react";
import "./TechnicalClubs.css";
import { useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext.jsx";
import axios from "axios";

const TechnicalClubs = () => {
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useFavorites();
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/clubs?category=Technical")
      .then((res) => setClubs(res.data))
      .catch((err) => console.error(err));
  }, []);
const clubs = [
  {
    emoji: "💻",
    name: "Epsilon",
    description: "Coding and innovation club of PES University.",
    tags: ["Programming", "Coding", "Projects"],
  },
  {
    emoji: "🌳",
    name: "QForest",
    description: "Quiz club for trivia and logical thinking enthusiasts.",
    tags: ["Quiz", "Logic", "Knowledge"],
  },
  {
    emoji: "🤖",
    name: "PES Robotics",
    description: "Building robots and exploring automation & AI systems.",
    tags: ["Robotics", "AI", "Automation"],
  },
  {
    emoji: "🎨",
    name: "Pixelate",
    description: "Creative hub for photography, art, and digital design.",
    tags: ["Photography", "Design", "Creativity"],
  },
];

  return (
    <div className="clubs-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back to Categories
      </button>

      <h1 className="page-title">Technical Clubs</h1>
      <p className="page-subtitle">Discover and join amazing clubs</p>

      <div className="clubs-grid">
        {clubs.map((club) => (
          <div key={club.name} className="club-card">
            <button
              className={`fav-icon-btn ${isFavorite(club) ? "active" : ""}`}
              onClick={() =>
                toggleFavorite({
                  name: club.name,
                  emoji: club.emoji,
                  description: club.description,
                  tags: club.tags,
                })
              }
            >
              {isFavorite(club) ? "❤️" : "🤍"}
            </button>

            <h2>{club.emoji} {club.name}</h2>
            <p>{club.description}</p>
            <p className="members">👥 {club.members} Members</p>

            <div className="tags">
              {(club.tags).map((tag, i) => (
                <span key={i} className="tag">{tag}</span>
              ))}
            </div>

            <div className="card-buttons">
              <button
                className="view-btn"
                onClick={() => navigate("/club", { state: { club } })}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechnicalClubs;
