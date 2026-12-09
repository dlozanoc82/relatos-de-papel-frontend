import { BOOK_SHOWCASE_TABS } from "../../../constants/landing";

type ShowcaseTab = (typeof BOOK_SHOWCASE_TABS)[number]["id"];

interface BookShowcaseTabsProps {
  activeTab: ShowcaseTab;
  onTabChange: (tab: ShowcaseTab) => void;
}

export function BookShowCaseTabs({
  activeTab,
  onTabChange,
}: BookShowcaseTabsProps) {
  return (
    <div
      className="book-showcase-tabs"
      role="group"
      aria-label="Selección de libros destacados"
    >
      {BOOK_SHOWCASE_TABS.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className="book-showcase-tab"
          aria-pressed={activeTab === id}
          onClick={() => onTabChange(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
