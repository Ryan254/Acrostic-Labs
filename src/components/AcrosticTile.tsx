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
 * Uniform, non-distorting square (or proportional broadsheet drop-cap) tile.
 * Never uses `self-stretch`, so wrapped lines can NEVER warp a letter box into a tall rectangle.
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
      ? "w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] text-[14px] sm:text-[15.5px] leading-none rounded-[2px]"
      : size === "sentence"
      ? "w-[24px] h-[24px] sm:w-[28px] sm:h-[28px] md:w-[32px] md:h-[32px] text-[15.5px] sm:text-[18px] md:text-[22px] leading-none rounded-[2px]"
      : size === "paragraph"
      ? "w-[44px] h-[48px] md:w-[68px] md:h-[68px] text-[34px] md:text-[56px] leading-none rounded-[2px]"
      : size === "chat"
      ? "w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] text-[14px] sm:text-[15.5px] leading-none rounded-[2px]"
      : "w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] text-[14px] sm:text-[15.5px] leading-none rounded-[2px]";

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
        className={`relative z-10 inline-flex items-center justify-center shrink-0 select-none cursor-pointer transition-all duration-150 hover:scale-[1.07] hover:brightness-110 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1916] ${sizeClass}`}
      >
        {scaledGlyph}
      </button>
    );
  }

  return (
    <span
      aria-hidden="true"
      style={baseStyle}
      className={`relative z-10 inline-flex items-center justify-center shrink-0 select-none transition-all duration-150 ${sizeClass}`}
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
  showWordSpine?: boolean;
  spineColor?: string;
  isLastInWord?: boolean;
}

export function AcrosticLineRow({
  item,
  brand,
  variant,
  tileStyle = DEFAULT_TILE_STYLE,
  onTileClick,
  showWordSpine = false,
  spineColor = "rgba(26, 25, 22, 0.16)",
  isLastInWord = false,
}: AcrosticLineRowProps) {
  const breakSpacing = item.phraseBreakBefore ? "mt-[12px]" : "";

  const spineCenterClass =
    variant === "sentence"
      ? "left-[11px] sm:left-[13px] md:left-[15px] top-[24px] sm:top-[28px] md:top-[32px] bottom-[-4px]"
      : "left-[10px] sm:left-[11px] top-[22px] sm:top-[24px] bottom-[-3px]";

  const tileGapClass =
    variant === "sentence"
      ? "gap-[3px] sm:gap-[4px]"
      : "gap-[3px]";

  const textClass =
    variant === "dense"
      ? "font-editorial text-[13px] sm:text-[14.5px] md:text-[15.5px] text-[#1A1916] leading-[1.34] sm:leading-[1.38] pt-[2px] min-w-0 break-words"
      : variant === "sentence"
      ? "font-editorial text-[13.5px] sm:text-[15.5px] md:text-[17px] text-[#1A1916] leading-[1.36] sm:leading-[1.4] pt-[2px] sm:pt-[3px] min-w-0 break-words"
      : variant === "chat"
      ? "font-ui text-[13.5px] sm:text-[14.5px] md:text-[15px] text-[#1A1916] leading-[1.38] sm:leading-[1.45] pt-[1px] min-w-0 break-words"
      : "font-ui text-[13px] sm:text-[14px] md:text-[14.5px] text-[#1A1916] leading-[1.38] sm:leading-[1.44] pt-[1px] min-w-0 break-words";

  const openingWeightClass =
    variant === "dense" || variant === "sentence" ? "font-medium" : "font-semibold";

  return (
    <div className={`relative flex items-start ${tileGapClass} ${breakSpacing}`}>
      {/* Whisper-subtle vertical spine keeps wrapped lines of a single word visually united
          without stretching any letter tile or bleeding behind transparent glass tiles. */}
      {showWordSpine && !isLastInWord && (
        <span
          aria-hidden="true"
          style={{ backgroundColor: spineColor }}
          className={`pointer-events-none absolute ${spineCenterClass} w-[2px] rounded-full`}
        />
      )}
      <AcrosticTile
        letter={item.letter}
        brand={brand}
        size={variant}
        tileStyle={tileStyle}
        onClick={onTileClick}
      />
      <p className={textClass}>
        <span className={`${openingWeightClass} tracking-[-0.01em]`}>
          {item.firstWordRest}
        </span>
        {item.bodyText ? ` ${item.bodyText}` : ""}
      </p>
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

function getWordSpineColor(brand: BrandPalette, tileStyle: TileStyleConfig): string {
  // Whisper-soft spine works harmoniously with both solid lacquer and frosted/clear glass tiles
  if (tileStyle.opacity < 45) return "rgba(26, 25, 22, 0.14)";
  if (tileStyle.customBgHex) return "rgba(26, 25, 22, 0.18)";
  return `${brand.tileBgFrom}38`;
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
 * with crisp uniform square tiles, a subtle intra-word spine for effortless eye tracking across
 * wrapped lines, and a clean 12px Gestalt break between separate words.
 */
export function AcrosticWordList({
  items,
  brand,
  variant,
  tileStyle = DEFAULT_TILE_STYLE,
  onTileClick,
}: AcrosticWordListProps) {
  const wordGroups = groupItemsByWord(items);
  const spineColor = getWordSpineColor(brand, tileStyle);
  const intraGap =
    variant === "sentence" ? "gap-[3px] sm:gap-[4px]" : "gap-[3px]";

  return (
    <div className="flex flex-col gap-[12px]">
      {wordGroups.map((wordItems, groupIdx) => {
        const wordText = wordItems.map((w) => w.letter).join("");
        return (
          <div
            key={`wg-${groupIdx}-${wordText}`}
            role="group"
            aria-label={`Acrostic word ${wordText}`}
            className={`flex flex-col ${intraGap} break-inside-avoid scroll-mt-24`}
          >
            {wordItems.map((item, idx) => (
              <AcrosticLineRow
                key={`wl-${groupIdx}-${idx}-${item.letter}`}
                item={{ ...item, phraseBreakBefore: false }}
                brand={brand}
                variant={variant}
                tileStyle={tileStyle}
                onTileClick={onTileClick}
                showWordSpine={wordItems.length > 1}
                spineColor={spineColor}
                isLastInWord={idx === wordItems.length - 1}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}
