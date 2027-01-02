import {
  Bookmark,
  Heart,
  MessageCircle,
  Palette,
  RefreshCw,
  Repeat2,
} from "lucide-react";
import { useState } from "react";
import { SOCIAL_THREADS } from "../shared/brands.ts";
import type { TileStyleConfig } from "../shared/tileStyles.ts";
import type {
  BrandPalette,
  SocialThreadSeed,
  WeaveResponse,
} from "../shared/types.ts";
import { AcrosticWordList } from "./AcrosticTile.tsx";
import { VerificationPill } from "./VerificationPill.tsx";

const AVATAR_URLS: Record<SocialThreadSeed["avatarKey"], string> = {
  clara: "/src/assets/images/creator_avatar_clara_1798806245732.jpg",
  marcus: "/src/assets/images/creator_avatar_marcus_1798806246223.jpg",
  elena: "/src/assets/images/creator_avatar_elena_1798806246203.jpg",
};

interface SocialSurfaceProps {
  brands: BrandPalette[];
  activeBrand: BrandPalette;
  onSelectBrand: (brand: BrandPalette) => void;
  onOpenCustomModal: () => void;
  wovenPosts: Record<string, WeaveResponse>;
  loadingThreadId: string | null;
  errorThread: { id: string; message: string } | null;
  onWeaveThread: (thread: SocialThreadSeed, brand: BrandPalette) => void;
  onOpenOffer: (letter?: string, surfaceLabel?: string) => void;
  tileStyle: TileStyleConfig;
  onOpenTileAtelier: () => void;
}

