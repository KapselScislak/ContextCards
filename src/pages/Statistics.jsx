import { useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";

import {
  Layers,
  Copy,
  Heart,
  GraduationCap,
  BookOpen,
  CheckCircle,
  RotateCcw,
  ChartNoAxesColumn,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import { useDecks } from "../context/DecksContext";
import { useFavorites } from "../context/FavoritesContext";

import { loadStudyHistory, calculateStudyStats } from "../services/studyStats";

function StatCard({ icon: Icon, label, value, color = "text-brand" }) {
  return (
    <article
      className="flex min-w-0 flex-col gap-3
        rounded-2xl border border-solid
        border-app-border bg-app-surface p-5 shadow-sm"
    >
      <div
        className={`flex size-11 items-center
          justify-center rounded-xl bg-app-bg ${color}`}
      >
        <Icon size={22} />
      </div>

      <p className="text-3xl font-bold text-app-text">{value}</p>

      <h3 className="text-sm font-medium text-app-muted">{label}</h3>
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
      <PageHeader
        title={t("statistics.title")}
        description={t("statistics.description")}
      />

      <div className="flex flex-col gap-8">
        {/* Ogólne statystyki aplikacji */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-app-text">
            {t("statistics.collection")}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard
              icon={Layers}
              label={t("statistics.decks")}
              value={decks.length}
            />

            <StatCard
              icon={Copy}
              label={t("statistics.cards")}
              value={cardCount}
            />

            <StatCard
              icon={Heart}
              label={t("statistics.favorites")}
              value={favorites.length}
            />
          </div>
        </section>

        {/* Statystyki nauki */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-app-text">
            {t("statistics.learningProgress")}
          </h2>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard
              icon={GraduationCap}
              label={t("statistics.completedRounds")}
              value={stats.completedRounds}
            />

            <StatCard
              icon={BookOpen}
              label={t("statistics.reviewedCards")}
              value={stats.totalCards}
            />

            <StatCard
              icon={CheckCircle}
              label={t("statistics.knownAnswers")}
              value={stats.knownCount}
              color="text-emerald-600"
            />

            <StatCard
              icon={RotateCcw}
              label={t("statistics.reviewAnswers")}
              value={stats.reviewCount}
              color="text-orange-600"
            />
          </div>

          {stats.totalCards > 0 ? (
            <article
              className="flex flex-col gap-5 rounded-2xl
                border border-solid border-app-border
                bg-app-surface p-6 shadow-sm"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-semibold text-app-text">
                  {t("statistics.successRate")}
                </h3>

                <span className="text-3xl font-bold text-emerald-600">
                  {stats.successRate}%
                </span>
              </div>

              <div
                role="meter"
                aria-label={t("statistics.successRate")}
                aria-valuenow={stats.successRate}
                aria-valuemin={0}
                aria-valuemax={100}
                className="flex h-3 overflow-hidden rounded-full"
              >
                <div
                  className="bg-emerald-500"
                  style={{
                    width: `${(stats.knownCount / stats.totalCards) * 100}%`,
                  }}
                />

                <div className="flex-1 bg-orange-500" />
              </div>

              <div className="flex flex-wrap justify-between gap-3 text-sm">
                <span className="text-emerald-600">
                  {t("study.known")}: {stats.knownCount}
                </span>

                <span className="text-orange-600">
                  {t("study.review")}: {stats.reviewCount}
                </span>
              </div>

              <p className="text-xs text-app-muted">
                {t("statistics.successDescription")}
              </p>
            </article>
          ) : (
            <article
              className="flex flex-col items-center gap-4
                rounded-2xl border border-solid
                border-app-border bg-app-surface
                p-8 text-center"
            >
              <ChartNoAxesColumn size={40} className="text-app-muted" />

              <h3 className="text-lg font-semibold text-app-text">
                {t("statistics.emptyTitle")}
              </h3>

              <p className="text-sm text-app-muted">
                {t("statistics.emptyDescription")}
              </p>

              <Link
                to="/study"
                className="rounded-xl bg-brand px-5 py-3
                  font-medium text-white hover:bg-brand-hover"
              >
                {t("study.start")}
              </Link>
            </article>
          )}
        </section>
      </div>
    </>
  );
}

export default Statistics;
