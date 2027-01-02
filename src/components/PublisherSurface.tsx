import { ArrowUpRight, BookOpen, Palette, RefreshCw } from "lucide-react";
import { useState } from "react";
import { CANONICAL_ARTICLE } from "../shared/brands.ts";
import { resolveSignalEmojis } from "../shared/signalEmojis.ts";
import {
  computeTileVisualStyle,
  TILE_LETTER_SIZE_DEFAULT,
  TILE_LETTER_SIZE_MAX,
  TILE_LETTER_SIZE_MIN,
  type TileStyleConfig,
} from "../shared/tileStyles.ts";
import type {
  BrandPalette,
  LetterCadence,
  WeaveResponse,
} from "../shared/types.ts";
import {
  AcrosticEmojiStrip,
  AcrosticEmojiTile,
  AcrosticTile,
  AcrosticWordList,
  groupItemsByWord,
} from "./AcrosticTile.tsx";
import { VerificationPill } from "./VerificationPill.tsx";

const HERO_IMAGE = "/src/assets/images/editorial_small_business_1798806246451.jpg";

interface PublisherSurfaceProps {
  brands: BrandPalette[];
  activeBrand: BrandPalette;
  onSelectBrand: (brand: BrandPalette) => void;
  onOpenCustomModal: () => void;
  onOpenThesis: () => void;
  onOpenOffer: (letter?: string, surfaceLabel?: string) => void;
  tileStyle: TileStyleConfig;
  onOpenTileAtelier: () => void;
  weaveData: WeaveResponse | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  activeHeadline: string;
}

