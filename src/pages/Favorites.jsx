import { Link } from "react-router";
import { Heart, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useFavorites } from "../context/FavoritesContext";
import { SUPPORTED_LANGUAGES } from "../constants/language";
import PageHeader from "../components/PageHeader";
import FavoriteButton from "../components/FavoriteButton";
import PronunciationButton from "../components/PronunciationButton";

function Favorites() {
  const { t } = useTranslation();
  const { favorites } = useFavorites();

  const groups = SUPPORTED_LANGUAGES.map((language) => ({
    language: language.code,
    words: favorites.filter((favorite) => favorite.language === language.code),
  })).filter((group) => group.words.length > 0);

  return (
    <>
      <PageHeader
        title={t("favorites.title")}
        description={t("favorites.description")}
      />

      {favorites.length === 0 ? (
        <div
          className="flex flex-col items-center gap-4
            rounded-2xl border border-solid border-app-border
            bg-app-surface p-10 text-center"
        >
          <Heart size={48} className="text-app-muted" />

          <h2 className="text-xl font-semibold text-app-text">
            {t("favorites.emptyTitle")}
          </h2>

          <p className="text-app-muted">{t("favorites.emptyDescription")}</p>

          <Link
            to="/dictionary"
            className="rounded-xl bg-brand px-5 py-3
              font-medium text-white hover:bg-brand-hover"
          >
            {t("favorites.goToDictionary")}
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {groups.map((group) => (
            <section key={group.language} className="flex flex-col gap-3">
              <header className="flex items-center gap-3">
                <span
                  className="flex size-10 items-center
                    justify-center rounded-xl bg-brand/10
                    text-sm font-semibold uppercase text-brand"
                >
                  {group.language}
                </span>

                <h2 className="text-xl font-semibold text-app-text">
                  {t(`languages.${group.language}`)}
                </h2>

                <span
                  className="ml-auto rounded-lg bg-app-surface
                    px-3 py-1 text-sm text-app-muted"
                >
                  {group.words.length}
                </span>
              </header>

              {group.words.map((favorite) => (
                <article
                  key={favorite.id}
                  className="flex flex-wrap items-center gap-3
                    rounded-xl border border-solid border-app-border
                    bg-app-surface p-4 shadow-sm"
                >
                  <h3
                    className="min-w-0 flex-1 wrap-break-word
                      text-lg font-semibold text-app-text"
                  >
                    {favorite.word}
                  </h3>

                  <div className="flex items-center gap-2">
                    <PronunciationButton
                      word={favorite.word}
                      language={favorite.language}
                    />

                    <FavoriteButton
                      word={favorite.word}
                      language={favorite.language}
                    />

                    <Link
                      to={{
                        pathname: "/dictionary",
                        search: `?${new URLSearchParams({
                          word: favorite.word,
                          language: favorite.language,
                        })}`,
                      }}
                      title={t("favorites.open")}
                      aria-label={t("favorites.open")}
                      className="inline-flex size-11 items-center
                        justify-center rounded-xl bg-app-bg
                        text-app-muted hover:bg-brand/10
                        hover:text-brand"
                    >
                      <ArrowRight size={20} />
                    </Link>
                  </div>
                </article>
              ))}
            </section>
          ))}
        </div>
      )}
    </>
  );
}

export default Favorites;
