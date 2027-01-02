import { useLayoutEffect, useRef, useState } from "react";
import {
  getEmojiMotionClass,
  resolveSignalEmojis,
  type SignalEmojiItem,
} from "../shared/signalEmojis.ts";
import {
  computeTileVisualStyle,
  DEFAULT_TILE_STYLE,
  TILE_LETTER_HEIGHT_DEFAULT,
  TILE_LETTER_HEIGHT_MAX,
  TILE_LETTER_HEIGHT_MIN,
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

function getSafeLetterHeightProgress(tileStyle: TileStyleConfig): number {
  const raw =
    typeof tileStyle.letterHeight === "number" && Number.isFinite(tileStyle.letterHeight)
      ? tileStyle.letterHeight
      : TILE_LETTER_HEIGHT_DEFAULT;
  const clamped = Math.max(
    TILE_LETTER_HEIGHT_MIN,
    Math.min(TILE_LETTER_HEIGHT_MAX, raw)
  );
  return (clamped - TILE_LETTER_HEIGHT_MIN) / (TILE_LETTER_HEIGHT_MAX - TILE_LETTER_HEIGHT_MIN);
}

interface TightGlyphMetrics {
  left: number;
  width: number;
  ascent: number;
  height: number;
  fontPx: number;
}

let sharedMeasureCanvas: HTMLCanvasElement | null = null;

function measureTightGlyph(
  letter: string,
  fontFamily: string,
  fontWeight: number,
  fontPx: number
): TightGlyphMetrics {
  const fallback: TightGlyphMetrics = {
    left: -fontPx * 0.42,
    width: fontPx * 0.84,
    ascent: fontPx * 0.72,
    height: fontPx * 0.74,
    fontPx,
  };
  if (typeof document === "undefined") return fallback;
  try {
    if (!sharedMeasureCanvas) {
      sharedMeasureCanvas = document.createElement("canvas");
    }
    const ctx = sharedMeasureCanvas.getContext("2d");
    if (!ctx) return fallback;
    ctx.font = `${fontWeight} ${fontPx}px ${fontFamily}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    const m = ctx.measureText(letter);
    const hasTight =
      typeof m.actualBoundingBoxAscent === "number" &&
      typeof m.actualBoundingBoxDescent === "number" &&
      m.actualBoundingBoxAscent > 0;
    if (!hasTight) return fallback;
    const ascent = m.actualBoundingBoxAscent;
    const descent = Math.max(0, m.actualBoundingBoxDescent);
    const leftBound =
      typeof m.actualBoundingBoxLeft === "number"
        ? -m.actualBoundingBoxLeft
        : -m.width / 2;
    const rightBound =
      typeof m.actualBoundingBoxRight === "number"
        ? m.actualBoundingBoxRight
        : m.width / 2;
    const width = Math.max(1, rightBound - leftBound);
    const height = Math.max(1, ascent + descent);
    return {
      left: leftBound - 1,
      width: width + 2,
      ascent: ascent + 1,
      height: height + 2,
      fontPx,
    };
  } catch {
    return fallback;
  }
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
 * Every letter scales identically via the user's uniform letterSize control, and can
 * optionally stretch vertically via letterHeight right up to the full box height.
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
  const heightProgress = getSafeLetterHeightProgress(tileStyle);
  const containerRef = useRef<HTMLElement | null>(null);
  const [boxMetrics, setBoxMetrics] = useState<{
    tileH: number;
    glyph: TightGlyphMetrics | null;
  }>({ tileH: 0, glyph: null });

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
  const shouldStretchHeight = heightProgress > 0;

  useLayoutEffect(() => {
    if (!shouldStretchHeight) return;
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const computed = window.getComputedStyle(el);
      const baseFontPx = parseFloat(computed.fontSize) || 16;
      const effectiveFontPx = baseFontPx * glyphScale;
      const tileH = el.clientHeight;
      const glyph = measureTightGlyph(
        letter,
        font.fontFamily,
        font.fontWeight,
        effectiveFontPx
      );
      setBoxMetrics((prev) =>
        prev.tileH === tileH &&
        prev.glyph &&
        Math.abs(prev.glyph.fontPx - glyph.fontPx) < 0.25 &&
        Math.abs(prev.glyph.height - glyph.height) < 0.25
          ? prev
          : { tileH, glyph }
      );
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(update).catch(() => {});
    }
    return () => {
      ro.disconnect();
    };
  }, [shouldStretchHeight, letter, font.fontFamily, font.fontWeight, glyphScale]);

  const edgePad = size === "paragraph" ? 10 : 6;
  const glyphContent = (() => {
    if (shouldStretchHeight && boxMetrics.glyph && boxMetrics.tileH > 0) {
      const g = boxMetrics.glyph;
      const maxInkH = Math.max(g.height, boxMetrics.tileH - edgePad);
      const targetH = g.height + (maxInkH - g.height) * heightProgress;
      return (
        <svg
          width={g.width}
          height={targetH}
          viewBox={`${g.left} ${-g.ascent} ${g.width} ${g.height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block shrink-0 overflow-visible"
        >
          <text
            x="0"
            y="0"
            textAnchor="middle"
            dominantBaseline="alphabetic"
            fill="currentColor"
            style={{
              fontFamily: font.fontFamily,
              fontWeight: font.fontWeight,
              fontSize: `${g.fontPx}px`,
            }}
          >
            {letter}
          </text>
        </svg>
      );
    }

    return (
      <span
        className="leading-none inline-block"
        style={{ fontSize: `${glyphScale.toFixed(3)}em` }}
      >
        {letter}
      </span>
    );
  })();

  if (onClick) {
    return (
      <button
        ref={(node) => {
          containerRef.current = node;
        }}
        type="button"
        onClick={() => onClick(letter)}
        title={`View ${brand.name} — "${brand.adWord}"`}
        aria-label={`Open ${brand.name} advert (letter ${letter} of ${brand.adWord})`}
        style={baseStyle}
        className={`inline-flex items-center justify-center shrink-0 select-none cursor-pointer transition-all duration-150 hover:scale-[1.06] hover:brightness-110 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1916] ${sizeClass}`}
      >
        {glyphContent}
      </button>
    );
  }

  return (
    <span
      ref={(node) => {
        containerRef.current = node;
      }}
      aria-hidden="true"
      style={baseStyle}
      className={`inline-flex items-center justify-center shrink-0 select-none transition-all duration-150 ${sizeClass}`}
    >
      {glyphContent}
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
