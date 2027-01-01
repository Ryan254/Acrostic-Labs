import { Check, ChevronDown, ChevronUp, ShieldCheck } from "lucide-react";
import { useState } from "react";
import type { VerificationMetrics } from "../shared/types.ts";

interface VerificationPillProps {
  verification: VerificationMetrics;
  adWord: string;
}

export function VerificationPill({
  verification,
  adWord,
}: VerificationPillProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border border-[#D6CFC2] bg-[#F3EFE5]/60 rounded-[3px]">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#F3EFE5] transition-colors"
      >
        <span className="flex items-center gap-2 min-w-0">
          <ShieldCheck className="w-4 h-4 text-[#143D30] shrink-0" />
          <span className="text-[12.5px] font-medium text-[#1A1916] truncate">
            Gemini Verification
          </span>
          <span className="text-[#9E9689]" aria-hidden="true">
            ·
          </span>
          <span className="font-telemetry text-[12px] text-[#5C574F] whitespace-nowrap shrink-0">
            {verification.alignmentRate}% aligned
          </span>
          <span className="hidden sm:inline text-[#9E9689]" aria-hidden="true">
            ·
          </span>
          <span className="hidden sm:inline font-telemetry text-[12px] text-[#5C574F] whitespace-nowrap shrink-0">
            {verification.synthesisModel}
          </span>
        </span>
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-[#5C574F] shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-[#5C574F] shrink-0" />
        )}
      </button>

      {expanded && (
        <div className="px-3.5 pb-3.5 pt-2 border-t border-[#D6CFC2] space-y-3 animate-acrostic-in">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <div className="text-[11px] text-[#5C574F]">
                Semantic Preservation
              </div>
              <div className="font-telemetry text-[15px] font-medium text-[#1A1916] mt-0.5">
                {verification.semanticPreservation}%
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#5C574F]">
                Context Confidence
              </div>
              <div className="font-telemetry text-[15px] font-medium text-[#1A1916] mt-0.5">
                {verification.contextConfidence}%
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#5C574F]">Brand Safety</div>
              <div className="text-[13.5px] font-medium text-[#143D30] mt-0.5">
                {verification.brandSafety}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#5C574F]">Serve Latency</div>
              <div className="font-telemetry text-[15px] font-medium text-[#1A1916] mt-0.5">
                {verification.cacheHit
                  ? `${verification.latencyMs}ms · cached`
                  : `${(verification.latencyMs / 1000).toFixed(2)}s`}
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-[#E5DEC9]">
            <div className="text-[11px] text-[#5C574F] mb-2">
              Letter-to-word verification for{" "}
              <span className="font-telemetry font-medium text-[#1A1916]">
                {adWord}
              </span>
              {verification.canonicalCount && verification.adaptedCount && (
                <span className="ml-2 text-[#787166]">
                  · {verification.adaptedCount} woven,{" "}
                  {Math.max(
                    0,
                    verification.canonicalCount - verification.adaptedCount
                  )}{" "}
                  unchanged ({verification.canonicalCount}/
                  {verification.canonicalCount} preserved)
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {verification.letterChecks.map((check) => (
                <div
                  key={`${check.index}-${check.expected}`}
                  className={`inline-flex items-center gap-1 px-2 py-1 text-[11.5px] font-telemetry rounded-[2px] border ${
                    check.matched
                      ? "bg-[#FAF7F0] border-[#143D30]/35 text-[#143D30]"
                      : "bg-[#FEF2F2] border-[#991B1B]/35 text-[#991B1B]"
                  }`}
                >
                  <span>{check.expected}</span>
                  {check.matched ? (
                    <Check className="w-3 h-3" />
                  ) : (
                    <span>→{check.actual || "?"}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[#E5DEC9] flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] text-[#5C574F]">
            <span>
              Synthesis:{" "}
              <strong className="font-telemetry font-medium text-[#1A1916]">
                {verification.synthesisModel}
              </strong>
            </span>
            <span>
              Verifier:{" "}
              <strong className="font-telemetry font-medium text-[#1A1916]">
                {verification.verificationModel}
              </strong>
            </span>
            {verification.protectedFacts &&
              verification.protectedFacts.total > 0 && (
                <span className="font-telemetry text-[#143D30]">
                  Facts preserved: {verification.protectedFacts.preserved}/
                  {verification.protectedFacts.total}
                </span>
              )}
            <span className="font-telemetry">
              Tokens: {verification.tokenEstimate.input} in /{" "}
              {verification.tokenEstimate.output} out
            </span>
            {verification.repairPasses > 0 && (
              <span className="font-telemetry">
                Repair passes: {verification.repairPasses}
              </span>
            )}
          </div>
          {verification.protectedFacts &&
            verification.protectedFacts.tokens.length > 0 && (
              <div className="text-[11px] text-[#5C574F]">
                Protected anchors:{" "}
                <span className="font-telemetry text-[#1A1916]">
                  {verification.protectedFacts.tokens.join(", ")}
                </span>
              </div>
            )}
        </div>
      )}
    </div>
  );
}
