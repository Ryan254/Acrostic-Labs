import { useCallback, useEffect, useRef, useState } from "react";
import { AiChatSurface, type ChatTurn } from "./components/AiChatSurface.tsx";
import { CustomBrandModal } from "./components/CustomBrandModal.tsx";
import { Header } from "./components/Header.tsx";
import { OfferDrawer } from "./components/OfferDrawer.tsx";
import { PublisherSurface } from "./components/PublisherSurface.tsx";
import { SocialSurface } from "./components/SocialSurface.tsx";
import { ThesisDrawer } from "./components/ThesisDrawer.tsx";
import { TileAtelierDrawer } from "./components/TileAtelierDrawer.tsx";
import {
  buildCustomBrandPalette,
  CANONICAL_ARTICLE,
  PRESET_BRANDS,
  SOCIAL_THREADS,
} from "./shared/brands.ts";
import {
  DEFAULT_TILE_STYLE,
  TILE_FINISHES,
  TILE_FONTS,
  TILE_LETTER_HEIGHT_MAX,
  TILE_LETTER_HEIGHT_MIN,
  TILE_LETTER_SIZE_MAX,
  TILE_LETTER_SIZE_MIN,
  type TileStyleConfig,
} from "./shared/tileStyles.ts";
import type {
  BrandPalette,
  ChatResponse,
  SocialThreadSeed,
  SurfaceMode,
  WeaveResponse,
} from "./shared/types.ts";

const TILE_STYLE_STORAGE_KEY = "acrostic-labs-tile-style";

function loadInitialTileStyle(): TileStyleConfig {
  try {
    const raw = localStorage.getItem(TILE_STYLE_STORAGE_KEY);
    if (!raw) return DEFAULT_TILE_STYLE;
    const parsed = JSON.parse(raw) as Partial<TileStyleConfig>;
    const validFont = TILE_FONTS.some((f) => f.id === parsed.fontId)
      ? (parsed.fontId as string)
      : DEFAULT_TILE_STYLE.fontId;
    const validFinish = TILE_FINISHES.some((f) => f.id === parsed.finishId)
      ? (parsed.finishId as string)
      : DEFAULT_TILE_STYLE.finishId;
    const validFrame =
      parsed.frame === "hairline" ||
      parsed.frame === "double" ||
      parsed.frame === "none"
        ? parsed.frame
        : DEFAULT_TILE_STYLE.frame;
    const opacity =
      typeof parsed.opacity === "number" && Number.isFinite(parsed.opacity)
        ? Math.max(0, Math.min(100, Math.round(parsed.opacity)))
        : DEFAULT_TILE_STYLE.opacity;
    const letterSize =
      typeof parsed.letterSize === "number" && Number.isFinite(parsed.letterSize)
        ? Math.max(
            TILE_LETTER_SIZE_MIN,
            Math.min(TILE_LETTER_SIZE_MAX, Math.round(parsed.letterSize))
          )
        : DEFAULT_TILE_STYLE.letterSize;
    const letterHeight =
      typeof parsed.letterHeight === "number" && Number.isFinite(parsed.letterHeight)
        ? Math.max(
            TILE_LETTER_HEIGHT_MIN,
            Math.min(TILE_LETTER_HEIGHT_MAX, Math.round(parsed.letterHeight))
          )
        : DEFAULT_TILE_STYLE.letterHeight;
    const emojiMode =
      parsed.emojiMode === "all" || parsed.emojiMode === "single"
        ? parsed.emojiMode
        : DEFAULT_TILE_STYLE.emojiMode;
    const emojiMotion =
      parsed.emojiMotion === "still" || parsed.emojiMotion === "animated"
        ? parsed.emojiMotion
        : DEFAULT_TILE_STYLE.emojiMotion;
    return {
      fontId: validFont,
      finishId: validFinish,
      opacity,
      frame: validFrame,
      customBgHex:
        typeof parsed.customBgHex === "string" ? parsed.customBgHex : null,
      customTextHex:
        typeof parsed.customTextHex === "string" ? parsed.customTextHex : null,
      blurGlass: Boolean(parsed.blurGlass),
      letterSize,
      letterHeight,
      showEmoji: Boolean(parsed.showEmoji),
      emojiMode,
      emojiMotion,
    };
  } catch {
    return DEFAULT_TILE_STYLE;
  }
}