export function PublisherSurface({
  brands,
  activeBrand,
  onSelectBrand,
  onOpenCustomModal,
  onOpenThesis,
  onOpenOffer,
  tileStyle,
  onOpenTileAtelier,
  weaveData,
  loading,
  error,
  onRetry,
  activeHeadline,
}: PublisherSurfaceProps) {
  const [cadence, setCadence] = useState<LetterCadence>("paragraphs");
  const [viewMode, setViewMode] = useState<"woven" | "original">("woven");
  const [imgFailed, setImgFailed] = useState(false);

  const phraseWords = activeBrand.adWord.split(" ").filter(Boolean);
  const { style: previewTileStyle, font: previewFont } = computeTileVisualStyle(
    tileStyle,
    activeBrand
  );
  const handleLetterClick = (letter: string) => onOpenOffer(letter, "Publisher");

  return (
    <div className="max-w-[1140px] mx-auto px-3 sm:px-5 md:px-8 pt-6 md:pt-10 pb-16">
      {/* Compact Broadsheet Hero Manifesto Strip */}
      <section className="pb-6 md:pb-8 broadsheet-double-bottom">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-[740px]">
            <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#5C574F]">
              {CANONICAL_ARTICLE.issueMeta}
            </p>
            <h1 className="font-display font-bold text-[clamp(1.9rem,3.6vw,3.15rem)] leading-[1.08] tracking-[-0.02em] text-[#1A1916] mt-2 text-balance">
              Advertising that reads like literature, served in real time
            </h1>
            <p className="font-editorial text-[16px] md:text-[18px] leading-[1.55] text-[#45413B] mt-3 max-w-[66ch]">
              From single keywords to full multi-word phrases, Acrostic Labs
              weaves brand messages straight into the initial letters of real
              reporting—identical content on mobile and desktop, zero lost
              facts.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenThesis}
            className="self-start lg:self-end inline-flex items-center gap-2 text-[13px] font-medium text-[#1A1916] border-b border-[#1A1916] pb-0.5 hover:opacity-70 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Read the 4-Pillar Thesis</span>
          </button>
        </div>
      </section>

      {/* Editorial Control Bar: Choose Emotional Signal + Letter Cadence */}
      <section
        aria-label="Acrostic synthesis controls"
        className="py-5 md:py-6 border-b border-[#D6CFC2] space-y-3.5"
      >
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11.5px] uppercase tracking-[0.12em] font-semibold text-[#5C574F] whitespace-nowrap shrink-0">
              Emotional Signals · Sell Feeling, Not Products
            </span>
            <span className="text-[11.5px] text-[#787166]">
              10 curated signals + any custom phrase
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {brands.map((b) => {
              const isActive = activeBrand.id === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  title={`${b.category} — ${b.tagline}`}
                  onClick={() => onSelectBrand(b)}
                  disabled={loading && isActive}
                  style={
                    isActive
                      ? {
                          background: `linear-gradient(160deg, ${b.tileBgFrom} 0%, ${b.tileBgTo} 100%)`,
                          color: b.tileText,
                        }
                      : undefined
                  }
                  className={`px-2.5 py-1.5 text-[11.5px] font-telemetry tracking-[0.04em] rounded-[2px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? "border-transparent"
                      : "bg-[#F3EFE5] text-[#1A1916] border-[#D6CFC2] hover:bg-[#EAE3D3]"
                  }`}
                >
                  {b.adWord}
                </button>
              );
            })}
            <button
              type="button"
              onClick={onOpenCustomModal}
              className="px-3 py-1.5 text-[12px] font-medium rounded-[2px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer bg-transparent text-[#3B0D18] border-[#3B0D18]/40 hover:bg-[#3B0D18]/5"
            >
              + Custom Phrase
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between lg:justify-start gap-3 pt-1">
          <div className="inline-flex items-center bg-[#EFEAE0] border border-[#D6CFC2] rounded-[3px] p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("woven")}
              className={`px-2.5 py-1 text-[12px] font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === "woven"
                  ? "bg-[#FAF7F0] text-[#1A1916] shadow-xs"
                  : "text-[#5C574F] hover:text-[#1A1916]"
              }`}
            >
              Acrostic
            </button>
            <button
              type="button"
              onClick={() => setViewMode("original")}
              className={`px-2.5 py-1 text-[12px] font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === "original"
                  ? "bg-[#FAF7F0] text-[#1A1916] shadow-xs"
                  : "text-[#5C574F] hover:text-[#1A1916]"
              }`}
            >
              Original
            </button>
          </div>
          {viewMode === "woven" && (
            <div className="inline-flex items-center bg-[#EFEAE0] border border-[#D6CFC2] rounded-[3px] p-0.5">
              <button
                type="button"
                onClick={() => setCadence("paragraphs")}
                className={`px-2.5 py-1 text-[12px] font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  cadence === "paragraphs"
                    ? "bg-[#FAF7F0] text-[#1A1916] shadow-xs"
                    : "text-[#5C574F] hover:text-[#1A1916]"
                }`}
              >
                Paragraphs
              </button>
              <button
                type="button"
                onClick={() => setCadence("sentences")}
                className={`px-2.5 py-1 text-[12px] font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  cadence === "sentences"
                    ? "bg-[#FAF7F0] text-[#1A1916] shadow-xs"
                    : "text-[#5C574F] hover:text-[#1A1916]"
                }`}
              >
                Sentences
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={onOpenTileAtelier}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12px] font-medium bg-[#F3EFE5] hover:bg-[#EAE3D3] text-[#1A1916] border border-[#D6CFC2] rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Palette className="w-3.5 h-3.5 text-[#5C574F]" />
            <span>Tile Style</span>
          </button>
        </div>
      </section>

      {/* Main Broadsheet Feature Article */}
      <article className="mt-7 md:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Reading Column */}
        <div className="lg:col-span-8 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#5C574F] mb-3">
            <span className="font-medium text-[#1A1916]">
              {CANONICAL_ARTICLE.section}
            </span>
            <span aria-hidden="true">·</span>
            <span>{CANONICAL_ARTICLE.location}</span>
            <span aria-hidden="true">·</span>
            <span>{CANONICAL_ARTICLE.readTime}</span>
          </div>

          <h2 className="font-display font-bold text-[clamp(1.65rem,2.8vw,2.55rem)] leading-[1.12] tracking-[-0.015em] text-[#1A1916] text-balance">
            {activeHeadline}
          </h2>

          <p className="font-editorial italic text-[17.5px] md:text-[19.5px] leading-[1.48] text-[#4A453D] mt-3.5">
            {weaveData?.subheadline || CANONICAL_ARTICLE.deck}
          </p>

          <div className="mt-4 pb-5 border-b border-[#D6CFC2] flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#5C574F]">
            <span>{CANONICAL_ARTICLE.byline}</span>
            <span className="font-telemetry text-[11.5px] text-[#5C574F]">
              Woven phrase:{" "}
              <strong className="text-[#1A1916]">{activeBrand.adWord}</strong>
            </span>
          </div>

          {/* Editorial Photography */}
          <figure className="mt-6">
            {!imgFailed ? (
              <div className="overflow-hidden border border-[#D6CFC2] bg-[#EAE4D7] rounded-[2px]">
                <img
                  src={HERO_IMAGE}
                  alt="Independent ceramic and woodworking founders reviewing architectural sketches in warm morning window light"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
            ) : (
              <div className="w-full aspect-[16/9] border border-[#D6CFC2] bg-gradient-to-br from-[#EFEAE0] to-[#E2DACB] flex items-center justify-center px-6 text-center">
                <p className="font-editorial italic text-[16px] text-[#5C574F]">
                  Independent studios prioritize durability and calm operational
                  leverage over headline velocity.
                </p>
              </div>
            )}
            <figcaption className="font-editorial italic text-[12.5px] text-[#5C574F] mt-2">
              Fig. 1 — Independent workshop founders reviewing seasonal
              production plans. Photograph: Archival Dispatch.
            </figcaption>
          </figure>

          {/* Error state */}
          {error && (
            <div className="mt-7 p-4 border border-[#991B1B]/30 bg-[#FEF2F2] rounded-[3px] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-[13.5px] text-[#991B1B]">{error}</p>
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium bg-[#991B1B] text-white rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
            </div>
          )}

          {/* Original Content Shown Immediately While Weaving (Never Blank) */}
          {viewMode === "woven" && loading && (
            <div className="mt-7 space-y-5" aria-busy="true" aria-label="Loading woven article">
              <div className="py-2 px-3 bg-[#F3EFE5]/80 border border-[#D6CFC2] rounded-[2px] text-[12.5px] font-medium text-[#5C574F] flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#1A1916] shrink-0" />
                <span>
                  Weaving &ldquo;{activeBrand.adWord}&rdquo; into this article—showing original text while updating…
                </span>
              </div>
              <div className="space-y-4">
                {CANONICAL_ARTICLE.paragraphs.map((paragraph, idx) => (
                  <p
                    key={`loading-orig-${idx}`}
                    className="font-editorial text-[16px] md:text-[17px] leading-[1.62] text-[#1A1916] max-w-[66ch]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Original Unmodified Comparison Mode */}
          {viewMode === "original" && (
            <div className="mt-7 space-y-4 animate-acrostic-in">
              <div className="py-2 px-3 bg-[#F3EFE5]/80 border border-[#D6CFC2] rounded-[2px] text-[12px] text-[#5C574F]">
                Showing unmodified canonical reporting—switch back to{" "}
                <strong className="text-[#1A1916]">Acrostic</strong> to compare
                opening words side by side.
              </div>
              {CANONICAL_ARTICLE.paragraphs.map((paragraph, idx) => (
                <p
                  key={`orig-${idx}`}
                  className="font-editorial text-[16px] md:text-[17px] leading-[1.62] text-[#1A1916] max-w-[66ch]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          {/* Live Dual Woven Structures — 100% IDENTICAL CONTENT ON MOBILE & DESKTOP */}
          {viewMode === "woven" && !loading && weaveData && (
            <div className="mt-7 animate-acrostic-in">
              {/* 1. Upper "Dense Lines" Woven Block — fits whole keyword cleanly at a glance */}
              <div className="py-4 sm:py-5 border-y border-[#D6CFC2] bg-[#F5F1E8]/60 px-2.5 sm:px-4 md:px-5 rounded-[2px]">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#5C574F]">
                    Executive Summary · Dense Lines
                  </span>
                  <span className="font-telemetry text-[11px] text-[#5C574F] whitespace-nowrap shrink-0">
                    {weaveData.denseLines.length} woven
                    {weaveData.trailingDenseLines &&
                    weaveData.trailingDenseLines.length > 0
                      ? ` · ${weaveData.trailingDenseLines.length} unchanged`
                      : ""}
                  </span>
                </div>
                <div className="flex flex-col gap-[3px]">
                  <AcrosticWordList
                    items={weaveData.denseLines}
                    brand={activeBrand}
                    variant="dense"
                    tileStyle={tileStyle}
                    onTileClick={handleLetterClick}
                  />
                  {weaveData.trailingDenseLines &&
                    weaveData.trailingDenseLines.map((line, idx) => (
                      <div
                        key={`dense-t-${idx}`}
                        className="flex items-center leading-[1.35] pl-[31px] sm:pl-[33px] pt-[1px]"
                      >
                        <p className="font-editorial text-[13px] sm:text-[14.5px] md:text-[15.5px] text-[#3C3832] min-w-0 break-words">
                          {line}
                        </p>
                      </div>
                    ))}
                </div>
              </div>

              {/* 2. Lower Unified Drop-Cap Block (Same full content on every viewport!) */}
              <div className="mt-8">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#5C574F]">
                    Feature Narrative ·{" "}
                    {cadence === "paragraphs"
                      ? "Full Content"
                      : "Sentences Cadence"}
                  </span>
                  <span className="font-telemetry text-[11.5px] text-[#5C574F]">
                    {weaveData.paragraphs.length} woven
                    {weaveData.trailingProse.length > 0
                      ? ` · ${weaveData.trailingProse.length} unchanged`
                      : ""}
                  </span>
                </div>

                {cadence === "sentences" ? (
                  <div className="flex flex-col gap-[4px]">
                    <AcrosticWordList
                      items={weaveData.sentences}
                      brand={activeBrand}
                      variant="sentence"
                      tileStyle={tileStyle}
                      onTileClick={handleLetterClick}
                    />
                    {weaveData.trailingSentences &&
                      weaveData.trailingSentences.map((sentence, idx) => (
                        <div
                          key={`sent-t-${idx}`}
                          className="flex items-start leading-[1.38] pl-[35px] sm:pl-[40px] md:pl-[42px]"
                        >
                          <p className="font-editorial text-[13.5px] sm:text-[15.5px] md:text-[17px] text-[#3C3832] pt-[2px] min-w-0">
                            {sentence}
                          </p>
                        </div>
                      ))}
                  </div>
                ) : (
                  <div className="flex flex-col gap-[14px] md:gap-[16px]">
                    {(() => {
                      const paraGroups = groupItemsByWord(weaveData.paragraphs);
                      return paraGroups.map((wordGroup, gIdx) => {
                        const isLastGroup = gIdx === paraGroups.length - 1;
                        return (
                          <div
                            key={`pg-${gIdx}-${wordGroup.map((w) => w.letter).join("")}`}
                            className="flex flex-col gap-[3px] md:gap-[4px]"
                          >
                            {wordGroup.map((item, idx) => (
                              <div
                                key={`para-${gIdx}-${idx}-${item.letter}`}
                                className="flex items-stretch gap-[5px] sm:gap-[6px] md:gap-[8px]"
                              >
                                <AcrosticTile
                                  letter={item.letter}
                                  brand={activeBrand}
                                  size="paragraph"
                                  tileStyle={tileStyle}
                                  onClick={handleLetterClick}
                                />
                                <div className="flex items-center min-w-0 py-[1px]">
                                  <p className="font-editorial text-[13.5px] sm:text-[15px] md:text-[16.5px] leading-[1.38] sm:leading-[1.46] md:leading-[1.52] text-[#1A1916] min-w-0 max-w-[66ch]">
                                    <span className="font-medium tracking-[-0.01em]">
                                      {item.firstWordRest}
                                    </span>
                                    {item.bodyText ? ` ${item.bodyText}` : ""}
                                  </p>
                                </div>
                              </div>
                            ))}
                            {isLastGroup && (
                              <AcrosticEmojiStrip
                                brand={activeBrand}
                                size="paragraph"
                                tileStyle={tileStyle}
                                onTileClick={handleLetterClick}
                              />
                            )}
                          </div>
                        );
                      });
                    })()}
                    {weaveData.trailingProse &&
                      weaveData.trailingProse.length > 0 && (
                        <div className="mt-1 pt-3 border-t border-[#E5DEC9] pl-[65px] sm:pl-[76px] md:pl-[86px] space-y-3">
                          {weaveData.trailingProse.map((paragraph, idx) => (
                            <p
                              key={`trail-${idx}`}
                              className="font-editorial text-[13.5px] sm:text-[15px] md:text-[16.5px] leading-[1.38] sm:leading-[1.46] md:leading-[1.54] text-[#2F2C27] max-w-[66ch]"
                            >
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      )}
                  </div>
                )}
              </div>

              {/* Subtle Contextual Commerce Attribution Bar */}
              <div className="mt-8 pt-5 border-t border-[#D6CFC2]">
                <button
                  type="button"
                  onClick={() => onOpenOffer(undefined, "Publisher")}
                  className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3 px-4 bg-[#F3EFE5]/80 hover:bg-[#EDE6D8] border border-[#D6CFC2] rounded-[3px] transition-colors text-left cursor-pointer"
                >
                  <span className="text-[13px] text-[#3C3832]">
                    Read gracefully in partnership with{" "}
                    <strong className="font-semibold text-[#1A1916]">
                      {activeBrand.name}
                    </strong>{" "}
                    <span className="text-[#787166]">
                      · {activeBrand.tagline}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#1A1916] whitespace-nowrap shrink-0">
                    <span>View briefing</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>

              {/* Expandable Gemini Verification Pill */}
              <div className="mt-4">
                <VerificationPill
                  verification={weaveData.verification}
                  adWord={weaveData.adWord}
                />
              </div>
            </div>
          )}
        </div>

        {/* Right Editorial Margin Rail */}
        <aside className="lg:col-span-4 space-y-7 lg:border-l lg:border-[#D6CFC2] lg:pl-8">
          <div>
            <h3 className="text-[11.5px] uppercase tracking-[0.12em] font-semibold text-[#5C574F]">
              Active Phrase Preview
            </h3>
            <div className="mt-3 space-y-1.5">
              {(() => {
                const rawSize =
                  typeof tileStyle.letterSize === "number" &&
                  Number.isFinite(tileStyle.letterSize)
                    ? tileStyle.letterSize
                    : TILE_LETTER_SIZE_DEFAULT;
                const sizeFactor =
                  Math.max(
                    TILE_LETTER_SIZE_MIN,
                    Math.min(TILE_LETTER_SIZE_MAX, rawSize)
                  ) / 100;
                const previewEmojis = tileStyle.showEmoji
                  ? resolveSignalEmojis(activeBrand.adWord, tileStyle.emojiMode)
                  : [];
                return phraseWords.map((word, wi) => {
                  const isLastWord = wi === phraseWords.length - 1;
                  return (
                    <div key={`pw-${wi}`} className="flex flex-wrap gap-1 items-center">
                      {word.split("").map((ch, idx) => (
                        <span
                          key={`preview-${wi}-${idx}`}
                          style={{
                            ...previewTileStyle,
                            fontSize: `${Math.round(
                              18 * previewFont.letterScale * sizeFactor
                            )}px`,
                            lineHeight: 1,
                          }}
                          className="w-7 h-8 inline-flex items-center justify-center rounded-[2px] transition-all duration-150"
                        >
                          {ch}
                        </span>
                      ))}
                      {isLastWord &&
                        previewEmojis.map((emoji, ei) => (
                          <AcrosticEmojiTile
                            key={`pw-emoji-${emoji.char}-${ei}`}
                            emoji={emoji}
                            brand={activeBrand}
                            size="preview-sm"
                            tileStyle={tileStyle}
                          />
                        ))}
                    </div>
                  );
                });
              })()}
            </div>
            <button
              type="button"
              onClick={onOpenTileAtelier}
              className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#1A1916] underline underline-offset-4 hover:opacity-70 transition-opacity cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5" />
              <span>Customize font &amp; glass finish</span>
            </button>
            <p className="font-editorial text-[15px] leading-[1.6] text-[#45413B] mt-3">
              {activeBrand.valueProp}
            </p>
          </div>

          <div className="pt-6 border-t border-[#D6CFC2]">
            <h3 className="text-[11.5px] uppercase tracking-[0.12em] font-semibold text-[#5C574F]">
              Why Phrases Scale Globally
            </h3>
            <dl className="mt-3 space-y-4">
              <div>
                <dt className="text-[13px] font-semibold text-[#1A1916]">
                  Millions of Unique Campaigns
                </dt>
                <dd className="text-[13.5px] text-[#5C574F] leading-[1.55] mt-0.5">
                  Emotional signals like &ldquo;DREAM BIG&rdquo; or
                  &ldquo;STRONGER TOGETHER&rdquo; inspire lasting recall without
                  crowding the page with distracting banners.
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-semibold text-[#1A1916]">
                  Identical on Every Device
                </dt>
                <dd className="text-[13.5px] text-[#5C574F] leading-[1.55] mt-0.5">
                  Phones, tablets, and desktops display the exact same full
                  sentences and facts—never truncated to fit a smaller screen.
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-semibold text-[#1A1916]">
                  Built for Real-Time Speed
                </dt>
                <dd className="text-[13.5px] text-[#5C574F] leading-[1.55] mt-0.5">
                  Single-pass synthesis, deterministic fact auditing, and edge
                  caching deliver woven slots rapidly across broadsheets,
                  conversational AI, and social networks.
                </dd>
              </div>
            </dl>
          </div>

          <div className="pt-6 border-t border-[#D6CFC2]">
            <h3 className="text-[11.5px] uppercase tracking-[0.12em] font-semibold text-[#5C574F]">
              Test Any Phrase Live
            </h3>
            <p className="text-[13.5px] text-[#5C574F] leading-[1.55] mt-2">
              Try a multi-word slogan or custom headline and watch the engine
              preserve every fact, date, and number.
            </p>
            <button
              type="button"
              onClick={onOpenCustomModal}
              className="mt-3 px-4 py-2 text-[12.5px] font-medium border border-[#1A1916] text-[#1A1916] hover:bg-[#1A1916] hover:text-[#FAF7F0] rounded-[3px] transition-colors cursor-pointer"
            >
              Launch Custom Phrase
            </button>
          </div>
        </aside>
      </article>
    </div>
  );
}
