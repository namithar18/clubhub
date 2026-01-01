import React from "react";
import "./TechnicalClubs.css";
import {useEffect} from "react";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { useNavigate } from "react-router-dom";
// e.g., TechnicalClubs.jsx (fetch list from backend)
import axios from "axios";



const SportsClubs = () => {
  const navigate = useNavigate();
  useEffect(() => {
  axios.get("http://localhost:5000/api/clubs?category=Technical")
    .then(res => setClubs(res.data))
    .catch(err => console.error(err));
}, []);
    const { favorites, toggleFavorite } = useFavorites();
  const clubs = [
  {
    emoji: "🏀",
    name: "Mastadon Basketball Women",
    description:
      "Basketball is a team sport of 12 players representing PES University in tournaments.",
    members: 12,
    tags: ["Basketball", "Sports", "Team"],
    about:
      "Mastadon Basketball Women represents PES University in regional and national tournaments. The team emphasizes teamwork, endurance, and skill development through regular practice and inter-university competitions.",
  },
  {
    emoji: "🏸",
    name: "PESU Shuttlers Men",
    description:
      "Badminton in PES University has been growing with multiple state-level representations.",
    members: 10,
    tags: ["Badminton", "Men’s Team", "Sports"],
    about:
      "PESU Shuttlers Men’s club nurtures badminton talent through professional training and competitive play. Members have represented the university in several state-level events, showcasing agility and determination.",
  },
  {
    emoji: "🏸",
    name: "PESU Shuttlers Women",
    description:
      "Women’s badminton club empowering athletes with passion and teamwork.",
    members: 10,
    tags: ["Badminton", "Women’s Team", "Sports"],
    about:
      "PESU Shuttlers Women’s team focuses on building strong, confident players through discipline and teamwork. The club encourages female athletes to participate in tournaments and promote women’s sports culture.",
  },
  {
    emoji: "🤼",
    name: "Mastadon Kabaddi",
    description:
      "Kabaddi team of PES University representing strength, agility, and spirit of competition.",
    members: 14,
    tags: ["Kabaddi", "Fitness", "Sports"],
    about:
      "Mastadon Kabaddi is known for its strength, coordination, and team strategy. The club trains athletes for competitive kabaddi events, reflecting the university’s commitment to physical excellence and sportsmanship.",
  },
];

const isFavorite = (club) => favorites.some((f) => f.name === club.name);
  return (
    <div className="clubs-page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back to Categories</button>

      <h1 className="page-title">Sports Clubs</h1>
      <p className="page-subtitle">Fuel your passion for fitness and competition</p>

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
              {club.tags.map((tag, i) => (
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

export default SportsClubs;
