import { Link } from "react-router";
import { useTranslation } from "react-i18next";

import {
  ArrowRight,
  Layers,
  Copy,
  Heart,
  GraduationCap,
  ChartNoAxesColumn,
} from "lucide-react";

import DailyWordCard from "../components/dashboard/DailyWordCard";
import PageHeader from "../components/PageHeader";

import { useDecks } from "../context/DecksContext";
import { useFavorites } from "../context/FavoritesContext";

const QUICK_ACTIONS = [
  {
    path: "/decks",
    icon: Layers,
    title: "dashboard.decksTitle",
    description: "dashboard.decksDescription",
  },
  {
    path: "/study",
    icon: GraduationCap,
    title: "study.title",
    description: "study.description",
  },
  {
    path: "/statistics",
    icon: ChartNoAxesColumn,
    title: "statistics.title",
    description: "statistics.description",
  },
];

function Dashboard() {
  const { t } = useTranslation();
  const { decks } = useDecks();
  const { favorites } = useFavorites();

  const cardCount = decks.reduce((total, deck) => total + deck.cards.length, 0);

  const collectionStats = [
    {
      id: "decks",
      icon: Layers,
      label: "statistics.decks",
      value: decks.length,
      path: "/decks",
    },
    {
      id: "cards",
      icon: Copy,
      label: "statistics.cards",
      value: cardCount,
      path: "/decks",
    },
    {
      id: "favorites",
      icon: Heart,
      label: "statistics.favorites",
      value: favorites.length,
      path: "/favorites",
    },
  ];

  return (
    <>
      <PageHeader
        title={t("dashboard.title")}
        description={t("dashboard.description")}
      />

      <div className="dashboard-content">
        {/* Powitanie */}
        <section className="dashboard-hero">
          <div className="hero-content">
            <span className="hero-eyebrow">{t("dashboard.heroLabel")}</span>
            <h2>{t("dashboard.heroTitle")}</h2>
            <p>{t("dashboard.heroDescription")}</p>

            <Link to="/study" className="hero-button">
              {t("navigation.study")}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          {/* Dekoracyjne fiszki — bez dodatkowej logiki */}
          <div className="hero-art" aria-hidden="true">
            <div className="hero-flashcard hero-flashcard-back" />
            <div className="hero-flashcard hero-flashcard-middle" />
            <div className="hero-flashcard hero-flashcard-front">
              <div className="hero-flashcard-heading">
                <span>EN / PL</span>
                <Layers size={18} />
              </div>
              <span className="hero-flashcard-word">hello.</span>
              <span className="hero-flashcard-meaning">cześć.</span>
            </div>
          </div>
        </section>

        {/* Statystyki kolekcji */}
        <section>
          <h2 className="section-title">{t("statistics.collection")}</h2>

          <div className="dashboard-stats">
            {collectionStats.map(({ id, icon: Icon, label, value, path }) => (
              <Link key={id} to={path} className="dashboard-stat-card">
                <div className="dashboard-stat-icon">
                  <Icon size={22} aria-hidden="true" />
                </div>

                <div className="dashboard-stat-content">
                  <span className="dashboard-stat-value">{value}</span>
                  <span className="dashboard-stat-label">{t(label)}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Słówko dnia */}
        <DailyWordCard />

        {/* Szybkie akcje */}
        <section>
          <h2 className="section-title">{t("dashboard.quickActions")}</h2>

          <div className="quick-actions">
            {QUICK_ACTIONS.map(({ path, icon: Icon, title, description }) => (
              <Link key={path} to={path} className="quick-card">
                <div className="quick-card-icon">
                  <Icon size={24} aria-hidden="true" />
                </div>

                <h3>{t(title)}</h3>
                <p>{t(description)}</p>

                <ArrowRight
                  size={18}
                  className="quick-card-arrow"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default Dashboard;
