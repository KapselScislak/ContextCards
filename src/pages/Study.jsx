import { useState } from "react";
import { Link } from "react-router";
import { Layers, Play } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useDecks } from "../context/DecksContext";
import PageHeader from "../components/PageHeader";
import StudySession from "../components/study/StudySession";
import "../styles/study.css";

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
      <PageHeader title={t("study.title")} description={t("study.description")} />

      {session ? (
        <StudySession
          deckName={session.deckName}
          cards={session.cards}
          direction={direction}
          onDirectionChange={setDirection}
          onExit={() => setSession(null)}
        />
      ) : availableDecks.length === 0 ? (
        <div className="study-panel study-empty">
          <div className="study-icon"><Layers size={30} /></div>
          <h2>{t("study.emptyTitle")}</h2>
          <p>{t("study.emptyDescription")}</p>
          <Link to="/decks" className="primary-button">
            {t("study.goToDecks")}
          </Link>
        </div>
      ) : (
        <section className="study-panel study-setup">
          <header className="study-setup-header">
            <div className="study-icon"><Layers size={26} /></div>
            <h2>{t("study.setup")}</h2>
          </header>

          <label className="study-field">
            <span>{t("study.selectDeck")}</span>
            <select
              value={selectedDeck?.id ?? ""}
              onChange={(event) => setSelectedDeckId(event.target.value)}
            >
              {availableDecks.map((deck) => (
                <option key={deck.id} value={deck.id}>
                  {deck.name?.trim() || t("cards.defaultDeck")} ({deck.cards.length})
                </option>
              ))}
            </select>
          </label>

          <label className="study-field">
            <span>{t("study.direction")}</span>
            <select value={direction} onChange={(event) => setDirection(event.target.value)}>
              <option value="word">{t("study.wordFirst")}</option>
              <option value="meaning">{t("study.meaningFirst")}</option>
            </select>
          </label>

          <label className="study-shuffle">
            <input
              type="checkbox"
              checked={shuffle}
              onChange={(event) => setShuffle(event.target.checked)}
            />
            {t("study.shuffle")}
          </label>

          <div className="study-setup-footer">
            <p>{t("study.cardCount", { count: selectedDeck.cards.length })}</p>
            <button type="button" onClick={handleStart} className="primary-button">
              <Play size={18} />
              {t("study.start")}
            </button>
          </div>
        </section>
      )}
    </>
  );
}

export default Study;
