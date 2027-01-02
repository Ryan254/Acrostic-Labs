import {
  getEmojiMotionClass,
  resolveSignalEmojis,
  type SignalEmojiItem,
} from "../shared/signalEmojis.ts";
import {
  computeTileVisualStyle,
  DEFAULT_TILE_STYLE,
  TILE_LETTER_SIZE_DEFAULT,
  TILE_LETTER_SIZE_MAX,
  TILE_LETTER_SIZE_MIN,
  type TileStyleConfig,
} from "../shared/tileStyles.ts";
import type { AcrosticBlockItem, BrandPalette } from "../shared/types.ts";

function getSafeLetterSizeFactor(tileStyle: TileStyleConfig): number {
  const raw =
    typeof tileStyle.letterSize === "number" && Number.isFinite(tileStyle.letterSize)
      ? tileStyle.letterSize
      : TILE_LETTER_SIZE_DEFAULT;
  const clamped = Math.max(TILE_LETTER_SIZE_MIN, Math.min(TILE_LETTER_SIZE_MAX, raw));
  return clamped / 100;
}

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
 * Every letter scales identically via the user's uniform letterSize control.
 */
export function AcrosticTile({
  letter,
  brand,
  size,
  tileStyle = DEFAULT_TILE_STYLE,
  onClick,
}: AcrosticTileProps) {
  const { style: baseStyle, font } = computeTileVisualStyle(tileStyle, brand);
  const sizeFactor = getSafeLetterSizeFactor(tileStyle);

  const sizeClass =
    size === "dense"
      ? "self-stretch w-[28px] sm:w-[30px] min-h-[28px] sm:min-h-[30px] text-[16px] sm:text-[17.5px] leading-none rounded-[2px] py-[2px]"
      : size === "sentence"
      ? "self-stretch w-[32px] sm:w-[36px] md:w-[38px] min-h-[32px] sm:min-h-[36px] text-[19px] sm:text-[22px] md:text-[24px] leading-none rounded-[2px] py-[2px]"
      : size === "paragraph"
      ? "self-stretch w-[60px] sm:w-[70px] md:w-[78px] min-h-[72px] text-[46px] sm:text-[54px] md:text-[62px] leading-none rounded-[2px] py-1"
      : size === "chat"
      ? "self-stretch w-[28px] sm:w-[30px] min-h-[28px] sm:min-h-[30px] text-[16px] sm:text-[17.5px] leading-none rounded-[2px] py-[2px]"
      : "self-stretch w-[28px] sm:w-[30px] min-h-[28px] sm:min-h-[30px] text-[16px] sm:text-[17.5px] leading-none rounded-[2px] py-[2px]";

  const glyphScale = font.letterScale * sizeFactor;

  const scaledGlyph = (
    <span
      className="leading-none inline-block"
      style={{ fontSize: `${glyphScale.toFixed(3)}em` }}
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

interface AcrosticEmojiTileProps {
  emoji: SignalEmojiItem;
  brand: BrandPalette;
  size: "dense" | "sentence" | "paragraph" | "chat" | "social" | "preview-sm" | "preview-lg";
  tileStyle?: TileStyleConfig;
  onClick?: (token: string) => void;
}

/**
 * Matching-size emoji tile placed right after the last letter of an acrostic phrase
 * using the exact same box dimensions, finish, border frame, and opacity.
 */
export function AcrosticEmojiTile({
  emoji,
  brand,
  size,
  tileStyle = DEFAULT_TILE_STYLE,
  onClick,
}: AcrosticEmojiTileProps) {
  const { style: baseStyle } = computeTileVisualStyle(tileStyle, brand);
  const sizeFactor = getSafeLetterSizeFactor(tileStyle);
  const motionClass = getEmojiMotionClass(
    emoji.motion,
    tileStyle.emojiMotion === "animated"
  );

  const boxClass =
    size === "paragraph"
      ? "w-[60px] sm:w-[70px] md:w-[78px] h-[64px] sm:h-[74px] md:h-[82px] text-[30px] sm:text-[36px] md:text-[42px] rounded-[2px]"
      : size === "sentence"
      ? "w-[32px] sm:w-[36px] md:w-[38px] h-[32px] sm:h-[36px] md:h-[38px] text-[18px] sm:text-[20px] md:text-[22px] rounded-[2px]"
      : size === "preview-lg"
      ? "w-10 h-11 text-[22px] rounded-[2px]"
      : size === "preview-sm"
      ? "w-7 h-8 text-[15px] rounded-[2px]"
      : "w-[28px] sm:w-[30px] h-[28px] sm:h-[30px] text-[15.5px] sm:text-[17px] rounded-[2px]";

  const content = (
    <span
      className={`leading-none inline-block ${motionClass}`}
      style={{ fontSize: `${Math.min(1.18, Math.max(0.84, sizeFactor)).toFixed(3)}em` }}
      aria-hidden="true"
    >
      {emoji.char}
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={() => onClick(emoji.char)}
        title={`${brand.name} — ${emoji.label}`}
        aria-label={`Open ${brand.name} advert (${emoji.label})`}
        style={baseStyle}
        className={`inline-flex items-center justify-center shrink-0 select-none cursor-pointer transition-all duration-150 hover:scale-[1.06] hover:brightness-110 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1916] ${boxClass}`}
      >
        {content}
      </button>
    );
  }

  return (
    <span
      title={emoji.label}
      aria-hidden="true"
      style={baseStyle}
      className={`inline-flex items-center justify-center shrink-0 select-none transition-all duration-150 ${boxClass}`}
    >
      {content}
    </span>
  );
}

interface AcrosticEmojiStripProps {
  brand: BrandPalette;
  size: "dense" | "sentence" | "paragraph" | "chat" | "social";
  tileStyle?: TileStyleConfig;
  onTileClick?: (token: string) => void;
}

/** Optional matching-size emoji tile strip shown right after the final letter tile. */
export function AcrosticEmojiStrip({
  brand,
  size,
  tileStyle = DEFAULT_TILE_STYLE,
  onTileClick,
}: AcrosticEmojiStripProps) {
  if (!tileStyle.showEmoji) return null;
  const emojis = resolveSignalEmojis(brand.adWord, tileStyle.emojiMode);
  if (emojis.length === 0) return null;

  const gapClass =
    size === "paragraph"
      ? "gap-[4px] sm:gap-[6px] mt-[3px] md:mt-[4px]"
      : size === "sentence"
      ? "gap-[3px] sm:gap-[4px] mt-[2px]"
      : "gap-[3px] mt-[2px]";

  return (
    <div
      className={`flex items-center flex-wrap ${gapClass}`}
      role="group"
      aria-label={`${brand.adWord} signal emoji`}
    >
      {emojis.map((emoji, idx) => (
        <AcrosticEmojiTile
          key={`emoji-${emoji.char}-${idx}`}
          emoji={emoji}
          brand={brand}
          size={size}
          tileStyle={tileStyle}
          onClick={onTileClick}
        />
      ))}
    </div>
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
 * NO distracting connector lines, crisp 12px Gestalt breaks between separate words, and
 * optional matching-size signal emoji tile(s) directly after the final letter.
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
        const isLastGroup = groupIdx === wordGroups.length - 1;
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
            {isLastGroup && (
              <AcrosticEmojiStrip
                brand={brand}
                size={variant}
                tileStyle={tileStyle}
                onTileClick={onTileClick}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
