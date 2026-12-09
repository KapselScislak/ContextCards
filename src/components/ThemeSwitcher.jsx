import { Sun, Moon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useTheme } from "../context/ThemeContext";

const THEMES = [
  {
    value: "light",
    label: "settings.light",
    icon: Sun,
  },
  {
    value: "dark",
    label: "settings.dark",
    icon: Moon,
  },
];

function ThemeSwitcher() {
  const { t } = useTranslation();
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-app-muted">
        {t("settings.theme")}
      </span>

      <div
        role="group"
        aria-label={t("settings.theme")}
        className="grid grid-cols-2 gap-1 rounded-xl
          border border-solid border-app-border
          bg-app-bg p-1"
      >
        {THEMES.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-pressed={theme === value}
            className={`flex items-center justify-center
              gap-2 rounded-lg border-0 px-3 py-2
              text-xs font-medium transition-colors
              ${
                theme === value
                  ? "bg-app-surface text-brand shadow-sm"
                  : "bg-transparent text-app-muted hover:text-app-text"
              }`}
          >
            <Icon size={16} />
            {t(label)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ThemeSwitcher;
