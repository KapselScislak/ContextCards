import {
  BookOpen,
  Brain,
  ChartNoAxesCombined,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Heart,
  LibraryBig,
} from "lucide-react";

import { useTranslation } from "react-i18next";
import { NavLink } from "react-router";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeSwitcher from "./ThemeSwitcher";

const navigationItems = [
  {
    label: "navigation.dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    label: "navigation.dictionary",
    path: "/dictionary",
    icon: BookOpen,
  },
  {
    label: "navigation.favorites",
    path: "/favorites",
    icon: Heart,
  },
  {
    label: "navigation.decks",
    path: "/decks",
    icon: Layers,
  },
  {
    label: "navigation.library",
    path: "/library",
    icon: LibraryBig,
  },
  {
    label: "navigation.study",
    path: "/study",
    icon: Brain,
  },
  {
    label: "navigation.statistics",
    path: "/statistics",
    icon: ChartNoAxesCombined,
  },
];

function SideBar() {
  const { t } = useTranslation();
  return (
    <aside className="sidebar">
      <NavLink to="/" className="sidebar-brand">
        <div className="brand-icon">
          <Layers size={24} strokeWidth={2.2} />
        </div>

        <div className="brand-text">
          <span>ContextCards</span>
          <small>{t("sidebar.subtitle")}</small>
        </div>
      </NavLink>

      <div className="sidebar-content">
        <p className="sidebar-label">{t("navigation.workspace")}</p>

        <nav className="sidebar-nav" aria-label={t("navigation.workspace")}>
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `nav-item ${isActive ? "nav-item-active" : ""}`
              }
            >
              <item.icon size={20} strokeWidth={1.8} />
              <span>{t(item.label)}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="flex flex-col gap-4">
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>

        <div className="sidebar-tip">
          <GraduationCap size={24} />
          <p>{t("sidebar.tipTitle")}</p>
          <span>{t("sidebar.tipDescription")}</span>

          <p className="sidebar-version">ContextCards v1.0</p>
        </div>
      </div>
    </aside>
  );
}
export default SideBar;
