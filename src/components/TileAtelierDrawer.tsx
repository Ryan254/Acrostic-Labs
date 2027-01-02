import { RotateCcw, X } from "lucide-react";
import { resolveSignalEmojis } from "../shared/signalEmojis.ts";
import {
  computeTileVisualStyle,
  DEFAULT_TILE_STYLE,
  TILE_FINISHES,
  TILE_FONTS,
  TILE_LETTER_HEIGHT_MAX,
  TILE_LETTER_HEIGHT_MIN,
  TILE_LETTER_SIZE_MAX,
  TILE_LETTER_SIZE_MIN,
  type TileStyleConfig,
} from "../shared/tileStyles.ts";
import type { BrandPalette } from "../shared/types.ts";
import { AcrosticEmojiTile } from "./AcrosticTile.tsx";

interface TileAtelierDrawerProps {
  open: boolean;
  onClose: () => void;
  brand: BrandPalette;
  tileStyle: TileStyleConfig;
  onChange: (next: TileStyleConfig) => void;
}

export function TileAtelierDrawer({
  open,
  onClose,
  brand,
  tileStyle,
  onChange,
}: TileAtelierDrawerProps) {
  if (!open) return null;

  const { style: previewTileStyle, font: activeFont } = computeTileVisualStyle(
    tileStyle,
    brand
  );

  const previewLetters = brand.adWord
    .replace(/\s+/g, "")
    .slice(0, 7)
    .split("");

  const sizeFactor =
    Math.max(
      TILE_LETTER_SIZE_MIN,
      Math.min(TILE_LETTER_SIZE_MAX, tileStyle.letterSize)
    ) / 100;

  const previewEmojis = resolveSignalEmojis(brand.adWord, tileStyle.emojiMode);
  const allMatchedEmojis = resolveSignalEmojis(brand.adWord, "all");

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-[#1A1916]/40 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="tile-atelier-title"
        className="relative w-full max-w-[460px] bg-[#FAF7F0] h-full overflow-y-auto border-l border-[#D6CFC2] shadow-2xl px-6 md:px-7 py-7 animate-acrostic-in flex flex-col justify-between"
      >
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D6CFC2]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#5C574F] font-medium">
                Live Typography &amp; Finish Studio
              </p>
              <h2
                id="tile-atelier-title"
                className="font-display font-bold text-[24px] leading-tight text-[#1A1916] mt-1"
              >
                Tile Atelier
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Tile Atelier"
              className="p-1.5 text-[#5C574F] hover:text-[#1A1916] cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Live Specimen Preview on subtle newsprint texture */}
          <div
            className="border border-[#D6CFC2] rounded-[3px] p-4 space-y-2 relative overflow-hidden"
            style={{
              backgroundImage:
                "radial-gradient(circle at 18% 25%, rgba(214, 207, 194, 0.45) 0%, transparent 55%), radial-gradient(circle at 82% 72%, rgba(15, 30, 54, 0.08) 0%, transparent 52%), linear-gradient(180deg, #F6F1E6 0%, #ECE5D5 100%)",
            }}
          >
            <div className="flex items-center justify-between text-[11px] text-[#5C574F]">
              <span className="uppercase tracking-[0.12em] font-medium">
                Live Specimen
              </span>
              <span className="font-telemetry">
                {activeFont.name} · {tileStyle.letterSize}% · {tileStyle.opacity}%
              </span>
            </div>
            <div className="flex items-center gap-1.5 pt-1 flex-wrap">
              {previewLetters.map((letter, idx) => (
                <span
                  key={`${letter}-${idx}`}
                  style={{
                    ...previewTileStyle,
                    fontSize: `${Math.round(28 * activeFont.letterScale * sizeFactor)}px`,
                    lineHeight: 0.9,
                  }}
                  className="w-10 h-11 inline-flex items-center justify-center rounded-[2px] select-none transition-all duration-150"
                >
                  {letter}
                </span>
              ))}
              {tileStyle.showEmoji &&
                previewEmojis.map((emoji, idx) => (
                  <AcrosticEmojiTile
                    key={`spec-emoji-${emoji.char}-${idx}`}
                    emoji={emoji}
                    brand={brand}
                    size="preview-lg"
                    tileStyle={tileStyle}
                  />
                ))}
            </div>
            <p className="font-editorial text-[13px] text-[#4A453D] pt-1">
              Updates instantaneously across Publisher, AI Chat, and Social
              Networks—scaling every letter uniformly inside safe readability limits.
            </p>
          </div>

          {/* Uniform Letter Size Control */}
          <div className="border border-[#D6CFC2] bg-white/75 rounded-[3px] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-[12px]">
              <label
                htmlFor="tile-letter-size-slider"
                className="font-semibold text-[#1A1916]"
              >
                Letter Size (Uniform Scale)
              </label>
              <span className="font-telemetry text-[#1A1916] font-medium">
                {tileStyle.letterSize}%
              </span>
            </div>
            <input
              id="tile-letter-size-slider"
              type="range"
              min={TILE_LETTER_SIZE_MIN}
              max={TILE_LETTER_SIZE_MAX}
              step={5}
              value={tileStyle.letterSize}
              onChange={(e) =>
                onChange({ ...tileStyle, letterSize: Number(e.target.value) })
              }
              className="w-full accent-[#1A1916] cursor-pointer"
            />
            <div className="flex justify-between text-[10.5px] text-[#787166]">
              <span>Compact ({TILE_LETTER_SIZE_MIN}%)</span>
              <span>Balanced (105%)</span>
              <span>Bold Fill ({TILE_LETTER_SIZE_MAX}%)</span>
            </div>
            <p className="text-[11.5px] text-[#5C574F] leading-[1.45]">
              Every letter adjusts equally within safe bounds so the word stays
              quick to spot, crisp, and memorizable at a glance.
            </p>
            <div className="pt-2.5 border-t border-[#E5DEC9] space-y-1.5">
              <div className="flex items-center justify-between text-[12px]">
                <label
                  htmlFor="tile-letter-height-slider"
                  className="font-semibold text-[#1A1916]"
                >
                  Letter Height (Box Fill)
                </label>
                <span className="font-telemetry text-[#1A1916] font-medium">
                  {tileStyle.letterHeight >= TILE_LETTER_HEIGHT_MAX
                    ? "Full Box"
                    : `${tileStyle.letterHeight}%`}
                </span>
              </div>
              <input
                id="tile-letter-height-slider"
                type="range"
                min={TILE_LETTER_HEIGHT_MIN}
                max={TILE_LETTER_HEIGHT_MAX}
                step={5}
                value={tileStyle.letterHeight}
                onChange={(e) =>
                  onChange({ ...tileStyle, letterHeight: Number(e.target.value) })
                }
                className="w-full accent-[#1A1916] cursor-pointer"
              />
              <div className="flex justify-between text-[10.5px] text-[#787166]">
                <span>Natural (100%)</span>
                <span>Taller</span>
                <span>Full Paragraph Height</span>
              </div>
            </div>
          </div>

          {/* Optional Signal Emoji Tile Controls */}
          <div className="border border-[#D6CFC2] bg-white/75 rounded-[3px] p-4 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[12px] font-semibold text-[#1A1916]">
                  Signal Emoji Tile
                </div>
                <div className="text-[11px] text-[#5C574F] mt-0.5">
                  Optional matching-size box after the last letter (
                  {allMatchedEmojis.map((e) => e.char).join(" ")})
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={tileStyle.showEmoji}
                onClick={() =>
                  onChange({ ...tileStyle, showEmoji: !tileStyle.showEmoji })
                }
                className={`px-3 py-1.5 text-[11.5px] font-medium rounded-[2px] border cursor-pointer transition-colors shrink-0 ${
                  tileStyle.showEmoji
                    ? "bg-[#1A1916] text-[#FAF7F0] border-[#1A1916]"
                    : "bg-[#F3EFE5] text-[#5C574F] border-[#D6CFC2] hover:text-[#1A1916]"
                }`}
              >
                {tileStyle.showEmoji ? "Enabled" : "Off"}
              </button>
            </div>

            {tileStyle.showEmoji && (
              <div className="pt-2.5 border-t border-[#E5DEC9] space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[12px] font-medium text-[#1A1916]">
                    Emoji Count
                  </span>
                  <div className="inline-flex items-center bg-[#EFEAE0] border border-[#D6CFC2] rounded-[3px] p-0.5">
                    <button
                      type="button"
                      onClick={() => onChange({ ...tileStyle, emojiMode: "single" })}
                      className={`px-2.5 py-1 text-[11.5px] font-medium rounded-[2px] cursor-pointer transition-colors ${
                        tileStyle.emojiMode === "single"
                          ? "bg-[#FAF7F0] text-[#1A1916] shadow-xs"
                          : "text-[#5C574F] hover:text-[#1A1916]"
                      }`}
                    >
                      Best One ({allMatchedEmojis[0]?.char})
                    </button>
                    <button
                      type="button"
                      onClick={() => onChange({ ...tileStyle, emojiMode: "all" })}
                      className={`px-2.5 py-1 text-[11.5px] font-medium rounded-[2px] cursor-pointer transition-colors ${
                        tileStyle.emojiMode === "all"
                          ? "bg-[#FAF7F0] text-[#1A1916] shadow-xs"
                          : "text-[#5C574F] hover:text-[#1A1916]"
                      }`}
                    >
                      All ({allMatchedEmojis.map((e) => e.char).join("")})
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[12px] font-medium text-[#1A1916]">
                    Emoji Motion
                  </span>
                  <div className="inline-flex items-center bg-[#EFEAE0] border border-[#D6CFC2] rounded-[3px] p-0.5">
                    <button
                      type="button"
                      onClick={() => onChange({ ...tileStyle, emojiMotion: "still" })}
                      className={`px-2.5 py-1 text-[11.5px] font-medium rounded-[2px] cursor-pointer transition-colors ${
                        tileStyle.emojiMotion === "still"
                          ? "bg-[#FAF7F0] text-[#1A1916] shadow-xs"
                          : "text-[#5C574F] hover:text-[#1A1916]"
                      }`}
                    >
                      Still
                    </button>
                    <button
                      type="button"
                      onClick={() => onChange({ ...tileStyle, emojiMotion: "animated" })}
                      className={`px-2.5 py-1 text-[11.5px] font-medium rounded-[2px] cursor-pointer transition-colors ${
                        tileStyle.emojiMotion === "animated"
                          ? "bg-[#FAF7F0] text-[#1A1916] shadow-xs"
                          : "text-[#5C574F] hover:text-[#1A1916]"
                      }`}
                    >
                      Animated
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Font Library */}
          <div>
            <div className="text-[11.5px] uppercase tracking-[0.12em] font-semibold text-[#5C574F] mb-2.5">
              Typeface Selection
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {TILE_FONTS.map((font) => {
                const active = tileStyle.fontId === font.id;
                return (
                  <button
                    key={font.id}
                    type="button"
                    onClick={() => onChange({ ...tileStyle, fontId: font.id })}
                    className={`w-full px-3.5 py-2.5 rounded-[3px] border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                      active
                        ? "bg-[#1A1916] text-[#FAF7F0] border-[#1A1916]"
                        : "bg-white/75 text-[#1A1916] border-[#D6CFC2] hover:bg-[#F3EFE5]"
                    }`}
                  >
                    <div className="min-w-0">
                      <div
                        className="text-[18px] leading-tight truncate"
                        style={{
                          fontFamily: font.fontFamily,
                          fontWeight: font.fontWeight,
                        }}
                      >
                        {font.name}
                      </div>
                      <div
                        className={`text-[11.5px] mt-0.5 ${
                          active ? "text-[#D6CFC2]" : "text-[#5C574F]"
                        }`}
                      >
                        {font.note}
                      </div>
                    </div>
                    <span
                      style={{
                        fontFamily: font.fontFamily,
                        fontWeight: font.fontWeight,
                      }}
                      className={`text-[28px] leading-none shrink-0 ${
                        active ? "text-[#F5D78E]" : "text-[#1A1916]"
                      }`}
                    >
                      A
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Curated Finishes (including Frosted & Clear Glass) */}
          <div>
            <div className="text-[11.5px] uppercase tracking-[0.12em] font-semibold text-[#5C574F] mb-2.5">
              Tile Surface Finish
            </div>
            <div className="grid grid-cols-2 gap-2">
              {TILE_FINISHES.map((finish) => {
                const active = tileStyle.finishId === finish.id && !tileStyle.customBgHex;
                const swatchStyle = computeTileVisualStyle(
                  {
                    ...tileStyle,
                    finishId: finish.id,
                    opacity: finish.opacity ?? 100,
                    frame: finish.frame ?? "hairline",
                    customBgHex: null,
                    customTextHex: null,
                    blurGlass: finish.mode === "frosted-glass",
                  },
                  brand
                ).style;

                return (
                  <button
                    key={finish.id}
                    type="button"
                    onClick={() =>
                      onChange({
                        ...tileStyle,
                        finishId: finish.id,
                        opacity: finish.opacity ?? 100,
                        frame: finish.frame ?? "hairline",
                        blurGlass: finish.mode === "frosted-glass",
                        customBgHex: null,
                        customTextHex: null,
                      })
                    }
                    className={`p-2.5 rounded-[3px] border text-left transition-colors cursor-pointer flex items-center gap-2.5 ${
                      active
                        ? "border-[#1A1916] bg-[#F3EFE5]"
                        : "border-[#D6CFC2] bg-white/70 hover:bg-[#F3EFE5]/80"
                    }`}
                  >
                    <span
                      style={swatchStyle}
                      className="w-8 h-8 rounded-[2px] inline-flex items-center justify-center font-display font-bold text-[17px] shrink-0"
                    >
                      S
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[12.5px] font-medium text-[#1A1916] truncate">
                        {finish.name}
                      </span>
                      <span className="block text-[10.5px] text-[#5C574F] truncate">
                        {finish.note}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Transparency / Glass Opacity Slider + Frame + Custom Colors */}
          <div className="pt-4 border-t border-[#D6CFC2] space-y-4">
            <div>
              <div className="flex items-center justify-between text-[12px] mb-1.5">
                <label
                  htmlFor="tile-opacity-slider"
                  className="font-medium text-[#1A1916]"
                >
                  Background Opacity (Glass → Solid)
                </label>
                <span className="font-telemetry text-[#5C574F]">
                  {tileStyle.opacity}%
                </span>
              </div>
              <input
                id="tile-opacity-slider"
                type="range"
                min={0}
                max={100}
                step={2}
                value={tileStyle.opacity}
                onChange={(e) =>
                  onChange({ ...tileStyle, opacity: Number(e.target.value) })
                }
                className="w-full accent-[#1A1916] cursor-pointer"
              />
              <div className="flex justify-between text-[10.5px] text-[#787166] mt-0.5">
                <span>Transparent</span>
                <span>Frosted Glass</span>
                <span>Solid Lacquer</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-[12px] font-medium text-[#1A1916]">
                Tile Border Frame
              </span>
              <div className="inline-flex items-center bg-[#EFEAE0] border border-[#D6CFC2] rounded-[3px] p-0.5">
                {(["hairline", "double", "none"] as const).map((frameMode) => (
                  <button
                    key={frameMode}
                    type="button"
                    onClick={() => onChange({ ...tileStyle, frame: frameMode })}
                    className={`px-2.5 py-1 text-[11.5px] capitalize font-medium rounded-[2px] cursor-pointer transition-colors ${
                      tileStyle.frame === frameMode
                        ? "bg-[#FAF7F0] text-[#1A1916] shadow-xs"
                        : "text-[#5C574F] hover:text-[#1A1916]"
                    }`}
                  >
                    {frameMode}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="frosted-blur-toggle"
                className="text-[12px] font-medium text-[#1A1916]"
              >
                Frosted Glass Blur
              </label>
              <button
                id="frosted-blur-toggle"
                type="button"
                onClick={() =>
                  onChange({ ...tileStyle, blurGlass: !tileStyle.blurGlass })
                }
                className={`px-3 py-1 text-[11.5px] font-medium rounded-[2px] border cursor-pointer transition-colors ${
                  tileStyle.blurGlass
                    ? "bg-[#1A1916] text-[#FAF7F0] border-[#1A1916]"
                    : "bg-white text-[#5C574F] border-[#D6CFC2]"
                }`}
              >
                {tileStyle.blurGlass ? "Blur On" : "Blur Off"}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <label className="flex items-center justify-between gap-2 px-3 py-2 bg-white/80 border border-[#D6CFC2] rounded-[3px] cursor-pointer">
                <span className="text-[12px] text-[#1A1916]">Box Color</span>
                <input
                  type="color"
                  aria-label="Custom tile background color"
                  value={tileStyle.customBgHex || brand.tileBgFrom}
                  onChange={(e) =>
                    onChange({ ...tileStyle, customBgHex: e.target.value })
                  }
                  className="w-6 h-6 border-0 bg-transparent cursor-pointer"
                />
              </label>
              <label className="flex items-center justify-between gap-2 px-3 py-2 bg-white/80 border border-[#D6CFC2] rounded-[3px] cursor-pointer">
                <span className="text-[12px] text-[#1A1916]">Letter Ink</span>
                <input
                  type="color"
                  aria-label="Custom tile letter color"
                  value={tileStyle.customTextHex || brand.tileText}
                  onChange={(e) =>
                    onChange({ ...tileStyle, customTextHex: e.target.value })
                  }
                  className="w-6 h-6 border-0 bg-transparent cursor-pointer"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-5 mt-6 border-t border-[#D6CFC2] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onChange(DEFAULT_TILE_STYLE)}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#5C574F] hover:text-[#1A1916] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Style</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#1A1916] text-[#FAF7F0] text-[12.5px] font-medium rounded-[3px] hover:bg-[#2E2C27] cursor-pointer"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
}
