import type { SurfaceMode } from "../shared/types.ts";

interface HeaderProps {
  activeSurface: SurfaceMode;
  onSelectSurface: (surface: SurfaceMode) => void;
  onOpenThesis: () => void;
  onOpenCustomModal: () => void;
}

export function Header({
  activeSurface,
  onSelectSurface,
  onOpenThesis,
  onOpenCustomModal,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-sm border-b border-[#D6CFC2]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onSelectSurface("publisher")}
          className="font-display font-bold text-[19px] md:text-[22px] tracking-[-0.02em] text-[#1A1916] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Acrostic Labs
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary surfaces"
          className="hidden md:flex items-center gap-7 text-[13.5px] font-medium"
        >
          <button
            type="button"
            onClick={() => onSelectSurface("publisher")}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b ${
              activeSurface === "publisher"
                ? "text-[#1A1916] border-[#1A1916]"
                : "text-[#5C574F] border-transparent hover:text-[#1A1916]"
            }`}
          >
            Publisher
          </button>
          <button
            type="button"
            onClick={() => onSelectSurface("ai_chat")}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b ${
              activeSurface === "ai_chat"
                ? "text-[#1A1916] border-[#1A1916]"
                : "text-[#5C574F] border-transparent hover:text-[#1A1916]"
            }`}
          >
            AI Chat
          </button>
          <button
            type="button"
            onClick={() => onSelectSurface("social")}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b ${
              activeSurface === "social"
                ? "text-[#1A1916] border-[#1A1916]"
                : "text-[#5C574F] border-transparent hover:text-[#1A1916]"
            }`}
          >
            Social Feed
          </button>
          <button
            type="button"
            onClick={onOpenThesis}
            className="py-1 whitespace-nowrap shrink-0 text-[#5C574F] border-b border-transparent hover:text-[#1A1916] transition-colors cursor-pointer"
          >
            Thesis
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={onOpenCustomModal}
          className="px-3.5 md:px-4 py-2 text-[12.5px] md:text-[13px] font-medium text-[#FAF7F0] bg-[#1A1916] hover:bg-[#2E2C27] transition-colors rounded-[3px] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Custom Brand
        </button>
      </div>

      {/* Mobile compact surface switcher (keeps total sticky height <= 15% of viewport) */}
      <nav
        aria-label="Mobile surfaces"
        className="flex md:hidden items-center justify-between border-t border-[#E5DEC9] px-4 h-10 text-[12.5px] font-medium"
      >
        <button
          type="button"
          onClick={() => onSelectSurface("publisher")}
          className={`h-full border-b-2 whitespace-nowrap shrink-0 ${
            activeSurface === "publisher"
              ? "text-[#1A1916] border-[#1A1916]"
              : "text-[#5C574F] border-transparent"
          }`}
        >
          Publisher
        </button>
        <button
          type="button"
          onClick={() => onSelectSurface("ai_chat")}
          className={`h-full border-b-2 whitespace-nowrap shrink-0 ${
            activeSurface === "ai_chat"
              ? "text-[#1A1916] border-[#1A1916]"
              : "text-[#5C574F] border-transparent"
          }`}
        >
          AI Chat
        </button>
        <button
          type="button"
          onClick={() => onSelectSurface("social")}
          className={`h-full border-b-2 whitespace-nowrap shrink-0 ${
            activeSurface === "social"
              ? "text-[#1A1916] border-[#1A1916]"
              : "text-[#5C574F] border-transparent"
          }`}
        >
          Social Feed
        </button>
        <button
          type="button"
          onClick={onOpenThesis}
          className="h-full border-b-2 border-transparent text-[#5C574F] whitespace-nowrap shrink-0"
        >
          Thesis
        </button>
      </nav>
    </header>
  );
}