export function SocialSurface({
  brands,
  activeBrand,
  onSelectBrand,
  onOpenCustomModal,
  wovenPosts,
  loadingThreadId,
  errorThread,
  onWeaveThread,
  onOpenOffer,
  tileStyle,
  onOpenTileAtelier,
}: SocialSurfaceProps) {
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  return (
    <div className="max-w-[840px] mx-auto px-3 sm:px-5 md:px-6 pt-6 md:pt-10 pb-20">
      <div className="pb-6 border-b border-[#D6CFC2]">
        <p className="text-[11.5px] uppercase tracking-[0.14em] text-[#5C574F] font-medium">
          Surface C · Rich-Text Social Networks
        </p>
        <h1 className="font-display font-bold text-[26px] md:text-[32px] leading-[1.14] text-[#1A1916] mt-1.5">
          Native Creator Post Weaving
        </h1>
        <p className="font-editorial text-[16px] leading-[1.55] text-[#4A453D] mt-2">
          Single keywords and multi-word phrases weave cleanly down every post
          with natural word-break spacing—identical sentences on desktop and
          mobile, with remaining lines preserved verbatim below.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {brands.map((b) => {
            const isActive = activeBrand.id === b.id;
            return (
              <button
                key={b.id}
                type="button"
                title={`${b.category} — ${b.tagline}`}
                onClick={() => {
                  onSelectBrand(b);
                  onWeaveThread(SOCIAL_THREADS[0], b);
                }}
                style={
                  isActive
                    ? {
                        background: `linear-gradient(160deg, ${b.tileBgFrom} 0%, ${b.tileBgTo} 100%)`,
                        color: b.tileText,
                      }
                    : undefined
                }
                className={`px-2.5 py-1.5 text-[11.5px] font-telemetry tracking-[0.04em] rounded-[2px] border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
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
            className="px-2.5 py-1.5 text-[11.5px] font-medium text-[#3B0D18] border border-[#3B0D18]/40 rounded-[2px] hover:bg-[#3B0D18]/5 cursor-pointer whitespace-nowrap shrink-0"
          >
            {activeBrand.isCustom ? activeBrand.adWord : "+ Custom Signal"}
          </button>
          <button
            type="button"
            onClick={onOpenTileAtelier}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium bg-[#F3EFE5] hover:bg-[#EAE3D3] text-[#1A1916] border border-[#D6CFC2] rounded-[2px] cursor-pointer whitespace-nowrap shrink-0 transition-colors"
          >
            <Palette className="w-3.5 h-3.5 text-[#5C574F]" />
            <span>Tile Style</span>
          </button>
        </div>
      </div>

      {/* Creator Feed */}
      <div className="divide-y divide-[#D6CFC2]">
        {SOCIAL_THREADS.map((thread) => {
          const woven = wovenPosts[thread.id];
          const isLoading = loadingThreadId === thread.id;
          const isLiked = Boolean(likedIds[thread.id]);
          const isSaved = Boolean(savedIds[thread.id]);
          const avatarFailed = Boolean(failedAvatars[thread.id]);
          const threadError =
            errorThread?.id === thread.id ? errorThread.message : null;
          const remainingSentences = woven?.trailingSentences || woven?.trailingProse || [];
          const activePalette =
            brands.find((b) => b.adWord === woven?.adWord) || activeBrand;

          return (
            <article key={thread.id} className="py-6 md:py-7 min-w-0">
              {/* Responsive header — prevents any button overflow/clipping */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  {!avatarFailed ? (
                    <img
                      src={AVATAR_URLS[thread.avatarKey]}
                      alt={thread.authorName}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedAvatars((prev) => ({ ...prev, [thread.id]: true }))
                      }
                      className="w-11 h-11 rounded-full object-cover border border-[#D6CFC2] shrink-0"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-[#EAE3D3] border border-[#D6CFC2] flex items-center justify-center font-display font-bold text-[#1A1916] shrink-0">
                      {thread.authorName.charAt(0)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-semibold text-[14.5px] text-[#1A1916]">
                        {thread.authorName}
                      </span>
                      <span className="text-[13px] text-[#5C574F]">
                        {thread.handle}
                      </span>
                      <span className="text-[#9E9689]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[13px] text-[#5C574F]">
                        {thread.timestamp}
                      </span>
                    </div>
                    <div className="text-[12px] text-[#5C574F] truncate">
                      {thread.role} · Sponsored via Acrostic
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => onWeaveThread(thread, activeBrand)}
                  className="px-3 py-1.5 text-[12px] font-medium border border-[#D6CFC2] bg-[#F3EFE5] hover:bg-[#EAE3D3] text-[#1A1916] rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 inline-flex items-center gap-1.5"
                >
                  {isLoading ? (
                    <RefreshCw className="w-3 h-3 animate-spin" />
                  ) : null}
                  <span>
                    {woven?.adWord === activeBrand.adWord ? "Re-weave" : "Weave"}
                  </span>
                </button>
              </div>

              {/* Post Body — ALWAYS preserves all 9 canonical sentences */}
              <div className="mt-4">
                {isLoading && (
                  <div className="space-y-3" aria-busy="true">
                    <div className="py-1.5 px-3 bg-[#F3EFE5]/80 border border-[#D6CFC2] rounded-[2px] text-[12.5px] text-[#5C574F] flex items-center gap-2">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#1A1916] shrink-0" />
                      <span>
                        Weaving {thread.authorName}&apos;s post around{" "}
                        <span className="font-telemetry text-[#1A1916]">
                          {activeBrand.adWord}
                        </span>
                        …
                      </span>
                    </div>
                    <p className="font-ui text-[15.5px] leading-[1.62] text-[#1A1916]">
                      {thread.canonicalPost}
                    </p>
                  </div>
                )}

                {threadError && (
                  <p className="text-[13px] text-[#991B1B] mb-3">{threadError}</p>
                )}

                {!isLoading && woven && woven.socialLines ? (
                  <div className="space-y-3 animate-acrostic-in">
                    {/* Woven opening lines (1..K) — uniform square tiles grouped by word */}
                    <div className="flex flex-col gap-[4px]">
                      <AcrosticWordList
                        items={woven.socialLines}
                        brand={activePalette}
                        variant="social"
                        tileStyle={tileStyle}
                        onTileClick={(letter) =>
                          onOpenOffer(letter, "Social Networks")
                        }
                      />

                      {/* Remaining canonical sentences (K+1..N) aligned flush with text column — ZERO lost info! */}
                      {remainingSentences.map((sentence, idx) => (
                        <div
                          key={`${thread.id}-rem-${idx}`}
                          className="flex items-start pl-[31px] sm:pl-[33px] pt-[1px]"
                        >
                          <p className="font-ui text-[13px] sm:text-[14px] md:text-[14.5px] text-[#2F2C27] leading-[1.42] min-w-0">
                            {sentence}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-1">
                      <VerificationPill
                        verification={woven.verification}
                        adWord={woven.adWord}
                      />
                    </div>
                  </div>
                ) : !isLoading ? (
                  <p className="font-ui text-[15.5px] leading-[1.62] text-[#1A1916]">
                    {thread.canonicalPost}
                  </p>
                ) : null}
              </div>

              {/* Action Row */}
              <div className="mt-4 flex items-center justify-between text-[#5C574F] text-[12.5px]">
                <div className="flex items-center gap-6">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <MessageCircle className="w-4 h-4" />
                    <span>{thread.replies}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Repeat2 className="w-4 h-4" />
                    <span>{thread.reposts}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setLikedIds((prev) => ({
                        ...prev,
                        [thread.id]: !prev[thread.id],
                      }))
                    }
                    className={`inline-flex items-center gap-1.5 tabular-nums cursor-pointer transition-colors ${
                      isLiked ? "text-[#7F1D32]" : "hover:text-[#1A1916]"
                    }`}
                  >
                    <Heart
                      className="w-4 h-4"
                      fill={isLiked ? "currentColor" : "none"}
                    />
                    <span>{thread.likes + (isLiked ? 1 : 0)}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSavedIds((prev) => ({
                      ...prev,
                      [thread.id]: !prev[thread.id],
                    }))
                  }
                  aria-label="Bookmark post"
                  className={`p-1 cursor-pointer transition-colors ${
                    isSaved ? "text-[#1A1916]" : "hover:text-[#1A1916]"
                  }`}
                >
                  <Bookmark
                    className="w-4 h-4"
                    fill={isSaved ? "currentColor" : "none"}
                  />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
