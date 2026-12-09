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
      className="flex min-w-0 flex-col items-center
        gap-6 rounded-2xl border border-solid
        border-app-border bg-app-surface
        p-5 text-center shadow-sm sm:p-8"
    >
      <div
        className="flex size-14 items-center justify-center
          rounded-full bg-brand/10 text-brand"
      >
        <Trophy size={30} />
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-app-text">
          {t("study.finished")}
        </h2>

        <p className="text-app-muted">{deckName}</p>
      </div>

      {/* Wykres pierścieniowy */}
      <div className="relative h-64 w-full max-w-70">
        <div className="h-full w-full" aria-hidden="true">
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
          className="pointer-events-none absolute inset-0
            flex flex-col items-center justify-center gap-1"
        >
          <span className="text-4xl font-bold text-app-text">
            {percentage}%
          </span>

          <span className="text-sm text-app-muted">
            {t("study.successRate")}
          </span>
        </div>
      </div>

      {/* Liczba znanych i nieznanych fiszek */}
      <div className="grid w-full grid-cols-2 gap-4">
        <div
          className="flex flex-col items-center gap-2
            rounded-xl bg-emerald-500/10 p-4
            text-emerald-600"
        >
          <CheckCircle size={24} />

          <span className="text-3xl font-bold">{knownCount}</span>

          <span className="text-sm font-medium">{t("study.known")}</span>
        </div>

        <div
          className="flex flex-col items-center gap-2
            rounded-xl bg-orange-500/10 p-4
            text-orange-600"
        >
          <RotateCcw size={24} />

          <span className="text-3xl font-bold">{reviewCount}</span>

          <span className="text-sm font-medium">{t("study.review")}</span>
        </div>
      </div>

      <p className="text-sm text-app-muted">
        {t("study.reviewedCards", { count: total })}
      </p>

      {/* Przyciski */}
      <div className="flex w-full flex-col gap-3">
        {reviewCount > 0 && (
          <button
            type="button"
            onClick={onRepeat}
            className="flex w-full items-center
              justify-center gap-2 rounded-xl border-0
              bg-brand px-5 py-3 font-medium text-white
              hover:bg-brand-hover"
          >
            <RotateCcw size={18} />
            {t("study.repeatUnknown")} ({reviewCount})
          </button>
        )}

        <button
          type="button"
          onClick={onRestart}
          className="w-full rounded-xl border border-solid
            border-app-border bg-app-surface px-5 py-3
            font-medium text-app-text hover:bg-app-bg"
        >
          {t("study.restart")}
        </button>

        <button
          type="button"
          onClick={onExit}
          className="border-0 bg-transparent py-2
            text-sm text-app-muted hover:text-brand"
        >
          {t("study.back")}
        </button>
      </div>
    </section>
  );
}

export default StudySummary;
