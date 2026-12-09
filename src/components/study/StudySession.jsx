import { useState, useRef } from "react";
import { ArrowLeft, ArrowLeftRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { saveStudyRound } from "../../services/studyStats";

import Flashcard from "./Flashcard";
import StudySummary from "./StudySummary";

function StudySession({
  deckName,
  cards,
  direction,
  onDirectionChange,
  onExit,
}) {
  const { t } = useTranslation();

  const [roundCards, setRoundCards] = useState(cards);
  const [answers, setAnswers] = useState([]);
  const [isFlipped, setIsFlipped] = useState(false);

  const roundSaved = useRef(false);

  const showMeaning = direction === "word" ? isFlipped : !isFlipped;

  const currentIndex = answers.length;
  const currentCard = roundCards[currentIndex];

  const knownCount = answers.filter((answer) => answer.known).length;

  const reviewCards = answers
    .filter((answer) => !answer.known)
    .map((answer) => answer.card);

  const isFinished = currentIndex >= roundCards.length;

  const progress = (currentIndex / roundCards.length) * 100;

  function handleDirectionChange() {
    onDirectionChange(direction === "word" ? "meaning" : "word");

    setIsFlipped(false);
  }

  function handleAnswer(known) {
    if (isFinished || roundSaved.current) return;

    setAnswers((previous) => {
      if (previous.length !== currentIndex) {
        return previous;
      }

      return [
        ...previous,
        {
          card: currentCard,
          known,
        },
      ];
    });

    setIsFlipped(false);

    const isLastCard = currentIndex === roundCards.length - 1;

    if (isLastCard) {
      roundSaved.current = true;

      saveStudyRound({
        deckName,
        knownCount: knownCount + (known ? 1 : 0),
        reviewCount: reviewCards.length + (known ? 0 : 1),
      });
    }
  }

  function startRound(nextCards) {
    roundSaved.current = false;

    setRoundCards(nextCards);
    setAnswers([]);
    setIsFlipped(false);
  }

  function handleExit() {
    if (
      !isFinished &&
      currentIndex > 0 &&
      !window.confirm(t("study.confirmExit"))
    ) {
      return;
    }

    onExit();
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleExit}
          className="flex items-center gap-2 border-0
            bg-transparent text-sm text-app-muted
            hover:text-brand"
        >
          <ArrowLeft size={18} />
          {t("study.exit")}
        </button>

        <h2 className="font-semibold text-app-text">{deckName}</h2>
      </header>

      {!isFinished && (
        <button
          type="button"
          onClick={handleDirectionChange}
          title={t("study.changeDirection")}
          className="flex w-full items-center
      justify-between gap-3 rounded-xl
      border border-solid border-app-border
      bg-app-surface px-4 py-3 text-sm
      text-app-text hover:bg-brand/5"
        >
          <span>
            {t("study.direction")}:{" "}
            <span className="font-medium text-brand">
              {t(
                direction === "word" ? "study.wordFirst" : "study.meaningFirst",
              )}
            </span>
          </span>

          <ArrowLeftRight size={18} className="shrink-0 text-brand" />
        </button>
      )}

      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-sm text-app-muted">
          <span>{t("study.progress")}</span>

          <span>
            {currentIndex} / {roundCards.length}
          </span>
        </div>

        <div
          role="progressbar"
          aria-label={t("study.progress")}
          aria-valuenow={currentIndex}
          aria-valuemin={0}
          aria-valuemax={roundCards.length}
          className="h-2 overflow-hidden rounded-full bg-app-border"
        >
          <div
            className="h-full rounded-full bg-brand
              transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {isFinished ? (
        <StudySummary
          deckName={deckName}
          knownCount={knownCount}
          reviewCount={reviewCards.length}
          onRepeat={() => startRound(reviewCards)}
          onRestart={() => startRound(cards)}
          onExit={onExit}
        />
      ) : (
        <>
          <Flashcard
            key={currentCard.id}
            card={currentCard}
            showMeaning={showMeaning}
            onFlip={() => setIsFlipped((previous) => !previous)}
            onAnswer={handleAnswer}
            hasNextCard={currentIndex < roundCards.length - 1}
          />

          <div className="flex justify-between text-sm">
            <span className="text-emerald-600">
              {t("study.known")}: {knownCount}
            </span>

            <span className="text-orange-600">
              {t("study.review")}: {reviewCards.length}
            </span>
          </div>
        </>
      )}
    </div>
  );
}

export default StudySession;
