import { Routes, Route } from "react-router";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import Dictionary from "./pages/Dictionary";
import Decks from "./pages/Decks";
import Study from "./pages/Study";
import Statistics from "./pages/Statistics";
import NotFound from "./pages/NotFound";
import Favorites from "./pages/Favorites";
import CreateCard from "./pages/CreateCard";
import Library from "./pages/Library";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="dictionary" element={<Dictionary />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="decks" element={<Decks />} />
        <Route path="cards/new" element={<CreateCard />} />
        <Route
          path="decks/:deckId/cards/:cardId/edit"
          element={<CreateCard />}
        />
        <Route path="library" element={<Library />} />
        <Route path="study" element={<Study />} />
        <Route path="statistics" element={<Statistics />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
export default App;
