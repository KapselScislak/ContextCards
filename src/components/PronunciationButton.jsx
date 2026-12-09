import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Volume2 } from "lucide-react";
import { SUPPORTED_LANGUAGES } from "../constants/language";

function PronunciationButton({ word, language }) {
  const { t } = useTranslation();
  const [error, setError] = useState("");

  const isSupported =
    "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  function handleSpeak() {
    if (!isSupported || !word) return;

    setError("");

    const locale =
      SUPPORTED_LANGUAGES.find((item) => item.code === language)?.locale ||
      language;

    const utterance = new SpeechSynthesisUtterance(word);

    utterance.lang = locale;
    utterance.rate = 0.85;
    utterance.pitch = 1;
    utterance.volume = 1;

    const synthesis = window.speechSynthesis;

    const voices = synthesis.getVoices();

    const voice =
      voices.find((voice) => voice.lang === locale) ||
      voices.find((voice) => voice.lang.split("-")[0] === language);

    if (voice) {
      utterance.voice = voice;
    }

    utterance.onerror = (event) => {
      if (!["canceled", "interrupted"].includes(event.error)) {
        setError("errors.pronunciation");
      }
    };

    synthesis.cancel();
    synthesis.speak(utterance);
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleSpeak}
        disabled={!isSupported}
        title={t("dictionary.pronunciation", { word })}
        aria-label={t("dictionary.pronunciation", { word })}
        className="inline-flex size-11 items-center justify-center
          rounded-xl border-0 bg-brand/10 text-brand
          transition-colors hover:bg-brand hover:text-white
          disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Volume2 size={22} />
      </button>

      {error && (
        <p className="text-xs text-red-600" role="alert">
          {t(error)}
        </p>
      )}
    </div>
  );
}

export default PronunciationButton;
