import { X } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  CANONICAL_ARTICLE,
  extractLetters,
  normalizeAdPhrase,
} from "../shared/brands.ts";

interface CustomBrandModalProps {
  open: boolean;
  onClose: () => void;
  currentHeadline: string;
  onApply: (payload: {
    adWord: string;
    brandName: string;
    valueProp: string;
    headline: string;
    articleContext: string;
  }) => void;
}

const PHRASE_PRESETS = [
  "DREAM BIG TODAY",
  "STRONGER TOGETHER",
  "NEVER GIVE UP",
  "PEACE AND HAPPINESS",
  "RISE AND SHINE",
];

export function CustomBrandModal({
  open,
  onClose,
  currentHeadline,
  onApply,
}: CustomBrandModalProps) {
  const [adWord, setAdWord] = useState("DREAM BIG TODAY");
  const [brandName, setBrandName] = useState("");
  const [valueProp, setValueProp] = useState("");
  const [headline, setHeadline] = useState(currentHeadline);
  const [articleContext, setArticleContext] = useState("");
  const [error, setError] = useState("");

  if (!open) return null;

  const displayPhrase = normalizeAdPhrase(adWord);
  const letterCount = extractLetters(displayPhrase).length;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (letterCount < 3 || letterCount > 28) {
      setError("Enter a word or phrase with 3 to 28 letters (A–Z and spaces).");
      return;
    }
    setError("");
    const finalHeadline = headline.trim() || CANONICAL_ARTICLE.headline;
    const finalContext =
      articleContext.trim() ||
      (finalHeadline === CANONICAL_ARTICLE.headline
        ? CANONICAL_ARTICLE.context
        : `Editorial report exploring: ${finalHeadline}. Focus on practical implications for independent teams, readers, and sustainable everyday economics.`);

    onApply({
      adWord: displayPhrase,
      brandName:
        brandName.trim() ||
        displayPhrase
          .split(" ")
          .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
          .join(" "),
      valueProp:
        valueProp.trim() ||
        `${displayPhrase} highlights thoughtful, high-trust value serving readers without disrupting the story.`,
      headline: finalHeadline,
      articleContext: finalContext,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#1A1916]/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="custom-brand-title"
        className="relative w-full max-w-[540px] bg-[#FAF7F0] border border-[#D6CFC2] shadow-2xl rounded-[3px] p-6 md:p-8 animate-acrostic-in max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D6CFC2]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#5C574F] font-medium">
              Single Words &amp; Full Phrases
            </p>
            <h2
              id="custom-brand-title"
              className="font-display font-bold text-[24px] text-[#1A1916] mt-1"
            >
              Test Any Acrostic Phrase Live
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close custom campaign modal"
            className="p-1.5 text-[#5C574F] hover:text-[#1A1916] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="custom-adword"
                className="block text-[12.5px] font-medium text-[#1A1916]"
              >
                Target Word or Phrase (3–28 letters)
              </label>
              <span className="font-telemetry text-[11px] text-[#5C574F]">
                {letterCount}/28 letters
              </span>
            </div>
            <input
              id="custom-adword"
              type="text"
              value={adWord}
              onChange={(e) => {
                setAdWord(
                  e.target.value
                    .toUpperCase()
                    .replace(/[^A-Z\s]/g, "")
                    .replace(/\s+/g, " ")
                );
                if (error) setError("");
              }}
              placeholder="STRONGER TOGETHER, NEVER GIVE UP..."
              className="w-full px-3.5 py-2.5 bg-white border border-[#D6CFC2] rounded-[3px] font-telemetry text-[14.5px] tracking-[0.08em] text-[#1A1916]"
            />
            <div className="mt-2 flex items-center gap-1.5 flex-wrap">
              {PHRASE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAdWord(preset)}
                  className={`px-2 py-1 text-[11px] font-telemetry border rounded-[2px] cursor-pointer transition-colors ${
                    displayPhrase === preset
                      ? "bg-[#3B0D18] text-[#FDF8F6] border-[#3B0D18]"
                      : "bg-[#F3EFE5] text-[#5C574F] border-[#D6CFC2] hover:text-[#1A1916]"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="custom-brand-name"
                className="block text-[12.5px] font-medium text-[#1A1916] mb-1.5"
              >
                Display Name (optional)
              </label>
              <input
                id="custom-brand-name"
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="e.g. Never Give Up"
                className="w-full px-3 py-2 bg-white border border-[#D6CFC2] rounded-[3px] text-[14px] text-[#1A1916]"
              />
            </div>
            <div>
              <label
                htmlFor="custom-value-prop"
                className="block text-[12.5px] font-medium text-[#1A1916] mb-1.5"
              >
                Emotion / Core Message (optional)
              </label>
              <input
                id="custom-value-prop"
                type="text"
                value={valueProp}
                onChange={(e) => setValueProp(e.target.value)}
                placeholder="e.g. Quiet resilience that moves teams forward"
                className="w-full px-3 py-2 bg-white border border-[#D6CFC2] rounded-[3px] text-[14px] text-[#1A1916]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="custom-headline"
              className="block text-[12.5px] font-medium text-[#1A1916] mb-1.5"
            >
              Article Headline / Topic
            </label>
            <input
              id="custom-headline"
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder={CANONICAL_ARTICLE.headline}
              className="w-full px-3 py-2 bg-white border border-[#D6CFC2] rounded-[3px] text-[14px] text-[#1A1916]"
            />
          </div>

          <div>
            <label
              htmlFor="custom-context"
              className="block text-[12.5px] font-medium text-[#1A1916] mb-1.5"
            >
              Story Notes / Facts (optional)
            </label>
            <textarea
              id="custom-context"
              rows={3}
              value={articleContext}
              onChange={(e) => setArticleContext(e.target.value)}
              placeholder="Leave blank to keep the canonical small-business feature reporting."
              className="w-full px-3 py-2 bg-white border border-[#D6CFC2] rounded-[3px] text-[13.5px] text-[#1A1916] resize-none"
            />
          </div>

          {error && (
            <p className="text-[12.5px] text-[#991B1B]" role="alert">
              {error}
            </p>
          )}

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-[13px] font-medium text-[#5C574F] hover:text-[#1A1916] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-[13px] font-medium bg-[#3B0D18] text-[#FDF8F6] hover:bg-[#521423] rounded-[3px] transition-colors cursor-pointer"
            >
              Weave “{displayPhrase || "PHRASE"}”
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
