import { useState, useEffect } from "react";
import { FavoritesContext } from "./FavoritesContext";

const STORAGE_KEY = "contextcards-favorites";

function getFavoriteId(word, language) {
  return `${language}:${word}`;
}

function loadFavorites() {
  try {
    const savedFavorites = localStorage.getItem(STORAGE_KEY);

    if (!savedFavorites) {
      return [];
    }

    const parsedFavorites = JSON.parse(savedFavorites);

    return Array.isArray(parsedFavorites) ? parsedFavorites : [];
  } catch {
    return [];
  }
}

function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(loadFavorites);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.warn("Could not save favorites:", error);
    }
  }, [favorites]);

  function isFavorite(word, language) {
    const id = getFavoriteId(word, language);

    return favorites.some((favorite) => favorite.id === id);
  }

  function toggleFavorite(word, language, details = {}) {
    const id = getFavoriteId(word, language);

    const newFavorite = {
      id,
      word,
      language,
      meaning: details.meaning || "",
      meaningLanguage: details.meaningLanguage || "en",
      phonetic: details.phonetic || "",
      source: details.source || null,
      createdAt: Date.now(),
      level: details.level || null,
    };

    setFavorites((previousFavorites) => {
      const exists = previousFavorites.some((favorite) => favorite.id === id);

      if (exists) {
        return previousFavorites.filter((favorite) => favorite.id !== id);
      }

      return [newFavorite, ...previousFavorites];
    });
  }

  function removeFavorite(id) {
    setFavorites((previousFavorites) =>
      previousFavorites.filter((favorite) => favorite.id !== id),
    );
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        isFavorite,
        toggleFavorite,
        removeFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export default FavoritesProvider;
