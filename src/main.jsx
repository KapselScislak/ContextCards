import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";

import FavoritesProvider from "./context/FavoritesProvider";
import DecksProvider from "./context/DecksProvider";
import ThemeProvider from "./context/ThemeProvider";

import App from "./App";
import "./i18n";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <FavoritesProvider>
          <DecksProvider>
            <App />
          </DecksProvider>
        </FavoritesProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
);