export default function App() {
  const [surface, setSurface] = useState<SurfaceMode>("publisher");
  const [brands, setBrands] = useState<BrandPalette[]>(PRESET_BRANDS);
  const [activeBrand, setActiveBrand] = useState<BrandPalette>(PRESET_BRANDS[0]);
  const [activeHeadline, setActiveHeadline] = useState(CANONICAL_ARTICLE.headline);
  const [activeArticleContext, setActiveArticleContext] = useState(
    CANONICAL_ARTICLE.context
  );

  // Drawers & Modals
  const [thesisOpen, setThesisOpen] = useState(false);
  const [offerOpen, setOfferOpen] = useState(false);
  const [offerClickMeta, setOfferClickMeta] = useState<{
    letter?: string | null;
    surface?: string | null;
  }>({});
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [tileAtelierOpen, setTileAtelierOpen] = useState(false);
  const [tileStyle, setTileStyle] = useState<TileStyleConfig>(loadInitialTileStyle);

  useEffect(() => {
    try {
      localStorage.setItem(TILE_STYLE_STORAGE_KEY, JSON.stringify(tileStyle));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [tileStyle]);

  const openOffer = useCallback((letter?: string, surfaceLabel?: string) => {
    setOfferClickMeta({ letter: letter || null, surface: surfaceLabel || null });
    setOfferOpen(true);
  }, []);

  // Publisher live weave cache & state
  const [publisherCache, setPublisherCache] = useState<Record<string, WeaveResponse>>({});
  const [publisherLoading, setPublisherLoading] = useState(false);
  const [publisherError, setPublisherError] = useState<string | null>(null);
  const requestCounterRef = useRef(0);

  // AI Chat state
  const [chatTurns, setChatTurns] = useState<ChatTurn[]>([]);
  const [chatSending, setChatSending] = useState(false);

  // Social Feed state + instant per-(thread, adWord) cache for real-time speed
  const [socialCache, setSocialCache] = useState<Record<string, WeaveResponse>>({});
  const [wovenSocial, setWovenSocial] = useState<Record<string, WeaveResponse>>({});
  const [loadingThreadId, setLoadingThreadId] = useState<string | null>(null);
  const [socialError, setSocialError] = useState<{
    id: string;
    message: string;
  } | null>(null);

  const cacheKey = `${activeBrand.adWord}::${activeHeadline}`;
  const currentWeave = publisherCache[cacheKey] || null;

  const fetchPublisherWeave = useCallback(
    async (
      brand: BrandPalette,
      headline: string,
      context: string,
      forceRefresh = false
    ) => {
      const key = `${brand.adWord}::${headline}`;
      if (!forceRefresh && publisherCache[key]) {
        setPublisherError(null);
        return;
      }

      const reqId = ++requestCounterRef.current;
      setPublisherLoading(true);
      setPublisherError(null);

      try {
        const res = await fetch("/api/acrostic/weave", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            surface: "publisher",
            adWord: brand.adWord,
            brandName: brand.name,
            brandValueProp: brand.valueProp,
            headline,
            articleContext: context,
            denseContextLines:
              headline === CANONICAL_ARTICLE.headline
                ? CANONICAL_ARTICLE.denseSummary
                : undefined,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || "Failed to synthesize acrostic prose.");
        }

        if (reqId === requestCounterRef.current) {
          setPublisherCache((prev) => ({
            ...prev,
            [key]: data as WeaveResponse,
          }));
        }
      } catch (err: any) {
        if (reqId === requestCounterRef.current) {
          setPublisherError(
            err?.message || "Unable to reach the Gemini synthesis endpoint."
          );
        }
      } finally {
        if (reqId === requestCounterRef.current) {
          setPublisherLoading(false);
        }
      }
    },
    [publisherCache]
  );

  // Trigger initial weave on mount, then quietly prefetch presets for instant switching
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      await fetchPublisherWeave(activeBrand, activeHeadline, activeArticleContext);
      for (const preset of PRESET_BRANDS.slice(0, 4)) {
        if (cancelled) break;
        if (preset.id === activeBrand.id) continue;
        const pKey = `${preset.adWord}::${CANONICAL_ARTICLE.headline}`;
        try {
          const res = await fetch("/api/acrostic/weave", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              surface: "publisher",
              adWord: preset.adWord,
              brandName: preset.name,
              brandValueProp: preset.valueProp,
              headline: CANONICAL_ARTICLE.headline,
              articleContext: CANONICAL_ARTICLE.context,
              denseContextLines: CANONICAL_ARTICLE.denseSummary,
            }),
          });
          if (!res.ok || cancelled) continue;
          const data = (await res.json()) as WeaveResponse;
          setPublisherCache((prev) => (prev[pKey] ? prev : { ...prev, [pKey]: data }));
        } catch {
          // Non-blocking background prefetch
        }
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectBrand = useCallback(
    (brand: BrandPalette) => {
      setActiveBrand(brand);
      if (surface === "publisher") {
        void fetchPublisherWeave(brand, activeHeadline, activeArticleContext);
      }
    },
    [activeArticleContext, activeHeadline, fetchPublisherWeave, surface]
  );

  const handleApplyCustomBrand = useCallback(
    (payload: {
      adWord: string;
      brandName: string;
      valueProp: string;
      headline: string;
      articleContext: string;
    }) => {
      const customPalette = buildCustomBrandPalette(
        payload.adWord,
        payload.brandName,
        payload.valueProp
      );
      setBrands((prev) => {
        const withoutExistingCustom = prev.filter((b) => b.id !== customPalette.id);
        return [...withoutExistingCustom, customPalette];
      });
      setActiveBrand(customPalette);
      setActiveHeadline(payload.headline);
      setActiveArticleContext(payload.articleContext);

      if (surface === "social") {
        void handleWeaveSocialThread(SOCIAL_THREADS[0], customPalette);
      } else if (surface === "publisher") {
        void fetchPublisherWeave(
          customPalette,
          payload.headline,
          payload.articleContext,
          true
        );
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [fetchPublisherWeave, surface]
  );

  const handleSendChatPrompt = useCallback(
    async (prompt: string) => {
      const userId = `u-${Date.now()}`;
      const assistantId = `a-${Date.now() + 1}`;
      const historyPayload = chatTurns
        .filter((t) => (t.role === "user" && t.prompt) || (t.role === "assistant" && t.response))
        .slice(-4)
        .map((t) =>
          t.role === "user"
            ? { role: "user" as const, text: t.prompt || "" }
            : {
                role: "assistant" as const,
                text: `${t.response?.opening || ""} ${t.response?.closing || ""}`.trim(),
              }
        );

      setChatTurns((prev) => [
        ...prev,
        { id: userId, role: "user", prompt },
        { id: assistantId, role: "assistant", loading: true },
      ]);
      setChatSending(true);

      try {
        const res = await fetch("/api/acrostic/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt,
            adWord: activeBrand.adWord,
            brandName: activeBrand.name,
            brandValueProp: activeBrand.valueProp,
            history: historyPayload,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || "Failed to generate AI answer.");
        }
        setChatTurns((prev) =>
          prev.map((turn) =>
            turn.id === assistantId
              ? { ...turn, loading: false, response: data as ChatResponse }
              : turn
          )
        );
      } catch (err: any) {
        setChatTurns((prev) =>
          prev.map((turn) =>
            turn.id === assistantId
              ? {
                  ...turn,
                  loading: false,
                  error:
                    err?.message || "Unable to reach the Gemini chat endpoint.",
                }
              : turn
          )
        );
      } finally {
        setChatSending(false);
      }
    },
    [activeBrand, chatTurns]
  );

  const handleWeaveSocialThread = useCallback(
    async (thread: SocialThreadSeed, brand: BrandPalette, force = false) => {
      const sKey = `${thread.id}::${brand.adWord}`;
      if (!force && socialCache[sKey]) {
        setWovenSocial((prev) => ({
          ...prev,
          [thread.id]: {
            ...socialCache[sKey],
            verification: {
              ...socialCache[sKey].verification,
              latencyMs: 2,
              cacheHit: true,
            },
          },
        }));
        setSocialError(null);
        return;
      }

      setLoadingThreadId(thread.id);
      setSocialError(null);
      try {
        const res = await fetch("/api/acrostic/weave", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            surface: "social",
            adWord: brand.adWord,
            brandName: brand.name,
            brandValueProp: brand.valueProp,
            headline: thread.topic,
            articleContext: thread.canonicalPost,
            authorVoice: `${thread.authorName} (${thread.role}): ${thread.voiceNote}`,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || "Failed to weave social post.");
        }
        const woven = data as WeaveResponse;
        setSocialCache((prev) => ({ ...prev, [sKey]: woven }));
        setWovenSocial((prev) => ({ ...prev, [thread.id]: woven }));
      } catch (err: any) {
        setSocialError({
          id: thread.id,
          message:
            err?.message || "Unable to weave this thread right now.",
        });
      } finally {
        setLoadingThreadId(null);
      }
    },
    [socialCache]
  );

  // Trigger initial social weave the first time user visits Social Feed
  useEffect(() => {
    if (
      surface === "social" &&
      !wovenSocial[SOCIAL_THREADS[0].id] &&
      !loadingThreadId
    ) {
      void handleWeaveSocialThread(SOCIAL_THREADS[0], activeBrand);
    }
  }, [activeBrand, handleWeaveSocialThread, loadingThreadId, surface, wovenSocial]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#1A1916]">
      <Header
        activeSurface={surface}
        onSelectSurface={(next) => {
          setSurface(next);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onOpenThesis={() => setThesisOpen(true)}
        onOpenCustomModal={() => setCustomModalOpen(true)}
      />

      <main className="flex-1">
        {surface === "publisher" && (
          <PublisherSurface
            brands={brands}
            activeBrand={activeBrand}
            onSelectBrand={handleSelectBrand}
            onOpenCustomModal={() => setCustomModalOpen(true)}
            onOpenThesis={() => setThesisOpen(true)}
            onOpenOffer={openOffer}
            tileStyle={tileStyle}
            onOpenTileAtelier={() => setTileAtelierOpen(true)}
            weaveData={currentWeave}
            loading={publisherLoading}
            error={publisherError}
            onRetry={() =>
              void fetchPublisherWeave(
                activeBrand,
                activeHeadline,
                activeArticleContext,
                true
              )
            }
            activeHeadline={activeHeadline}
          />
        )}

        {surface === "ai_chat" && (
          <AiChatSurface
            brands={brands}
            activeBrand={activeBrand}
            onSelectBrand={handleSelectBrand}
            onOpenCustomModal={() => setCustomModalOpen(true)}
            turns={chatTurns}
            onSendPrompt={(prompt) => void handleSendChatPrompt(prompt)}
            isSending={chatSending}
            onOpenOffer={openOffer}
            tileStyle={tileStyle}
            onOpenTileAtelier={() => setTileAtelierOpen(true)}
          />
        )}

        {surface === "social" && (
          <SocialSurface
            brands={brands}
            activeBrand={activeBrand}
            onSelectBrand={handleSelectBrand}
            onOpenCustomModal={() => setCustomModalOpen(true)}
            wovenPosts={wovenSocial}
            loadingThreadId={loadingThreadId}
            errorThread={socialError}
            onWeaveThread={(thread, brand) =>
              void handleWeaveSocialThread(thread, brand)
            }
            onOpenOffer={openOffer}
            tileStyle={tileStyle}
            onOpenTileAtelier={() => setTileAtelierOpen(true)}
          />
        )}
      </main>

      <footer className="border-t border-[#D6CFC2] bg-[#F3EFE5]/60">
        <div className="max-w-[1140px] mx-auto px-4 md:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-[#5C574F]">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-display font-bold text-[15px] text-[#1A1916]">
              Acrostic Labs
            </span>
            <span aria-hidden="true">·</span>
            <span>The Fourth Pillar of Digital Advertising</span>
          </div>
          <div className="flex items-center gap-5 flex-wrap">
            <button
              type="button"
              onClick={() => setTileAtelierOpen(true)}
              className="hover:text-[#1A1916] transition-colors cursor-pointer"
            >
              Tile Atelier
            </button>
            <button
              type="button"
              onClick={() => setThesisOpen(true)}
              className="hover:text-[#1A1916] transition-colors cursor-pointer"
            >
              21st-Century Ad Thesis
            </button>
            <button
              type="button"
              onClick={() => setCustomModalOpen(true)}
              className="hover:text-[#1A1916] transition-colors cursor-pointer"
            >
              Custom Campaign
            </button>
          </div>
        </div>
      </footer>

      <ThesisDrawer open={thesisOpen} onClose={() => setThesisOpen(false)} />
      <OfferDrawer
        open={offerOpen}
        onClose={() => setOfferOpen(false)}
        brand={activeBrand}
        articleHeadline={activeHeadline}
        tileStyle={tileStyle}
        clickedLetter={offerClickMeta.letter}
        clickedSurface={offerClickMeta.surface}
      />
      <TileAtelierDrawer
        open={tileAtelierOpen}
        onClose={() => setTileAtelierOpen(false)}
        brand={activeBrand}
        tileStyle={tileStyle}
        onChange={setTileStyle}
      />
      <CustomBrandModal
        open={customModalOpen}
        onClose={() => setCustomModalOpen(false)}
        currentHeadline={activeHeadline}
        onApply={handleApplyCustomBrand}
      />
    </div>
  );
}
