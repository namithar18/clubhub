import React from "react";
import { useFavorites } from "./context/FavoritesContext.jsx";
import "./Clubs/TechnicalClubs.css";

const FavouritesPage = () => {
  const { favorites, toggleFavorite } = useFavorites();

  if (favorites.length === 0)
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>No favourites yet 💔</h2>;

  return (
    <div className="clubs-page">
      <h1 className="page-title">Your Favourites ❤️</h1>
      <div className="clubs-grid">
        {favorites.map((club) => (
          <div key={club.name} className="club-card">
            <h2>{club.emoji} {club.name}</h2>
            <p>{club.description}</p>
            <div className="tags">
              {club.tags && club.tags.length > 0 && club.tags.map((tag, i) => (
  <span key={i} className="tag">{tag}</span>
))}

            </div>
            <button className="fav-btn active" onClick={() => toggleFavorite(club)}>
              ❤️ Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavouritesPage;
