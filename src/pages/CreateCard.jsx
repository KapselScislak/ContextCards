// Formularz do tworzenia fiszek

import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import { useTranslation } from "react-i18next";

import { useDecks } from "../context/DecksContext";
import { getTargetLanguage } from "../services/meaningSuggestionsApi";
import { SUPPORTED_LANGUAGES } from "../constants/language";
import PageHeader from "../components/PageHeader";
import { Save } from "lucide-react";
import MeaningSuggestions from "../components/MeaningSuggestions";
import { useWordSuggestions } from "../hooks/useWordSuggestions";
import "../styles/collections.css";
import "../styles/deck-editor.css";

function CreateCard() {
  const { t, i18n } = useTranslation();
  const { decks, addCard, updateCard, createDeck } = useDecks();

  const location = useLocation();
  const navigate = useNavigate();

  const { deckId, cardId } = useParams();

  const isEditing = Boolean(cardId);

  const existingDeck = decks.find((deck) => deck.id === deckId);

  const existingCard = existingDeck?.cards.find((card) => card.id === cardId);

  const initialData = isEditing ? (existingCard ?? {}) : (location.state ?? {});

  const [form, setForm] = useState({
    word: initialData.word ?? "",
    meaning: initialData.meaning ?? "",
    language: initialData.language ?? "en",
    deckId:
      existingDeck?.id ??
      (decks.some((deck) => deck.id === initialData.deckId)
        ? initialData.deckId
        : (decks[0]?.id ?? "new")),
    newDeckName: "",
  });

  const targetLanguage = getTargetLanguage(
    form.language,
    i18n.resolvedLanguage || "pl",
  );

  const googleTranslateUrl =
    "https://translate.google.com/?" +
    new URLSearchParams({
      sl: form.language,
      tl: targetLanguage,
      text: form.word.trim(),
      op: "translate",
    });

  const [error, setError] = useState("");

  const [showWordSuggestions, setShowWordSuggestions] = useState(false);

  const [showMeaningSuggestions, setShowMeaningSuggestions] = useState(false);

  const [source, setSource] = useState(initialData.source ?? null);

  const wordResult = useWordSuggestions(
    form.word,
    form.language,
    showWordSuggestions,
  );

  const wordSuggestions = Array.isArray(wordResult)
    ? wordResult
    : (wordResult.suggestions ?? wordResult.words ?? []);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (name === "word" || name === "language") {
      setShowMeaningSuggestions(false);
      setSource(null);
    }

    if (name === "meaning") {
      setSource(null);
    }

    setError("");
  }

  function handleSelectWord(word) {
    setForm((previous) => ({
      ...previous,
      word,
    }));

    if (word !== form.word) {
      setSource(null);
    }

    setShowWordSuggestions(false);
    setShowMeaningSuggestions(false);
    setError("");
  }

  function handleSelectMeaning(item) {
    setForm((previous) => ({
      ...previous,
      meaning: item.meaning,
    }));

    setSource(item.source);
    setShowMeaningSuggestions(false);
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.word.trim() || !form.meaning.trim()) {
      setError("cards.validation");
      return;
    }

    const cardData = {
      word: form.word.trim(),
      meaning: form.meaning.trim(),
      language: form.language,
      source: source,
    };

    if (isEditing) {
      if (!existingCard) return;

      updateCard(deckId, cardId, cardData);
    } else if (form.deckId === "new") {
      if (!form.newDeckName.trim()) {
        setError("decks.nameRequired");
        return;
      }

      createDeck(form.newDeckName, [cardData]);
    } else {
      if (!decks.some((deck) => deck.id === form.deckId)) {
        setError("cards.invalidDeck");
        return;
      }

      addCard(form.deckId, cardData);
    }

    navigate("/decks");
  }

  const inputClass = "collection-input";

  if (isEditing && !existingCard) {
    return (
      <div className="collection-empty">
        <p className="text-app-muted">{t("cards.notFound")}</p>

        <button
          type="button"
          onClick={() => navigate("/decks")}
          className="primary-button"
        >
          {t("cards.backToDecks")}
        </button>
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title={t(isEditing ? "cards.edit" : "cards.create")}
        description={t("cards.description")}
      />

      <form onSubmit={handleSubmit} className="collection-panel card-editor">
        <label className="collection-field">
          <span className="collection-label">
            {t("vocabulary.learningLanguage")}
          </span>

          <select
            name="language"
            value={form.language}
            onChange={handleChange}
            className={inputClass}
          >
            {SUPPORTED_LANGUAGES.map((language) => (
              <option key={language.code} value={language.code}>
                {t(`languages.${language.code}`)}
              </option>
            ))}
          </select>
        </label>

        <div
          className="collection-field card-editor-word-field"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setShowWordSuggestions(false);
            }
          }}
        >
          <label htmlFor="card-word" className="collection-label">
            {t("cards.word")} *
          </label>

          <p
            id="card-privacy-notice"
            className="text-xs leading-relaxed text-app-muted"
          >
            {t("cards.privacyNotice")}
          </p>

          <input
            id="card-word"
            lang={form.language}
            name="word"
            value={form.word}
            onChange={(event) => {
              handleChange(event);
              setShowWordSuggestions(true);
            }}
            onFocus={() => setShowWordSuggestions(true)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setShowWordSuggestions(false);
              }
            }}
            autoComplete="off"
            aria-describedby="card-privacy-notice"
            className={`${inputClass} card-editor-word-input`}
            required
          />

          {showWordSuggestions && wordSuggestions.length > 0 && (
            <div className="card-editor-suggestions">
              {wordSuggestions.map((word) => (
                <button
                  key={word}
                  type="button"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => handleSelectWord(word)}
                  className="card-editor-suggestion"
                >
                  {word}
                </button>
              ))}
            </div>
          )}
        </div>

        <div
          className="collection-field"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setShowMeaningSuggestions(false);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setShowMeaningSuggestions(false);
            }
          }}
        >
          <label htmlFor="card-meaning" className="collection-label">
            {t("cards.meaning")} *
          </label>

          <input
            id="card-meaning"
            name="meaning"
            value={form.meaning}
            onChange={handleChange}
            onFocus={() => setShowMeaningSuggestions(true)}
            className={inputClass}
            autoComplete="off"
            required
          />

          {form.word.trim() && (
            <a
              href={googleTranslateUrl}
              target="_blank"
              rel="noreferrer"
              className="card-editor-external-link"
            >
              {t("cards.checkTranslation")}
            </a>
          )}

          {showMeaningSuggestions && form.word.trim() && (
            <MeaningSuggestions
              key={JSON.stringify([
                form.word,
                form.language,
                i18n.resolvedLanguage,
              ])}
              word={form.word}
              language={form.language}
              onSelect={handleSelectMeaning}
            />
          )}
        </div>

        <label className="collection-field">
          <span className="collection-label">{t("cards.deck")}</span>

          <select
            name="deckId"
            value={form.deckId}
            onChange={handleChange}
            className={inputClass}
            disabled={isEditing}
          >
            {decks.map((deck) => (
              <option key={deck.id} value={deck.id}>
                {deck.name || t("cards.defaultDeck")}
              </option>
            ))}

            {!isEditing && <option value="new">+ {t("decks.create")}</option>}
          </select>
        </label>

        {form.deckId === "new" && !isEditing && (
          <label className="collection-field">
            <span className="collection-label">{t("decks.name")} *</span>

            <input
              name="newDeckName"
              value={form.newDeckName}
              onChange={handleChange}
              placeholder={t("decks.namePlaceholder")}
              className={inputClass}
              maxLength={60}
              required
            />
          </label>
        )}

        {error && (
          <p className="text-sm text-red-600" role="alert">
            {t(error)}
          </p>
        )}

        <div className="collection-actions card-editor-actions">
          <button type="submit" className="primary-button">
            <Save size={18} />
            {t(isEditing ? "cards.saveChanges" : "cards.save")}
          </button>

          <button
            type="button"
            onClick={() => navigate("/decks")}
            className="collection-secondary-button"
          >
            {t("cards.cancel")}
          </button>
        </div>
      </form>
    </>
  );
}

export default CreateCard;
