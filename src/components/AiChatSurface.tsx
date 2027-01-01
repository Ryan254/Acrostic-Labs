import { ArrowUp, Palette, RefreshCw, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SUGGESTED_CHAT_PROMPTS } from "../shared/brands.ts";
import type { TileStyleConfig } from "../shared/tileStyles.ts";
import type { BrandPalette, ChatResponse } from "../shared/types.ts";
import { AcrosticLineRow } from "./AcrosticTile.tsx";
import { VerificationPill } from "./VerificationPill.tsx";

export interface ChatTurn {
  id: string;
  role: "user" | "assistant";
  prompt?: string;
  response?: ChatResponse;
  error?: string;
  loading?: boolean;
}

interface AiChatSurfaceProps {
  brands: BrandPalette[];
  activeBrand: BrandPalette;
  onSelectBrand: (brand: BrandPalette) => void;
  onOpenCustomModal: () => void;
  turns: ChatTurn[];
  onSendPrompt: (prompt: string) => void;
  isSending: boolean;
  onOpenOffer: (letter?: string, surfaceLabel?: string) => void;
  tileStyle: TileStyleConfig;
  onOpenTileAtelier: () => void;
}

export function AiChatSurface({
  brands,
  activeBrand,
  onSelectBrand,
  onOpenCustomModal,
  turns,
  onSendPrompt,
  isSending,
  onOpenOffer,
  tileStyle,
  onOpenTileAtelier,
}: AiChatSurfaceProps) {
  const [input, setInput] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSending) return;
    setInput("");
    onSendPrompt(trimmed);
  }

  return (
    <div className="max-w-[820px] mx-auto px-0 md:px-6 pt-5 md:pt-10 pb-20">
      {/* Surface header */}
      <div className="px-4 md:px-0 pb-5 border-b border-[#D6CFC2]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11.5px] uppercase tracking-[0.14em] text-[#5C574F] font-medium">
              Surface B · Generative AI Assistant
            </p>
            <h1 className="font-display font-bold text-[26px] md:text-[32px] leading-[1.14] text-[#1A1916] mt-1.5">
              Native Acrostic Answers
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {brands.slice(0, 4).map((b) => {
              const isActive = activeBrand.id === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => onSelectBrand(b)}
                  style={
                    isActive
                      ? {
                          background: `linear-gradient(160deg, ${b.tileBgFrom} 0%, ${b.tileBgTo} 100%)`,
                          color: b.tileText,
                        }
                      : undefined
                  }
                  className={`px-2.5 py-1 text-[11.5px] font-telemetry rounded-[2px] border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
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
              className="px-2.5 py-1 text-[11.5px] font-medium text-[#3B0D18] border border-[#3B0D18]/40 rounded-[2px] hover:bg-[#3B0D18]/5 cursor-pointer whitespace-nowrap shrink-0"
            >
              {activeBrand.isCustom ? activeBrand.adWord : "+ Custom"}
            </button>
            <button
              type="button"
              onClick={onOpenTileAtelier}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11.5px] font-medium bg-[#F3EFE5] hover:bg-[#EAE3D3] text-[#1A1916] border border-[#D6CFC2] rounded-[2px] cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              <Palette className="w-3 h-3 text-[#5C574F]" />
              <span>Tile Style</span>
            </button>
          </div>
        </div>
        <p className="font-editorial text-[15.5px] text-[#4A453D] mt-2.5 max-w-[65ch]">
          Ask any everyday question in plain English. Responses stay clear and
          conversational—no code blocks, charts, or math—while weaving{" "}
          <strong className="font-telemetry text-[13.5px] text-[#1A1916]">
            {activeBrand.adWord}
          </strong>{" "}
          cleanly down the takeaway lines with zero truncation on mobile.
        </p>
      </div>

      {/* Conversation Thread (Edge-to-edge on mobile, zero nested boxes) */}
      <div className="mt-6 space-y-8">
        {turns.length === 0 && (
          <div className="px-4 md:px-0 space-y-4">
            <p className="text-[12px] uppercase tracking-[0.1em] font-semibold text-[#5C574F]">
              Suggested Questions
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SUGGESTED_CHAT_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => onSendPrompt(q)}
                  className="text-left p-3.5 bg-[#F3EFE5]/80 hover:bg-[#EAE3D3] border border-[#D6CFC2] rounded-[3px] text-[14px] leading-[1.45] text-[#1A1916] transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {turns.map((turn) => {
          if (turn.role === "user") {
            return (
              <div key={turn.id} className="px-4 md:px-0 flex justify-end">
                <div className="max-w-[85%] md:max-w-[75%] px-4 py-2.5 bg-[#EAE3D3] text-[#1A1916] rounded-[12px] rounded-tr-[2px] text-[15px] leading-[1.5]">
                  {turn.prompt}
                </div>
              </div>
            );
          }

          // Assistant turn: edge-to-edge mobile layout with sparkle icon ABOVE text
          return (
            <div
              key={turn.id}
              className="px-4 md:px-0 md:border-b md:border-[#E5DEC9] pb-6 md:pb-8 animate-acrostic-in"
            >
              <div className="flex items-center gap-2 mb-2.5 text-[12px] text-[#5C574F]">
                <Sparkles className="w-4 h-4 text-[#0F1E36] shrink-0" />
                <span className="font-medium text-[#1A1916]">
                  Gemini Assistant
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-telemetry text-[11.5px]">
                  {turn.response?.adWord || activeBrand.adWord}
                </span>
              </div>

              {turn.loading && (
                <div className="flex items-center gap-2 text-[14px] text-[#5C574F] py-3">
                  <RefreshCw className="w-4 h-4 animate-spin text-[#1A1916]" />
                  <span>
                    Composing answer with{" "}
                    <span className="font-telemetry text-[#1A1916]">
                      gemini-3.5-flash-lite
                    </span>
                    …
                  </span>
                </div>
              )}

              {turn.error && (
                <div className="py-3 text-[14px] text-[#991B1B]">
                  {turn.error}
                </div>
              )}

              {turn.response && (
                <div className="space-y-4">
                  {/* Opening answer */}
                  <p className="font-ui text-[15.5px] leading-[1.65] text-[#1A1916]">
                    {turn.response.opening}
                  </p>

                  {/* Woven Acrostic Core — zero ellipsis, natural phrase word breaks */}
                  <div className="py-2 flex flex-col gap-[2px]">
                    {turn.response.acrosticCore.map((item, idx) => (
                      <AcrosticLineRow
                        key={`${turn.id}-core-${idx}`}
                        item={item}
                        brand={activeBrand}
                        variant="chat"
                        tileStyle={tileStyle}
                        onTileClick={(letter) => onOpenOffer(letter, "AI Chat")}
                      />
                    ))}
                  </div>

                  {/* Full conversational continuation so answers never stop short at keyword length */}
                  {turn.response.continuation && (
                    <p className="font-ui text-[15px] leading-[1.64] text-[#1A1916]">
                      {turn.response.continuation}
                    </p>
                  )}

                  {/* Closing takeaway */}
                  <p className="font-ui text-[15px] leading-[1.62] text-[#3C3832]">
                    {turn.response.closing}
                  </p>

                  {/* Follow-up prompt */}
                  {turn.response.followUpSuggestion && (
                    <div className="pt-1">
                      <button
                        type="button"
                        disabled={isSending}
                        onClick={() =>
                          onSendPrompt(turn.response!.followUpSuggestion)
                        }
                        className="text-left text-[13.5px] font-medium text-[#0F1E36] underline underline-offset-4 hover:opacity-70 transition-opacity cursor-pointer"
                      >
                        Follow up: {turn.response.followUpSuggestion}
                      </button>
                    </div>
                  )}

                  {/* Compact expandable Gemini Verification */}
                  <div className="pt-2">
                    <VerificationPill
                      verification={turn.response.verification}
                      adWord={turn.response.adWord}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Chat Composer */}
      <div className="mt-8 px-4 md:px-0">
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 bg-white border border-[#C8C0B1] focus-within:border-[#1A1916] rounded-[4px] p-1.5 transition-colors"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask anything (woven live with ${activeBrand.adWord})…`}
            className="flex-1 bg-transparent px-3 py-2 text-[15px] text-[#1A1916] placeholder:text-[#8A8275] focus:outline-none min-w-0"
            disabled={isSending}
          />
          <button
            type="submit"
            disabled={isSending || !input.trim()}
            aria-label="Send prompt"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-[3px] bg-[#1A1916] text-[#FAF7F0] hover:bg-[#2E2C27] disabled:opacity-40 transition-colors cursor-pointer"
          >
            {isSending ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <ArrowUp className="w-4 h-4" />
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
