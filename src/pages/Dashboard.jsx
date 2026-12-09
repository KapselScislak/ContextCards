import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { ArrowRight, BookOpen, Layers } from "lucide-react";
import DailyWordCard from "../components/dashboard/DailyWordCard";
import PageHeader from "../components/PageHeader";

function Dashboard() {
  const { t } = useTranslation();

  return (
    <>
      <PageHeader
        title={t("dashboard.title")}
        description={t("dashboard.description")}
      />

      <section className="dashboard-hero">
        <span className="hero-eyebrow">{t("dashboard.heroLabel")}</span>

        <h2>{t("dashboard.heroTitle")}</h2>

        <p>{t("dashboard.heroDescription")}</p>

        <Link to="/dictionary" className="hero-button">
          {t("dashboard.heroButton")}
          <ArrowRight size={18} />
        </Link>
      </section>

      <DailyWordCard />

      <h2 className="section-title">{t("dashboard.quickActions")}</h2>

      <div className="quick-actions">
        <Link to="/dictionary" className="quick-card">
          <div className="quick-card-icon">
            <BookOpen size={24} />
          </div>

          <h3>{t("dashboard.discoverTitle")}</h3>
          <p>{t("dashboard.discoverDescription")}</p>

          <ArrowRight size={18} className="quick-card-arrow" />
        </Link>

        <Link to="/decks" className="quick-card">
          <div className="quick-card-icon">
            <Layers size={24} />
          </div>

          <h3>{t("dashboard.decksTitle")}</h3>
          <p>{t("dashboard.decksDescription")}</p>

          <ArrowRight size={18} className="quick-card-arrow" />
        </Link>
      </div>
    </>
  );
}

export default Dashboard;
