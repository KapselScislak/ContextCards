import { Link } from "react-router";
import { useTranslation } from "react-i18next";

import {
  ArrowRight,
  BookOpen,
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
    path: "/dictionary",
    icon: BookOpen,
    title: "dashboard.discoverTitle",
    description: "dashboard.discoverDescription",
  },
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
          <span className="hero-eyebrow">{t("dashboard.heroLabel")}</span>

          <h2>{t("dashboard.heroTitle")}</h2>

          <p>{t("dashboard.heroDescription")}</p>

          <Link to="/dictionary" className="hero-button">
            {t("dashboard.heroButton")}
            <ArrowRight size={18} />
          </Link>
        </section>

        {/* Statystyki kolekcji */}
        <section>
          <h2 className="section-title">{t("statistics.collection")}</h2>

          <div className="dashboard-stats">
            {collectionStats.map(({ id, icon: Icon, label, value, path }) => (
              <Link key={id} to={path} className="dashboard-stat-card">
                <div className="dashboard-stat-icon">
                  <Icon size={22} />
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
                  <Icon size={24} />
                </div>

                <h3>{t(title)}</h3>
                <p>{t(description)}</p>

                <ArrowRight size={18} className="quick-card-arrow" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default Dashboard;
