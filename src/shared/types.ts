export type SurfaceMode = "publisher" | "ai_chat" | "social";
export type LetterCadence = "paragraphs" | "sentences";

export interface BrandPalette {
  id: string;
  /** Full phrase with optional spaces (e.g., "SHOP AND SAVE") */
  adWord: string;
  name: string;
  tagline: string;
  category: string;
  valueProp: string;
  offerHeadline: string;
  offerSummary: string;
  offerCta: string;
  offerTerms: string;
  offerUrlLabel: string;
  tileBgFrom: string;
  tileBgTo: string;
  tileText: string;
  tileBorder: string;
  accentColor: string;
  isCustom?: boolean;
}

export interface AcrosticBlockItem {
  letter: string;
  firstWordRest: string;
  bodyText: string;
  fullText: string;
  /** True when this letter starts a new word in a multi-word phrase (e.g., "AND" in "SHOP AND SAVE") */
  phraseBreakBefore?: boolean;
}

export interface LetterCheck {
  index: number;
  expected: string;
  actual: string;
  matched: boolean;
}

export interface VerificationMetrics {
  synthesisModel: string;
  verificationModel: string;
  exactAlignment: boolean;
  alignmentRate: number;
  letterChecks: LetterCheck[];
  semanticPreservation: number;
  contextConfidence: number;
  brandSafety: string;
  characterBudgetCompliant: boolean;
  latencyMs: number;
  cacheHit?: boolean;
  canonicalCount?: number;
  adaptedCount?: number;
  repairPasses: number;
  protectedFacts?: {
    preserved: number;
    total: number;
    tokens: string[];
  };
  tokenEstimate: {
    input: number;
    output: number;
  };
  verifiedAt: string;
}

export interface WeaveRequest {
  surface: "publisher" | "social";
  adWord: string;
  brandName: string;
  brandValueProp: string;
  headline: string;
  articleContext: string;
  authorVoice?: string;
  denseContextLines?: string[];
}

export interface WeaveResponse {
  /** Normalized phrase with spaces (e.g., "SHOP AND SAVE") */
  adWord: string;
  /** Pure A-Z letters aligned vertically */
  adLetters: string;
  headline: string;
  subheadline: string;
  denseLines: AcrosticBlockItem[];
  trailingDenseLines?: string[];
  sentences: AcrosticBlockItem[];
  trailingSentences?: string[];
  paragraphs: AcrosticBlockItem[];
  trailingProse: string[];
  socialLines?: AcrosticBlockItem[];
  verification: VerificationMetrics;
}

export interface ChatMessagePayload {
  role: "user" | "assistant";
  text: string;
}

export interface ChatRequest {
  prompt: string;
  adWord: string;
  brandName: string;
  brandValueProp: string;
  history?: ChatMessagePayload[];
}

export interface ChatResponse {
  adWord: string;
  adLetters: string;
  opening: string;
  acrosticCore: AcrosticBlockItem[];
  continuation: string;
  closing: string;
  followUpSuggestion: string;
  verification: VerificationMetrics;
}

export interface SocialThreadSeed {
  id: string;
  authorName: string;
  handle: string;
  role: string;
  timestamp: string;
  topic: string;
  avatarKey: "clara" | "marcus" | "elena";
  voiceNote: string;
  canonicalPost: string;
  likes: number;
  replies: number;
  reposts: number;
}
