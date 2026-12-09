import { Link } from "react-router";
import PageHeader from "../components/PageHeader";
import { useTranslation } from "react-i18next";

function NotFound() {
  const { t } = useTranslation();
  return (
    <>
      <PageHeader
        title={t("notFound.title")}
        description={t("notFound.description")}
      />

      <Link to="/" className="primary-button">
        {t("notFound.button")}
      </Link>
    </>
  );
}
export default NotFound;
