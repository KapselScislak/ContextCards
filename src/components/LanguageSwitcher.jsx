import { Languages } from "lucide-react";
import { useTranslation } from "react-i18next";

function LanguageSwitcher() {
  const { t, i18n } = useTranslation();

  const languages = [
    { code: "pl", label: "PL", name: "Polski" },
    { code: "en", label: "EN", name: "English" },
  ];

  return (
    <div className="language-switcher">
      <div className="language-label">
        <Languages size={18} />
        <span>{t("settings.language")}</span>
      </div>

      <div className="language-options">
        {languages.map((language) => (
          <button
            key={language.code}
            type="button"
            title={language.name}
            aria-label={language.name}
            aria-pressed={i18n.resolvedLanguage === language.code}
            className={`language-option ${
              i18n.resolvedLanguage === language.code
                ? "language-option-active"
                : ""
            }`}
            onClick={() => i18n.changeLanguage(language.code)}
          >
            {language.label}
          </button>
        ))}
      </div>
    </div>
  );
}
export default LanguageSwitcher;
