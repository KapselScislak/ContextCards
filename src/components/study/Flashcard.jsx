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

const faceClass =
  "relative flex min-h-[300px] min-w-0 flex-col " +
  "items-center justify-center gap-6 rounded-3xl " +
  "border border-solid border-app-border " +
  "bg-app-surface p-8 text-center shadow-sm";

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
    <div className="flex flex-col gap-5">
      <div className="relative isolate overflow-x-clip px-2 py-4">
        {/* Stos fiszek */}
        {hasNextCard && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute
                inset-x-10 bottom-0 top-9
                rounded-3xl border border-solid
                border-app-border bg-app-surface opacity-50"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute
                inset-x-6 bottom-2 top-6
                rounded-3xl border border-solid
                border-app-border bg-app-surface opacity-80"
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
          className="relative z-10 block w-full cursor-grab
            select-none border-0 bg-transparent p-0
            active:cursor-grabbing"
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
            className="pointer-events-none relative grid w-full"
          >
            {faces.map((face) => (
              <span
                key={face.id}
                aria-hidden={face.id === "word" ? showMeaning : !showMeaning}
                className={faceClass}
                style={{
                  ...faceStyle,
                  transform: `rotateY(${face.rotation}deg)`,
                }}
              >
                {/* Zielone oznaczenie */}
                <Motion.span
                  aria-hidden="true"
                  style={{ opacity: knownOpacity }}
                  className="pointer-events-none absolute inset-0
                    rounded-3xl border-2 border-solid
                    border-emerald-500 bg-emerald-500/10"
                >
                  <span
                    className="absolute left-4 top-4 flex
                      items-center gap-2 rounded-lg
                      bg-emerald-500 px-3 py-2
                      text-sm font-bold text-white"
                  >
                    <Check size={18} />
                    {t("study.known")}
                  </span>
                </Motion.span>

                {/* Pomarańczowe oznaczenie */}
                <Motion.span
                  aria-hidden="true"
                  style={{ opacity: reviewOpacity }}
                  className="pointer-events-none absolute inset-0
                    rounded-3xl border-2 border-solid
                    border-orange-500 bg-orange-500/10"
                >
                  <span
                    className="absolute right-4 top-4 flex
                      items-center gap-2 rounded-lg
                      bg-orange-500 px-3 py-2
                      text-sm font-bold text-white"
                  >
                    <RotateCcw size={18} />
                    {t("study.review")}
                  </span>
                </Motion.span>

                {/* Zawartość fiszki */}
                <span
                  className="relative text-xs font-semibold
                    uppercase tracking-widest text-brand"
                >
                  {face.label}
                </span>

                <span
                  className="relative max-w-full wrap-break-word
                    text-3xl font-bold text-app-text
                    sm:text-4xl"
                >
                  {face.text}
                </span>

                <span
                  className="relative flex items-center gap-2
                    text-sm text-app-muted"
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
        className="flex items-center justify-between
          gap-3 text-xs text-app-muted"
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
      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          disabled={isLeaving}
          onClick={() => chooseAnswer(true)}
          aria-keyshortcuts="ArrowLeft"
          className="flex items-center justify-center
            gap-2 rounded-xl border-0
            bg-emerald-500/10 px-4 py-4
            font-medium text-emerald-600
            hover:bg-emerald-500/20
            disabled:opacity-50"
        >
          <Check size={20} />
          {t("study.known")}
        </button>

        <button
          type="button"
          disabled={isLeaving}
          onClick={() => chooseAnswer(false)}
          aria-keyshortcuts="ArrowRight"
          className="flex items-center justify-center
            gap-2 rounded-xl border-0
            bg-orange-500/10 px-4 py-4
            font-medium text-orange-600
            hover:bg-orange-500/20
            disabled:opacity-50"
        >
          <RotateCcw size={20} />
          {t("study.review")}
        </button>
      </div>

      {/* Instrukcja obsługi klawiatury */}
      <div
        className="hidden flex-wrap items-center
          justify-center gap-x-5 gap-y-2
          text-xs text-app-muted md:flex"
      >
        <span className="flex items-center gap-2">
          <kbd
            className="rounded-md border border-solid
              border-app-border bg-app-surface px-2 py-1"
          >
            ←
          </kbd>
          {t("study.known")}
        </span>

        <span className="flex items-center gap-2">
          <kbd
            className="rounded-md border border-solid
              border-app-border bg-app-surface px-2 py-1"
          >
            {t("study.spaceKey")}
          </kbd>
          {t("study.flipShort")}
        </span>

        <span className="flex items-center gap-2">
          <kbd
            className="rounded-md border border-solid
              border-app-border bg-app-surface px-2 py-1"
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
