// Komponent przekazujący dane do kreatora fiszek

import { Link } from "react-router";
import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

function CreateCardLink({
  word = "",
  language = "en",
  meaning = "",
  source = null,
  deckId = "",
}) {
  const { t } = useTranslation();

  return (
    <Link
      to="/cards/new"
      state={{
        word,
        language,
        meaning,
        source,
        deckId,
      }}
      className="inline-flex w-fit items-center gap-2
        rounded-xl bg-brand px-4 py-2.5
        text-sm font-medium text-white
        transition-colors hover:bg-brand-hover"
    >
      <Plus size={18} />
      {t("cards.create")}
    </Link>
  );
}

export default CreateCardLink;
