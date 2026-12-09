import { useState } from "react";
import { Link } from "react-router";
import { Layers, Play } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useDecks } from "../context/DecksContext";
import PageHeader from "../components/PageHeader";
import StudySession from "../components/study/StudySession";

function shuffleCards(cards) {
  const shuffled = [...cards];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function Study() {
  const { t } = useTranslation();
  const { decks } = useDecks();

  const [selectedDeckId, setSelectedDeckId] = useState("");
  const [shuffle, setShuffle] = useState(true);
  const [session, setSession] = useState(null);
  const [direction, setDirection] = useState("word");

  const availableDecks = decks.filter((deck) => deck.cards.length > 0);

  const selectedDeck =
    availableDecks.find((deck) => deck.id === selectedDeckId) ??
    availableDecks[0];

  function handleStart() {
    if (!selectedDeck) return;

    const cards = shuffle
      ? shuffleCards(selectedDeck.cards)
      : [...selectedDeck.cards];

    setSession({
      deckId: selectedDeck.id,
      deckName: selectedDeck.name?.trim() || t("cards.defaultDeck"),
      cards,
    });
  }

  return (
    <>
      <PageHeader
        title={t("study.title")}
        description={t("study.description")}
      />

      {session ? (
        <StudySession
          deckName={session.deckName}
          cards={session.cards}
          direction={direction}
          onDirectionChange={setDirection}
          onExit={() => setSession(null)}
        />
      ) : availableDecks.length === 0 ? (
        <div
          className="flex flex-col items-center gap-4
            rounded-2xl border border-solid border-app-border
            bg-app-surface p-10 text-center"
        >
          <Layers size={48} className="text-app-muted" />

          <h2 className="text-xl font-semibold text-app-text">
            {t("study.emptyTitle")}
          </h2>

          <p className="text-app-muted">{t("study.emptyDescription")}</p>

          <Link
            to="/decks"
            className="rounded-xl bg-brand px-5 py-3
              font-medium text-white hover:bg-brand-hover"
          >
            {t("study.goToDecks")}
          </Link>
        </div>
      ) : (
        <div
          className="flex max-w-2xl flex-col gap-5
            rounded-2xl border border-solid border-app-border
            bg-app-surface p-6 shadow-sm"
        >
          <h2 className="text-xl font-semibold text-app-text">
            {t("study.setup")}
          </h2>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-app-muted">
              {t("study.selectDeck")}
            </span>

            <select
              value={selectedDeck?.id ?? ""}
              onChange={(event) => setSelectedDeckId(event.target.value)}
              className="min-h-12 w-full rounded-xl
                border border-solid border-app-border
                bg-app-surface px-4 py-3 text-app-text
                focus:border-brand focus:outline-none"
            >
              {availableDecks.map((deck) => (
                <option key={deck.id} value={deck.id}>
                  {deck.name?.trim() || t("cards.defaultDeck")} (
                  {deck.cards.length})
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-app-muted">
              {t("study.direction")}
            </span>

            <select
              value={direction}
              onChange={(event) => setDirection(event.target.value)}
              className="min-h-12 w-full rounded-xl
      border border-solid border-app-border
      bg-app-surface px-4 py-3 text-app-text
      focus:border-brand focus:outline-none"
            >
              <option value="word">{t("study.wordFirst")}</option>

              <option value="meaning">{t("study.meaningFirst")}</option>
            </select>
          </label>

          <label className="flex items-center gap-3 text-app-text">
            <input
              type="checkbox"
              checked={shuffle}
              onChange={(event) => setShuffle(event.target.checked)}
              className="size-4 accent-brand"
            />

            {t("study.shuffle")}
          </label>

          <p className="text-sm text-app-muted">
            {t("study.cardCount", {
              count: selectedDeck.cards.length,
            })}
          </p>

          <button
            type="button"
            onClick={handleStart}
            className="flex items-center justify-center
              gap-2 rounded-xl border-0 bg-brand
              px-5 py-3 font-medium text-white
              hover:bg-brand-hover"
          >
            <Play size={18} />
            {t("study.start")}
          </button>
        </div>
      )}
    </>
  );
}

export default Study;
