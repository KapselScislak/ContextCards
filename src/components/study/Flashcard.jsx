import { useState, useRef, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import {
  Check,
  RotateCcw,
  RefreshCw,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import {
  motion as Motion,
  animate,
  useMotionValue,
  useTransform,
  useReducedMotion,
} from "motion/react";

const SWIPE_THRESHOLD = 100;

const faceClass = "study-flashcard-face";

const faceStyle = {
  gridArea: "1 / 1",
  backfaceVisibility: "hidden",
  WebkitBackfaceVisibility: "hidden",
};

function Flashcard({ card, showMeaning, onFlip, onAnswer, hasNextCard }) {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  const [isLeaving, setIsLeaving] = useState(false);

  const didDrag = useRef(false);
  const leavingRef = useRef(false);
  const animationRef = useRef(null);

  const x = useMotionValue(0);

  const rotate = useTransform(x, [-200, 0, 200], [-12, 0, 12]);

  const knownOpacity = useTransform(x, [-150, 0], [1, 0]);

  const reviewOpacity = useTransform(x, [0, 150], [0, 1]);

  const opacity = useTransform(x, [-600, -150, 0, 150, 600], [0, 1, 1, 1, 0]);

  // Zatrzymanie animacji po usunięciu komponentu
  useEffect(() => {
    return () => {
      animationRef.current?.stop();
    };
  }, []);

  // Ocenianie fiszki
  const chooseAnswer = useCallback(
    (known) => {
      if (leavingRef.current) return;

      leavingRef.current = true;
      setIsLeaving(true);

      if (reducedMotion) {
        onAnswer(known);
        return;
      }

      const distance = Math.max(window.innerWidth, 600);
      const targetX = known ? -distance : distance;

      animationRef.current = animate(x, targetX, {
        type: "tween",
        duration: 0.55,
        ease: "easeInOut",
        onComplete: () => onAnswer(known),
      });
    },
    [reducedMotion, onAnswer, x],
  );

  // Obsługa klawiatury
  useEffect(() => {
    function handleKeyDown(event) {
      const isSpace = event.code === "Space" || event.key === " ";

      const isLeft = event.key === "ArrowLeft";
      const isRight = event.key === "ArrowRight";

      if (!isSpace && !isLeft && !isRight) return;

      // Nie przechwytujemy klawiszy podczas pisania
      if (
        event.target instanceof HTMLElement &&
        (event.target.closest("input, textarea, select") ||
          event.target.isContentEditable)
      ) {
        return;
      }

      // Nie przechwytujemy skrótów systemowych
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.shiftKey ||
        event.isComposing ||
        event.defaultPrevented
      ) {
        return;
      }

      // Blokujemy domyślne przewijanie strony
      event.preventDefault();

      // Blokujemy przytrzymywanie klawisza
      // oraz ocenianie podczas animacji
      if (event.repeat || leavingRef.current) return;

      if (isLeft) {
        chooseAnswer(true);
      } else if (isRight) {
        chooseAnswer(false);
      } else if (isSpace) {
        onFlip();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [chooseAnswer, onFlip]);

  // Obsługa przeciągania
  function handleDragEnd(event, info) {
    if (event.type === "pointercancel") return;

    if (info.offset.x <= -SWIPE_THRESHOLD) {
      chooseAnswer(true);
    } else if (info.offset.x >= SWIPE_THRESHOLD) {
      chooseAnswer(false);
    }
  }

  // Obracanie fiszki po kliknięciu
  function handleClick(event) {
    if (leavingRef.current) return;

    if (!didDrag.current || event.detail === 0) {
      onFlip();
    }
  }

  // Przednia i tylna strona fiszki
  const faces = [
    {
      id: "word",
      label: t(`languages.${card.language}`),
      text: card.word,
      rotation: 0,
    },
    {
      id: "meaning",
      label: t("cards.meaning"),
      text: card.meaning,
      rotation: 180,
    },
  ];

  return (
    <div className="study-flashcard">
      <div className="study-flashcard-stage">
        {/* Stos fiszek */}
        {hasNextCard && (
          <>
            <div
              aria-hidden="true"
              className="study-stack study-stack-back"
            />

            <div
              aria-hidden="true"
              className="study-stack study-stack-front"
            />
          </>
        )}

        {/* Przeciągana fiszka */}
        <Motion.button
          type="button"
          drag={isLeaving ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.85}
          dragMomentum={false}
          onPointerDown={() => {
            didDrag.current = false;
          }}
          onDragStart={() => {
            didDrag.current = true;
          }}
          onDragEnd={handleDragEnd}
          onClick={handleClick}
          disabled={isLeaving}
          aria-keyshortcuts="Space"
          aria-label={`${
            showMeaning ? card.meaning : card.word
          }. ${t("study.flip")}`}
          style={{
            x,
            rotate: reducedMotion ? 0 : rotate,
            opacity,
            perspective: "1000px",
            touchAction: "pan-y",
          }}
          className="study-flashcard-button"
        >
          {/* Obrót całej fiszki w 3D */}
          <Motion.span
            initial={false}
            animate={{
              rotateY: showMeaning ? 180 : 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.4,
              ease: "easeInOut",
            }}
            style={{
              transformStyle: "preserve-3d",
            }}
            className="study-flashcard-inner"
          >
            {faces.map((face) => (
              <span
                key={face.id}
                aria-hidden={face.id === "word" ? showMeaning : !showMeaning}
                className={`${faceClass} study-face-${face.id}`}
                style={{
                  ...faceStyle,
                  transform: `rotateY(${face.rotation}deg)`,
                }}
              >
                {/* Zielone oznaczenie */}
                <Motion.span
                  aria-hidden="true"
                  style={{ opacity: knownOpacity }}
                  className="study-swipe-overlay study-swipe-known"
                >
                  <span
                    className="study-swipe-badge"
                  >
                    <Check size={18} />
                    {t("study.known")}
                  </span>
                </Motion.span>

                {/* Pomarańczowe oznaczenie */}
                <Motion.span
                  aria-hidden="true"
                  style={{ opacity: reviewOpacity }}
                  className="study-swipe-overlay study-swipe-review"
                >
                  <span
                    className="study-swipe-badge"
                  >
                    <RotateCcw size={18} />
                    {t("study.review")}
                  </span>
                </Motion.span>

                {/* Zawartość fiszki */}
                <span
                  className="study-face-label"
                >
                  {face.label}
                </span>

                <span
                  className="study-face-text"
                  lang={face.id === "word" ? card.language : undefined}
                >
                  {face.text}
                </span>

                <span
                  className="study-face-hint"
                >
                  <RefreshCw size={16} />
                  {t("study.flip")}
                </span>
              </span>
            ))}
          </Motion.span>
        </Motion.button>
      </div>

      {/* Wskazówki przeciągania */}
      <div
        className="study-swipe-hints"
      >
        <span className="flex items-center gap-1">
          <ArrowLeft size={16} />
          {t("study.swipeLeft")}
        </span>

        <span className="flex items-center gap-1">
          {t("study.swipeRight")}
          <ArrowRight size={16} />
        </span>
      </div>

      {/* Przyciski oceniania */}
      <div className="study-answer-buttons">
        <button
          type="button"
          disabled={isLeaving}
          onClick={() => chooseAnswer(true)}
          aria-keyshortcuts="ArrowLeft"
          className="study-answer study-known"
        >
          <Check size={20} />
          {t("study.known")}
        </button>

        <button
          type="button"
          disabled={isLeaving}
          onClick={() => chooseAnswer(false)}
          aria-keyshortcuts="ArrowRight"
          className="study-answer study-review"
        >
          <RotateCcw size={20} />
          {t("study.review")}
        </button>
      </div>

      {/* Instrukcja obsługi klawiatury */}
      <div
        className="study-keyboard"
      >
        <span className="flex items-center gap-2">
          <kbd
            className="study-key"
          >
            ←
          </kbd>
          {t("study.known")}
        </span>

        <span className="flex items-center gap-2">
          <kbd
            className="study-key"
          >
            {t("study.spaceKey")}
          </kbd>
          {t("study.flipShort")}
        </span>

        <span className="flex items-center gap-2">
          <kbd
            className="study-key"
          >
            →
          </kbd>
          {t("study.review")}
        </span>
      </div>
    </div>
  );
}

export default Flashcard;
