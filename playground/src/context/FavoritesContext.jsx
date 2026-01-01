import React, { createContext, useContext, useState, useEffect } from "react";

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  // ✅ Load favorites from localStorage when app starts
  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  // ✅ Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // toggleFavorite: add or remove club from favorites
  const toggleFavorite = (club) => {
    setFavorites((prev) => {
      const exists = prev.some((fav) => fav.name === club.name);
      if (exists) {
        return prev.filter((fav) => fav.name !== club.name);
      } else {
        return [...prev, club];
      }
    });
  };

  const isFavorite = (club) => {
    return favorites.some((fav) => fav.name === club.name);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
