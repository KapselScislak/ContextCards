import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";
import { LoaderCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";

import "./App.css";

const Dictionary = lazy(() => import("./pages/Dictionary"));
const Favorites = lazy(() => import("./pages/Favorites"));
const Decks = lazy(() => import("./pages/Decks"));
const Library = lazy(() => import("./pages/Library"));
const CreateCard = lazy(() => import("./pages/CreateCard"));
const Study = lazy(() => import("./pages/Study"));
const Statistics = lazy(() => import("./pages/Statistics"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  const { t } = useTranslation();

  return (
    <Suspense
      fallback={
        <div
          role="status"
          className="flex min-h-screen items-center
            justify-center gap-3 bg-app-bg text-app-muted"
        >
          <LoaderCircle size={24} className="animate-spin text-brand" />

          {t("common.loadingPage")}
        </div>
      }
    >
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Dashboard />} />

          <Route path="dictionary" element={<Dictionary />} />

          <Route path="favorites" element={<Favorites />} />

          <Route path="decks" element={<Decks />} />

          <Route path="library" element={<Library />} />

          <Route path="cards/new" element={<CreateCard />} />

          <Route
            path="decks/:deckId/cards/:cardId/edit"
            element={<CreateCard />}
          />

          <Route path="study" element={<Study />} />

          <Route path="statistics" element={<Statistics />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
