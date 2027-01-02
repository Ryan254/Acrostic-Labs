import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { resolveSignalEmojis } from "../shared/signalEmojis.ts";
import {
  computeTileVisualStyle,
  DEFAULT_TILE_STYLE,
  TILE_LETTER_SIZE_DEFAULT,
  TILE_LETTER_SIZE_MAX,
  TILE_LETTER_SIZE_MIN,
  type TileStyleConfig,
} from "../shared/tileStyles.ts";
import type { BrandPalette } from "../shared/types.ts";
import { AcrosticEmojiTile } from "./AcrosticTile.tsx";

interface OfferDrawerProps {
  open: boolean;
  onClose: () => void;
  brand: BrandPalette;
  articleHeadline: string;
  tileStyle?: TileStyleConfig;
  clickedLetter?: string | null;
  clickedSurface?: string | null;
}

export function OfferDrawer({
  open,
  onClose,
  brand,
  articleHeadline,
  tileStyle = DEFAULT_TILE_STYLE,
  clickedLetter,
  clickedSurface,
}: OfferDrawerProps) {
  if (!open) return null;

  const { style: tileVisualStyle, font: activeFont } = computeTileVisualStyle(
    tileStyle,
    brand
  );
  const rawSize =
    typeof tileStyle.letterSize === "number" && Number.isFinite(tileStyle.letterSize)
      ? tileStyle.letterSize
      : TILE_LETTER_SIZE_DEFAULT;
  const sizeFactor =
    Math.max(TILE_LETTER_SIZE_MIN, Math.min(TILE_LETTER_SIZE_MAX, rawSize)) / 100;
  const offerEmojis = tileStyle.showEmoji
    ? resolveSignalEmojis(brand.adWord, tileStyle.emojiMode)
    : [];
  const offerWords = brand.adWord.split(" ").filter(Boolean);
  let highlightedOnce = false;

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
        aria-labelledby="offer-drawer-title"
        className="relative w-full max-w-[460px] bg-[#FAF7F0] h-full overflow-y-auto border-l border-[#D6CFC2] shadow-2xl px-6 md:px-8 py-8 animate-acrostic-in flex flex-col justify-between"
      >
        <div>
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#D6CFC2]">
            <div>
              <p className="text-[11.5px] uppercase tracking-[0.12em] text-[#5C574F] font-medium">
                Advertiser Destination
              </p>
              <h2
                id="offer-drawer-title"
                className="font-display font-bold text-[24px] leading-tight text-[#1A1916] mt-1.5"
              >
                {brand.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close advertiser view"
              className="p-2 text-[#5C574F] hover:text-[#1A1916] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="py-6 space-y-5">
            <div className="space-y-1.5">
              {offerWords.map((word, wi) => {
                const isLastWord = wi === offerWords.length - 1;
                return (
                  <div key={`ow-${wi}`} className="flex flex-wrap items-center gap-1">
                    {word.split("").map((letter, idx) => {
                      const isClicked =
                        clickedLetter &&
                        !highlightedOnce &&
                        letter === clickedLetter.toUpperCase();
                      if (isClicked) highlightedOnce = true;

                      return (
                        <span
                          key={`${wi}-${letter}-${idx}`}
                          style={{
                            ...tileVisualStyle,
                            fontSize: `${Math.round(
                              16 * activeFont.letterScale * sizeFactor
                            )}px`,
                            lineHeight: 1,
                            boxShadow: isClicked
                              ? tileVisualStyle.boxShadow
                                ? `0 0 0 2px #1A1916, ${tileVisualStyle.boxShadow}`
                                : "0 0 0 2px #1A1916"
                              : tileVisualStyle.boxShadow,
                          }}
                          className={`w-7 h-7 inline-flex items-center justify-center rounded-[2px] ${
                            isClicked ? "scale-[1.08]" : ""
                          }`}
                        >
                          {letter}
                        </span>
                      );
                    })}
                    {isLastWord &&
                      offerEmojis.map((emoji, ei) => (
                        <AcrosticEmojiTile
                          key={`ow-emoji-${emoji.char}-${ei}`}
                          emoji={emoji}
                          brand={brand}
                          size="preview-sm"
                          tileStyle={tileStyle}
                        />
                      ))}
                  </div>
                );
              })}
            </div>

            <div className="text-[12.5px] text-[#5C574F]">
              {brand.category}
              {clickedLetter && clickedSurface ? (
                <>
                  {" "}
                  · Opened via {/^[A-Z]$/i.test(clickedLetter) ? "letter" : "emoji"}{" "}
                  <strong className="font-telemetry text-[#1A1916]">
                    {clickedLetter}
                  </strong>{" "}
                  in <span className="text-[#1A1916]">{clickedSurface}</span>
                </>
              ) : (
                <>
                  {" "}
                  · Context:{" "}
                  <span className="italic text-[#1A1916]">“{articleHeadline}”</span>
                </>
              )}
            </div>

            <div className="pt-3 border-t border-[#E5DEC9]">
              <h3 className="font-display font-semibold text-[21px] text-[#1A1916] leading-snug">
                {brand.offerHeadline}
              </h3>
              <p className="font-editorial text-[16px] leading-[1.65] text-[#3C3832] mt-3">
                {brand.offerSummary}
              </p>
            </div>

            <div className="bg-[#F3EFE5] border border-[#D6CFC2] rounded-[3px] p-4 space-y-2">
              <div className="flex items-start gap-2.5 text-[13px] text-[#1A1916]">
                <CheckCircle2 className="w-4 h-4 text-[#143D30] shrink-0 mt-0.5" />
                <span>Cookie-free contextual click attribution—zero tracking scripts.</span>
              </div>
              <div className="flex items-start gap-2.5 text-[13px] text-[#1A1916]">
                <CheckCircle2 className="w-4 h-4 text-[#143D30] shrink-0 mt-0.5" />
                <span>{brand.offerTerms}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-[#D6CFC2] space-y-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 text-[13.5px] font-medium rounded-[3px] inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90 cursor-pointer"
            style={{
              background: `linear-gradient(160deg, ${brand.tileBgFrom} 0%, ${brand.tileBgTo} 100%)`,
              color: brand.tileText,
            }}
          >
            <span>{brand.offerCta}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <p className="text-center font-telemetry text-[11.5px] text-[#5C574F]">
            {brand.offerUrlLabel}
          </p>
        </div>
      </aside>
    </div>
  );
}
