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
import WordTranslation from "../components/WordTranslation";
import "../styles/collections.css";

function Favorites() {
  const { t, i18n } = useTranslation();
  const { favorites } = useFavorites();
  const targetLanguage = i18n.resolvedLanguage || "pl";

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
        <div className="collection-empty">
          <span className="collection-empty-icon">
            <Heart size={30} />
          </span>
          <h2>{t("favorites.emptyTitle")}</h2>
          <p>{t("favorites.emptyDescription")}</p>
          <Link to="/" className="primary-button">
            {t("favorites.goToDashboard")}
          </Link>
        </div>
      ) : (
        <div className="collection-stack">
          {groups.map((group) => (
            <section key={group.language} className="collection-group">
              <header className="collection-group-header">
                <span className="collection-language-code">
                  {group.language}
                </span>
                <h2>{t(`languages.${group.language}`)}</h2>
                <span className="collection-count">{group.words.length}</span>
              </header>

              <div className="collection-grid favorites-grid">
                {group.words.map((favorite) => (
                  <article
                    key={favorite.id}
                    className="collection-card favorite-card"
                  >
                    <div className="favorite-card-header">
                      <div className="favorite-word">
                        {favorite.level && (
                          <span
                            className="mb-2 inline-flex rounded-md
                            bg-brand/10 px-2.5 py-1 text-xs
                            font-semibold text-brand"
                          >
                            {favorite.level}
                          </span>
                        )}
                        <h3 lang={favorite.language}>{favorite.word}</h3>
                        {favorite.phonetic && (
                          <p className="favorite-phonetic">
                            {favorite.phonetic}
                          </p>
                        )}
                      </div>
                      <div className="favorite-card-actions">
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

                    <WordTranslation
                      word={favorite.word}
                      language={favorite.language}
                    />

                    <div className="favorite-meaning">
                      <h4 className="collection-label">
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

                    <div className="collection-card-footer">
                      {favorite.source && (
                        <div className="collection-source">
                          <span>{t("vocabulary.source")}:</span>
                          {favorite.source.url ? (
                            <a
                              href={favorite.source.url}
                              target="_blank"
                              rel="noreferrer"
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
                              >
                                {favorite.source.license}
                              </a>
                            ) : (
                              <span>{favorite.source.license}</span>
                            ))}
                        </div>
                      )}
                      <div className="collection-actions">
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
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </>
  );
}

export default Favorites;
