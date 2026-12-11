import { Link } from "react-router";
import { Heart } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useFavorites } from "../context/FavoritesContext";
import { SUPPORTED_LANGUAGES } from "../constants/language";

import PageHeader from "../components/PageHeader";
import FavoriteButton from "../components/FavoriteButton";
import PronunciationButton from "../components/PronunciationButton";
import CreateCardLink from "../components/CreateCardLink";
import TranslatableText from "../components/TranslatableText";

function Favorites() {
  const { t, i18n } = useTranslation();
  const { favorites } = useFavorites();

  const targetLanguage = i18n.resolvedLanguage || "pl";

  const groups = SUPPORTED_LANGUAGES.map((language) => ({
    language: language.code,
    words: favorites.filter((favorite) => favorite.language === language.code),
  })).filter((group) => group.words.length > 0);

  return (
    <div className="flex flex-col gap-6">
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
            to="/"
            className="rounded-xl bg-brand px-5 py-3
              font-medium text-white hover:bg-brand-hover"
          >
            {t("favorites.goToDashboard")}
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

              <div className="grid gap-3 xl:grid-cols-2">
                {group.words.map((favorite) => (
                  <article
                    key={favorite.id}
                    className="flex min-w-0 flex-col gap-4
                      rounded-xl border border-solid
                      border-app-border bg-app-surface
                      p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start gap-3">
                      <div className="min-w-0 flex-1">
                        <h3
                          className="wrap-break-words
                            text-2xl font-semibold text-app-text"
                        >
                          {favorite.word}
                        </h3>

                        {favorite.phonetic && (
                          <p className="mt-1 wrap-break-words text-sm text-app-muted">
                            {favorite.phonetic}
                          </p>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <PronunciationButton
                          word={favorite.word}
                          language={favorite.language}
                        />

                        <FavoriteButton
                          word={favorite.word}
                          language={favorite.language}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <h4
                        className="m-0 text-xs font-semibold
                          uppercase tracking-wide text-app-muted"
                      >
                        {t("favorites.meaning")}
                      </h4>

                      {favorite.meaning ? (
                        <TranslatableText
                          key={`${favorite.id}:${targetLanguage}`}
                          text={favorite.meaning}
                          from={favorite.meaningLanguage || "en"}
                          to={targetLanguage}
                        />
                      ) : (
                        <p className="text-sm text-app-muted">
                          {t("favorites.noMeaning")}
                        </p>
                      )}
                    </div>

                    <div
                      className="mt-auto flex flex-col gap-3
                        border-0 border-t border-solid
                        border-app-border pt-4"
                    >
                      {favorite.source && (
                        <div
                          className="flex flex-wrap gap-1
                            text-xs text-app-muted"
                        >
                          <span>{t("vocabulary.source")}:</span>

                          {favorite.source.url ? (
                            <a
                              href={favorite.source.url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-brand hover:underline"
                            >
                              {favorite.source.label}
                            </a>
                          ) : (
                            <span>{favorite.source.label}</span>
                          )}

                          {favorite.source.license &&
                            (favorite.source.licenseUrl ? (
                              <a
                                href={favorite.source.licenseUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-brand hover:underline"
                              >
                                {favorite.source.license}
                              </a>
                            ) : (
                              <span>{favorite.source.license}</span>
                            ))}
                        </div>
                      )}

                      <CreateCardLink
                        word={favorite.word}
                        language={favorite.language}
                        meaning={
                          favorite.meaningLanguage === targetLanguage
                            ? favorite.meaning || ""
                            : ""
                        }
                        source={favorite.source || null}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
