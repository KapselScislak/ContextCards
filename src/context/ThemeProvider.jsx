import { useState, useEffect } from "react";
import { ThemeContext } from "./ThemeContext";

const STORAGE_KEY = "contextcards-theme";

function loadTheme() {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEY);

    return savedTheme === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(loadTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      console.warn("Could not save theme:", error);
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((previous) => (previous === "light" ? "dark" : "light"));
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;
