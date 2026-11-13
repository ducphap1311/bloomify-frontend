// types
import type { TLibraryTab } from "@/types/YourLibrary";
// dataSources
import { LIBRARY_TABS } from "@/dataSources/YourLibrary";
// others
import { cn } from "@/lib/utils";

const LibraryTabs = ({
  tab,
  setTab
}: {
  tab: TLibraryTab;
  setTab: (t: TLibraryTab) => void;
}) => {
  return (
    <div className="flex items-center gap-2">
      {LIBRARY_TABS.map((t) => (
        <button
          type="button"
          aria-pressed={tab === t.key}
          className={cn(
            "cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition",
            tab === t.key
              ? "bg-brand-gradient text-white"
              : "text-muted-foreground hover:bg-muted"
          )}
          key={t.key}
          onClick={() => setTab(t.key)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
};

export default LibraryTabs;
