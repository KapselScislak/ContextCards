import { Link } from "react-router";
import { Layers } from "lucide-react";
import { useTranslation } from "react-i18next";

import "../styles/footer.css";

const FOOTER_LINKS = [
  { path: "/", label: "dashboard.title" },
  { path: "/decks", label: "decks.title" },
  { path: "/library", label: "library.title" },
  { path: "/study", label: "study.title" },
];

const SOURCES = [
  {
    name: "LingvoBerry",
    url: "https://lingvoberry.com/wordlists",
  },
  {
    name: "EnglishCue",
    url: "https://englishcue.app/",
  },
  {
    name: "Wiktionary",
    url: "https://www.wiktionary.org/",
  },
  {
    name: "FreeDictionaryAPI",
    url: "https://freedictionaryapi.com/",
  },
  {
    name: "DeepL",
    url: "https://www.deepl.com/",
  },
];

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="app-footer">
      <div className="footer-grid">
        <div className="footer-about">
          <Link to="/" className="footer-brand">
            <span className="footer-brand-icon">
              <Layers size={22} />
            </span>

            <span>ContextCards</span>
          </Link>

          <p>{t("footer.tagline")}</p>
        </div>

        <nav className="footer-column" aria-label={t("footer.application")}>
          <h2>{t("footer.application")}</h2>

          {FOOTER_LINKS.map((link) => (
            <Link key={link.path} to={link.path}>
              {t(link.label)}
            </Link>
          ))}
        </nav>

        <div className="footer-column">
          <h2>{t("footer.sources")}</h2>

          {SOURCES.map((source) => (
            <a
              key={source.name}
              href={source.url}
              target="_blank"
              rel="noreferrer"
            >
              {source.name}
            </a>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} ContextCards</span>

        <span>{t("footer.project")} · v1.0</span>
      </div>
    </footer>
  );
}

export default Footer;
