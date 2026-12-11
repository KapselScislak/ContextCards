import { PieChart, Pie, Sector, ResponsiveContainer } from "recharts";
import { Trophy, CheckCircle, RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useReducedMotion } from "motion/react";

function StudySummary({
  deckName,
  knownCount,
  reviewCount,
  onRepeat,
  onRestart,
  onExit,
}) {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  const total = knownCount + reviewCount;

  const percentage = total > 0 ? Math.round((knownCount / total) * 100) : 0;

  const data = [
    {
      name: t("study.known"),
      value: knownCount,
      color: "#10b981",
    },
    {
      name: t("study.review"),
      value: reviewCount,
      color: "#f97316",
    },
  ].filter((item) => item.value > 0);

  return (
    <section
      className="study-panel study-summary"
    >
      <div
        className="study-icon study-summary-icon"
      >
        <Trophy size={30} />
      </div>

      <div className="study-summary-heading">
        <h2 className="study-summary-title">
          {t("study.finished")}
        </h2>

        <p className="study-summary-deck">{deckName}</p>
      </div>

      {/* Wykres pierścieniowy */}
      <div className="study-chart">
        <div className="study-chart-inner" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius="70%"
                outerRadius="90%"
                startAngle={90}
                endAngle={-270}
                paddingAngle={data.length > 1 ? 3 : 0}
                cornerRadius={6}
                stroke="none"
                isAnimationActive={!reducedMotion}
                animationDuration={800}
                shape={(props) => (
                  <Sector {...props} fill={data[props.index]?.color} />
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div
          className="study-chart-center"
        >
          <span className="study-chart-value">
            {percentage}%
          </span>

          <span className="text-sm text-app-muted">
            {t("study.successRate")}
          </span>
        </div>
      </div>

      {/* Liczba znanych i nieznanych fiszek */}
      <div className="study-summary-grid">
        <div
          className="study-result study-known"
        >
          <CheckCircle size={24} />

          <span className="study-result-value">{knownCount}</span>

          <span className="text-sm font-medium">{t("study.known")}</span>
        </div>

        <div
          className="study-result study-review"
        >
          <RotateCcw size={24} />

          <span className="study-result-value">{reviewCount}</span>

          <span className="text-sm font-medium">{t("study.review")}</span>
        </div>
      </div>

      <p className="text-sm text-app-muted">
        {t("study.reviewedCards", { count: total })}
      </p>

      {/* Przyciski */}
      <div className="study-summary-actions">
        {reviewCount > 0 && (
          <button
            type="button"
            onClick={onRepeat}
            className="primary-button"
          >
            <RotateCcw size={18} />
            {t("study.repeatUnknown")} ({reviewCount})
          </button>
        )}

        <button
          type="button"
          onClick={onRestart}
          className="study-secondary-button"
        >
          {t("study.restart")}
        </button>

        <button
          type="button"
          onClick={onExit}
          className="study-text-button"
        >
          {t("study.back")}
        </button>
      </div>
    </section>
  );
}

export default StudySummary;
