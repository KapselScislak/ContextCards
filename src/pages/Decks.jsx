import { useState } from "react";
import { Layers, Plus, Search, RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useDecks } from "../context/DecksContext";
import { SUPPORTED_LANGUAGES } from "../constants/language";

import PageHeader from "../components/PageHeader";
import CreateCardLink from "../components/CreateCardLink";
import DeckSection from "../components/decks/DeckSection";
import "../styles/collections.css";

const SORT_OPTIONS = [
  "default",
  "alphabeticalAsc",
  "alphabeticalDesc",
  "largest",
  "smallest",
];

const inputClass = "collection-input";

function Decks() {
  const { t, i18n } = useTranslation();
  const { decks, createDeck } = useDecks();

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");

  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  const normalizedSearch = search.trim().toLowerCase();

  function getDeckName(deck) {
    return deck.name?.trim() || t("cards.defaultDeck");
  }

  // Wyszukiwanie i filtrowanie całych talii
  const filteredDecks = decks.filter((deck) => {
    const matchesSearch = getDeckName(deck)
      .toLowerCase()
      .includes(normalizedSearch);

    const matchesLanguage =
      language === "all" ||
      deck.cards.some((card) => card.language === language);

    return matchesSearch && matchesLanguage;
  });

  // Sortowanie kopii tablicy talii
  const sortedDecks = [...filteredDecks];

  switch (sortBy) {
    case "alphabeticalAsc":
      sortedDecks.sort((a, b) =>
        getDeckName(a).localeCompare(getDeckName(b), i18n.resolvedLanguage),
      );
      break;

    case "alphabeticalDesc":
      sortedDecks.sort((a, b) =>
        getDeckName(b).localeCompare(getDeckName(a), i18n.resolvedLanguage),
      );
      break;

    case "largest":
      sortedDecks.sort((a, b) => b.cards.length - a.cards.length);
      break;

    case "smallest":
      sortedDecks.sort((a, b) => a.cards.length - b.cards.length);
      break;
  }

  function resetFilters() {
    setSearch("");
    setLanguage("all");
    setSortBy("default");
  }

  function handleCreateDeck(event) {
    event.preventDefault();

    if (!name.trim()) return;

    createDeck(name);

    setName("");
    setShowForm(false);
    resetFilters();
  }

  return (
    <>
      <PageHeader title={t("decks.title")} description={t("decks.description")}>
        <CreateCardLink />

        <button
          type="button"
          onClick={() => setShowForm((previous) => !previous)}
          aria-expanded={showForm}
          className="collection-secondary-button"
        >
          <Plus size={18} />
          {t("decks.create")}
        </button>
      </PageHeader>

      <div className="collection-stack">
        {/* Tworzenie nowej talii */}
        {showForm && (
          <form
            onSubmit={handleCreateDeck}
            className="collection-panel collection-create-form"
          >
            <label className="collection-field">
              <span className="collection-label">
                {t("decks.name")}
              </span>

              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t("decks.namePlaceholder")}
                maxLength={60}
                className={inputClass}
                required
              />
            </label>

            <div className="collection-actions">
              <button
                type="submit"
                disabled={!name.trim()}
                className="primary-button"
              >
                {t("decks.create")}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setName("");
                }}
                className="collection-secondary-button"
              >
                {t("cards.cancel")}
              </button>
            </div>
          </form>
        )}

        {/* Wyszukiwanie i filtrowanie talii */}
        {decks.length > 0 && (
          <section
            className="collection-panel deck-filters"
          >
            <label className="collection-field">
              <span className="collection-label">
                {t("decks.search")}
              </span>

              <div className="collection-search">
                <Search
                  size={20}
                  className="collection-search-icon"
                />

                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={t("decks.searchPlaceholder")}
                  className="collection-input collection-search-input"
                />
              </div>
            </label>

            <div className="deck-filter-options">
              {/* Filtrowanie według języka */}
              <label className="collection-field">
                <span className="collection-label">
                  {t("decks.filterLanguage")}
                </span>

                <select
                  value={language}
                  onChange={(event) => setLanguage(event.target.value)}
                  className={inputClass}
                >
                  <option value="all">{t("decks.allLanguages")}</option>

                  {SUPPORTED_LANGUAGES.map((item) => (
                    <option key={item.code} value={item.code}>
                      {t(`languages.${item.code}`)}
                    </option>
                  ))}
                </select>
              </label>

              {/* Sortowanie talii */}
              <label className="collection-field">
                <span className="collection-label">
                  {t("decks.sort")}
                </span>

                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className={inputClass}
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {t(`decks.sortOptions.${option}`)}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div
              className="deck-filter-footer"
            >
              <p aria-live="polite" className="text-sm text-app-muted">
                {t("decks.results", {
                  visible: sortedDecks.length,
                  total: decks.length,
                })}
              </p>

              <button
                type="button"
                onClick={resetFilters}
                disabled={!search && language === "all" && sortBy === "default"}
                className="collection-text-button"
              >
                <RotateCcw size={16} />
                {t("decks.clearFilters")}
              </button>
            </div>
          </section>
        )}

        {/* Brak jakichkolwiek talii */}
        {decks.length === 0 && !showForm && (
          <div
            className="collection-empty"
          >
            <span className="collection-empty-icon"><Layers size={30} /></span>

            <h2>
              {t("decks.emptyTitle")}
            </h2>

            <p className="text-app-muted">{t("decks.emptyDescription")}</p>

            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="primary-button"
            >
              {t("decks.create")}
            </button>
          </div>
        )}

        {/* Brak wyników wyszukiwania */}
        {decks.length > 0 && sortedDecks.length === 0 && (
          <div
            className="collection-empty"
          >
            <span className="collection-empty-icon"><Search size={30} /></span>

            <h2>
              {t("decks.noResults")}
            </h2>

            <p className="text-sm text-app-muted">
              {t("decks.noResultsDescription")}
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="primary-button"
            >
              {t("decks.clearFilters")}
            </button>
          </div>
        )}

        {/* Wyświetlanie całych talii */}
        {sortedDecks.map((deck) => (
          <DeckSection key={deck.id} deck={deck} />
        ))}
      </div>
    </>
  );
}

export default Decks;
