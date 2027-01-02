import {
  computeTileVisualStyle,
  DEFAULT_TILE_STYLE,
  type TileStyleConfig,
} from "../shared/tileStyles.ts";
import type { AcrosticBlockItem, BrandPalette } from "../shared/types.ts";

interface AcrosticTileProps {
  letter: string;
  brand: BrandPalette;
  size: "dense" | "sentence" | "paragraph" | "chat" | "social";
  tileStyle?: TileStyleConfig;
  onClick?: (letter: string) => void;
}

/**
 * Full-height, well-proportioned acrostic tile that matches the exact vertical height
 * of its line or paragraph with ZERO blank holes and ZERO connecting line clutter.
 */
export function AcrosticTile({
  letter,
  brand,
  size,
  tileStyle = DEFAULT_TILE_STYLE,
  onClick,
}: AcrosticTileProps) {
  const { style: baseStyle, font } = computeTileVisualStyle(tileStyle, brand);

  const sizeClass =
    size === "dense"
      ? "self-stretch w-[28px] sm:w-[30px] min-h-[26px] text-[15.5px] sm:text-[17px] leading-none rounded-[2px] py-[2px]"
      : size === "sentence"
      ? "self-stretch w-[32px] sm:w-[36px] md:w-[38px] min-h-[30px] text-[18px] sm:text-[21px] md:text-[24px] leading-none rounded-[2px] py-[2px]"
      : size === "paragraph"
      ? "self-stretch w-[56px] sm:w-[66px] md:w-[74px] min-h-[72px] text-[42px] sm:text-[52px] md:text-[60px] leading-none rounded-[2px] py-1"
      : size === "chat"
      ? "self-stretch w-[28px] sm:w-[30px] min-h-[26px] text-[15.5px] sm:text-[17px] leading-none rounded-[2px] py-[2px]"
      : "self-stretch w-[28px] sm:w-[30px] min-h-[26px] text-[15.5px] sm:text-[17px] leading-none rounded-[2px] py-[2px]";

  const scaledGlyph = (
    <span
      className="leading-none inline-block"
      style={
        font.letterScale !== 1
          ? { fontSize: `${font.letterScale}em` }
          : undefined
      }
    >
      {letter}
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={() => onClick(letter)}
        title={`View ${brand.name} — "${brand.adWord}"`}
        aria-label={`Open ${brand.name} advert (letter ${letter} of ${brand.adWord})`}
        style={baseStyle}
        className={`inline-flex items-center justify-center shrink-0 select-none cursor-pointer transition-all duration-150 hover:scale-[1.06] hover:brightness-110 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1916] ${sizeClass}`}
      >
        {scaledGlyph}
      </button>
    );
  }

  return (
    <span
      aria-hidden="true"
      style={baseStyle}
      className={`inline-flex items-center justify-center shrink-0 select-none transition-all duration-150 ${sizeClass}`}
    >
      {scaledGlyph}
    </span>
  );
}

interface AcrosticLineRowProps {
  item: AcrosticBlockItem;
  brand: BrandPalette;
  variant: "dense" | "sentence" | "chat" | "social";
  tileStyle?: TileStyleConfig;
  onTileClick?: (letter: string) => void;
}

export function AcrosticLineRow({
  item,
  brand,
  variant,
  tileStyle = DEFAULT_TILE_STYLE,
  onTileClick,
}: AcrosticLineRowProps) {
  const breakSpacing = item.phraseBreakBefore ? "mt-[12px]" : "";

  const tileGapClass =
    variant === "sentence"
      ? "gap-[3px] sm:gap-[4px]"
      : "gap-[3px]";

  const textClass =
    variant === "dense"
      ? "font-editorial text-[13px] sm:text-[14.5px] md:text-[15.5px] text-[#1A1916] leading-[1.34] sm:leading-[1.38] min-w-0 break-words"
      : variant === "sentence"
      ? "font-editorial text-[13.5px] sm:text-[15.5px] md:text-[17px] text-[#1A1916] leading-[1.36] sm:leading-[1.4] min-w-0 break-words"
      : variant === "chat"
      ? "font-ui text-[13.5px] sm:text-[14.5px] md:text-[15px] text-[#1A1916] leading-[1.38] sm:leading-[1.44] min-w-0 break-words"
      : "font-ui text-[13px] sm:text-[14px] md:text-[14.5px] text-[#1A1916] leading-[1.38] sm:leading-[1.44] min-w-0 break-words";

  const openingWeightClass =
    variant === "dense" || variant === "sentence" ? "font-medium" : "font-semibold";

  const hasTrailingText = Boolean(item.firstWordRest || item.bodyText);

  return (
    <div className={`flex items-stretch ${tileGapClass} ${breakSpacing}`}>
      <AcrosticTile
        letter={item.letter}
        brand={brand}
        size={variant}
        tileStyle={tileStyle}
        onClick={onTileClick}
      />
      {hasTrailingText && (
        <div className="flex items-center min-w-0 py-[1px]">
          <p className={textClass}>
            <span className={`${openingWeightClass} tracking-[-0.01em]`}>
              {item.firstWordRest}
            </span>
            {item.bodyText ? ` ${item.bodyText}` : ""}
          </p>
        </div>
      )}
    </div>
  );
}

/** Groups consecutive acrostic lines into cohesive whole-word units for instant recognition. */
export function groupItemsByWord(items: AcrosticBlockItem[]): AcrosticBlockItem[][] {
  const groups: AcrosticBlockItem[][] = [];
  for (const item of items) {
    if (groups.length === 0 || item.phraseBreakBefore) {
      groups.push([item]);
    } else {
      groups[groups.length - 1].push(item);
    }
  }
  return groups;
}

interface AcrosticWordListProps {
  items: AcrosticBlockItem[];
  brand: BrandPalette;
  variant: "dense" | "sentence" | "chat" | "social";
  tileStyle?: TileStyleConfig;
  onTileClick?: (letter: string) => void;
}

/**
 * Renders an acrostic block grouped by complete word (e.g., "SHOP", then "AND", then "SAVE")
 * with razor-tight 2px intra-word tile spacing, full-height proportional tiles (zero gaps),
 * NO distracting connector lines, and crisp 12px Gestalt breaks between separate words.
 */
export function AcrosticWordList({
  items,
  brand,
  variant,
  tileStyle = DEFAULT_TILE_STYLE,
  onTileClick,
}: AcrosticWordListProps) {
  const wordGroups = groupItemsByWord(items);

  return (
    <div className="flex flex-col gap-[12px]">
      {wordGroups.map((wordItems, groupIdx) => {
        const wordText = wordItems.map((w) => w.letter).join("");
        return (
          <div
            key={`wg-${groupIdx}-${wordText}`}
            role="group"
            aria-label={`Acrostic word ${wordText}`}
            className="flex flex-col gap-[2px] break-inside-avoid scroll-mt-24"
          >
            {wordItems.map((item, idx) => (
              <AcrosticLineRow
                key={`wl-${groupIdx}-${idx}-${item.letter}`}
                item={{ ...item, phraseBreakBefore: false }}
                brand={brand}
                variant={variant}
                tileStyle={tileStyle}
                onTileClick={onTileClick}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}
