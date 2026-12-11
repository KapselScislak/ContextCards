import { Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useFavorites } from "../context/FavoritesContext";

function FavoriteButton({ word, language, details = {}, disabled = false }) {
  const { t } = useTranslation();
  const { isFavorite, toggleFavorite } = useFavorites();

  const active = isFavorite(word, language);

  const label = active ? t("favorites.remove") : t("favorites.add");

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(word, language, details)}
      disabled={disabled}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className={`inline-flex size-11 shrink-0 items-center
        justify-center rounded-xl border-0
        transition-colors disabled:cursor-not-allowed
        disabled:opacity-50 ${
          active
            ? "bg-rose-500/10 text-rose-600 hover:bg-rose-500/20"
            : "bg-app-bg text-app-muted hover:bg-rose-500/10 hover:text-rose-600"
        }`}
    >
      <Heart size={22} fill={active ? "currentColor" : "none"} />
    </button>
  );
}

export default FavoriteButton;
