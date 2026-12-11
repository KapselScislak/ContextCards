import { useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import {
  Layers, Copy, Heart, GraduationCap, BookOpen,
  CheckCircle, RotateCcw, ChartNoAxesColumn,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import { useDecks } from "../context/DecksContext";
import { useFavorites } from "../context/FavoritesContext";
import { loadStudyHistory, calculateStudyStats } from "../services/studyStats";
import "../styles/study.css";

function StatCard({ icon: Icon, label, value, color = "" }) {
  return (
    <article className={`study-stat-card ${color}`}>
      <div className="study-icon"><Icon size={22} /></div>
      <div className="study-stat-content">
        <p>{value}</p>
        <h3>{label}</h3>
      </div>
    </article>
  );
}

function Statistics() {
  const { t } = useTranslation();
  const { decks } = useDecks();
  const { favorites } = useFavorites();
  const [history] = useState(loadStudyHistory);
  const stats = calculateStudyStats(history);
  const cardCount = decks.reduce((total, deck) => total + deck.cards.length, 0);

  return (
    <>
      <PageHeader title={t("statistics.title")} description={t("statistics.description")} />
      <div className="study-statistics">
        <section className="study-stat-section">
          <h2 className="section-title">{t("statistics.collection")}</h2>
          <div className="study-stat-grid study-stat-grid-collection">
            <StatCard icon={Layers} label={t("statistics.decks")} value={decks.length} />
            <StatCard icon={Copy} label={t("statistics.cards")} value={cardCount} />
            <StatCard icon={Heart} label={t("statistics.favorites")} value={favorites.length} />
          </div>
        </section>

        <section className="study-stat-section">
          <h2 className="section-title">{t("statistics.learningProgress")}</h2>
          <div className="study-stat-grid study-stat-grid-learning">
            <StatCard icon={GraduationCap} label={t("statistics.completedRounds")} value={stats.completedRounds} />
            <StatCard icon={BookOpen} label={t("statistics.reviewedCards")} value={stats.totalCards} />
            <StatCard icon={CheckCircle} label={t("statistics.knownAnswers")} value={stats.knownCount} color="study-known" />
            <StatCard icon={RotateCcw} label={t("statistics.reviewAnswers")} value={stats.reviewCount} color="study-review" />
          </div>

          {stats.totalCards > 0 ? (
            <article className="study-panel study-rate">
              <div className="study-rate-header">
                <h3>{t("statistics.successRate")}</h3>
                <span>{stats.successRate}%</span>
              </div>
              <div
                role="meter"
                aria-label={t("statistics.successRate")}
                aria-valuenow={stats.successRate}
                aria-valuemin={0}
                aria-valuemax={100}
                className="study-rate-meter"
              >
                <div className="study-rate-known" style={{ width: `${(stats.knownCount / stats.totalCards) * 100}%` }} />
                <div className="study-rate-review" />
              </div>
              <div className="study-counts">
                <span className="study-known">{t("study.known")}: {stats.knownCount}</span>
                <span className="study-review">{t("study.review")}: {stats.reviewCount}</span>
              </div>
              <p>{t("statistics.successDescription")}</p>
            </article>
          ) : (
            <article className="study-panel study-empty">
              <div className="study-icon"><ChartNoAxesColumn size={28} /></div>
              <h3>{t("statistics.emptyTitle")}</h3>
              <p>{t("statistics.emptyDescription")}</p>
              <Link to="/study" className="primary-button">{t("study.start")}</Link>
            </article>
          )}
        </section>
      </div>
    </>
  );
}

export default Statistics;
