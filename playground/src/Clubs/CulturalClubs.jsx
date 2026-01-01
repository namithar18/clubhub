import React from "react";
import "./TechnicalClubs.css";
import {useEffect} from "react";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { useNavigate } from "react-router-dom";
// e.g., TechnicalClubs.jsx (fetch list from backend)
import axios from "axios";



const CulturalClubs = () => {
  const navigate = useNavigate();
  useEffect(() => {
  axios.get("http://localhost:5000/api/clubs?category=Technical")
    .then(res => setClubs(res.data))
    .catch(err => console.error(err));
}, []);
 const { favorites, toggleFavorite } = useFavorites();
  const clubs = [
  {
    emoji: "🎤",
    name: "Pitch Please",
    description:
      "A cappella club of PES University — a blend of rhythm, harmony, and creativity.",
    members: 30,
    tags: ["Music", "A Cappella", "Performance"],
    about:
      "Pitch Please is PES University’s a cappella club that celebrates music without instruments. With pure vocals and creative arrangements, the club performs at campus events and inter-college fests, showcasing innovation and harmony in sound.",
  },
  {
    emoji: "🎶",
    name: "Fantom",
    description:
      "The official Western Music Band of PES University. Known for its energetic live shows.",
    members: 25,
    tags: ["Music", "Band", "Western"],
    about:
      "Fantom is the face of Western music at PES University. The band brings together talented singers and instrumentalists who perform classic and contemporary hits, electrifying audiences with live performances and original compositions.",
  },
  {
    emoji: "💡",
    name: "TEDx PESU",
    description:
      "An independently organized TED event at PES University that spreads ideas worth sharing.",
    members: 40,
    tags: ["Innovation", "Talks", "Events"],
    about:
      "TEDxPESU is a platform for spreading ideas worth sharing. The club organizes TED-style talks by thought leaders, innovators, and students to inspire creativity, innovation, and dialogue on impactful topics.",
  },
  {
    emoji: "🎷",
    name: "Saarang",
    description:
      "The Indian music club of PES University promoting classical and cultural music.",
    members: 20,
    tags: ["Indian Music", "Culture", "Club"],
    about:
      "Saarang preserves and promotes Indian classical and cultural music at PES University. The club performs Carnatic, Hindustani, and fusion pieces at university events, keeping traditions alive through soulful renditions.",
  },
];

const isFavorite = (club) => favorites.some((f) => f.name === club.name);
  return (
    <div className="clubs-page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back to Categories</button>

      <h1 className="page-title">Cultural Clubs</h1>
      <p className="page-subtitle">Experience creativity, rhythm, and culture</p>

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

             <button
              className="view-btn"
              onClick={() => navigate("/club", { state: { club } })}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CulturalClubs;
