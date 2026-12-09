import { useState } from "react";
import { Layers, Plus, Search, RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useDecks } from "../context/DecksContext";
import { SUPPORTED_LANGUAGES } from "../constants/language";

import PageHeader from "../components/PageHeader";
import CreateCardLink from "../components/CreateCardLink";
import DeckSection from "../components/decks/DeckSection";

const SORT_OPTIONS = [
  "default",
  "alphabeticalAsc",
  "alphabeticalDesc",
  "largest",
  "smallest",
];

const inputClass =
  "min-h-12 w-full rounded-xl border border-solid " +
  "border-app-border bg-app-surface px-4 py-3 " +
  "text-app-text focus:border-brand focus:outline-none";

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
          className="inline-flex items-center gap-2
            rounded-xl border border-solid
            border-app-border bg-app-surface
            px-4 py-2.5 text-sm font-medium
            text-app-text hover:bg-app-bg"
        >
          <Plus size={18} />
          {t("decks.create")}
        </button>
      </PageHeader>

      <div className="flex flex-col gap-6">
        {/* Tworzenie nowej talii */}
        {showForm && (
          <form
            onSubmit={handleCreateDeck}
            className="flex flex-col gap-4 rounded-2xl
              border border-solid border-app-border
              bg-app-surface p-5"
          >
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-app-muted">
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

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={!name.trim()}
                className="rounded-xl border-0
                  bg-brand px-5 py-3 font-medium
                  text-white hover:bg-brand-hover
                  disabled:opacity-50"
              >
                {t("decks.create")}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setName("");
                }}
                className="rounded-xl border border-solid
                  border-app-border bg-app-surface
                  px-5 py-3 text-app-muted
                  hover:bg-app-bg"
              >
                {t("cards.cancel")}
              </button>
            </div>
          </form>
        )}

        {/* Wyszukiwanie i filtrowanie talii */}
        {decks.length > 0 && (
          <section
            className="grid min-w-0 grid-cols-1 gap-4 rounded-2xl
    border border-solid border-app-border
    bg-app-surface p-4 shadow-sm sm:p-5
    xl:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)]
    xl:items-end"
          >
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-app-muted">
                {t("decks.search")}
              </span>

              <div className="relative">
                <Search
                  size={20}
                  className="pointer-events-none absolute
                    left-4 top-1/2 -translate-y-1/2
                    text-app-muted"
                />

                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={t("decks.searchPlaceholder")}
                  className="min-h-12 w-full rounded-xl
                    border border-solid border-app-border
                    bg-app-surface py-3 pl-12 pr-4
                    text-app-text focus:border-brand
                    focus:outline-none"
                />
              </div>
            </label>

            <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Filtrowanie według języka */}
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-app-muted">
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
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-app-muted">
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
              className="flex flex-wrap items-center
  justify-between gap-3 border-0 border-t
  border-solid border-app-border pt-3 xl:col-span-2"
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
                className="flex items-center gap-2
                  rounded-lg border-0 bg-transparent
                  px-3 py-2 text-sm text-brand
                  hover:bg-brand/10 disabled:opacity-40"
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
            className="flex flex-col items-center gap-4
              rounded-2xl border border-solid
              border-app-border bg-app-surface
              p-10 text-center"
          >
            <Layers size={48} className="text-app-muted" />

            <h2 className="text-xl font-semibold text-app-text">
              {t("decks.emptyTitle")}
            </h2>

            <p className="text-app-muted">{t("decks.emptyDescription")}</p>

            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="rounded-xl border-0 bg-brand
                px-5 py-3 font-medium text-white
                hover:bg-brand-hover"
            >
              {t("decks.create")}
            </button>
          </div>
        )}

        {/* Brak wyników wyszukiwania */}
        {decks.length > 0 && sortedDecks.length === 0 && (
          <div
            className="flex flex-col items-center gap-4
                rounded-2xl border border-solid
                border-app-border bg-app-surface
                p-8 text-center"
          >
            <Search size={40} className="text-app-muted" />

            <h2 className="text-lg font-semibold text-app-text">
              {t("decks.noResults")}
            </h2>

            <p className="text-sm text-app-muted">
              {t("decks.noResultsDescription")}
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="rounded-xl border-0
                  bg-brand px-5 py-3
                  font-medium text-white
                  hover:bg-brand-hover"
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
