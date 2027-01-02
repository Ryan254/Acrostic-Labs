import type { BrandPalette, SocialThreadSeed } from "./types.ts";

/** Normalizes a phrase AdWord (allows English letters and single spaces, up to 28 letters). */
export function normalizeAdPhrase(raw: string): string {
  const collapsed = String(raw || "")
    .toUpperCase()
    .replace(/[^A-Z\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  // Limit pure letter count to 28 while keeping spaces intact
  let letters = 0;
  let result = "";
  for (const ch of collapsed) {
    if (ch === " ") {
      if (result.length > 0 && !result.endsWith(" ")) {
        result += " ";
      }
      continue;
    }
    if (letters >= 28) break;
    result += ch;
    letters += 1;
  }
  return result.trim();
}

export function extractLetters(phrase: string): string {
  return phrase.toUpperCase().replace(/[^A-Z]/g, "");
}

export const PRESET_BRANDS: BrandPalette[] = [
  {
    id: "believe",
    adWord: "BELIEVE",
    name: "Believe",
    tagline: "The quiet conviction behind every breakthrough",
    category: "Conviction & Resilience",
    valueProp:
      "The world's most unforgettable Super Bowl moments never start with a price tag—they sell the feeling that impossible goals are within reach when people believe first.",
    offerHeadline: "Great stories begin the moment you believe",
    offerSummary:
      "From championship underdogs to independent founders, campaigns rooted in belief earn lasting trust and recall far deeper than flashing product banners ever could.",
    offerCta: "Explore Believe Stories",
    offerTerms: "Emotional storytelling woven silently into journalism—zero banner disruption.",
    offerUrlLabel: "signal-studio.example/believe",
    tileBgFrom: "#0F1E36",
    tileBgTo: "#172B4D",
    tileText: "#F5D78E",
    tileBorder: "rgba(245, 215, 142, 0.3)",
    accentColor: "#B38A3E",
  },
  {
    id: "courage",
    adWord: "COURAGE",
    name: "Courage",
    tagline: "Stepping forward when the path is unwritten",
    category: "Bravery & Leadership",
    valueProp:
      "Iconic storytelling celebrates the ordinary people who take bold leaps before the applause starts—turning a single word into a lasting cultural imprint.",
    offerHeadline: "Fortune favors those who move first",
    offerSummary:
      "Emotional signals like Courage connect brands with moments of grit, ambition, and integrity without interrupting the reader's focus or hiding behind gimmicks.",
    offerCta: "Read Courage Dispatches",
    offerTerms: "Zero tracking scripts. Verified brand alignment directly in the prose.",
    offerUrlLabel: "signal-studio.example/courage",
    tileBgFrom: "#5B1222",
    tileBgTo: "#7F1D32",
    tileText: "#FDF8F6",
    tileBorder: "rgba(253, 248, 246, 0.28)",
    accentColor: "#7F1D32",
  },
  {
    id: "hope",
    adWord: "HOPE",
    name: "Hope",
    tagline: "Optimism that keeps communities building tomorrow",
    category: "Optimism & Renewal",
    valueProp:
      "Compact, luminous, and unforgettable on any screen—four letters carry the full weight of every new chapter, recovery, and fresh beginning.",
    offerHeadline: "A brighter horizon builds stronger momentum",
    offerSummary:
      "Hope sits cleanly inside four concise lines—showing how even brief emotional words deliver unmistakable recognition and warmth without cluttering the page.",
    offerCta: "Discover Hope Campaigns",
    offerTerms: "Full article meaning and dates remain 100% untouched below the woven block.",
    offerUrlLabel: "signal-studio.example/hope",
    tileBgFrom: "#0D2B22",
    tileBgTo: "#143D30",
    tileText: "#F2E2B8",
    tileBorder: "rgba(242, 226, 184, 0.28)",
    accentColor: "#143D30",
  },
  {
    id: "belong",
    adWord: "BELONG",
    name: "Belong",
    tagline: "Home is the feeling of being truly welcomed",
    category: "Community & Home",
    valueProp:
      "The most shared commercials in history remind us we are never alone—selling warmth, family, and a place at the table rather than features on a spec sheet.",
    offerHeadline: "Everyone deserves a place that feels like home",
    offerSummary:
      "Belong connects hospitality, travel, and civic initiatives with attentive readers through understated typography rooted in human warmth.",
    offerCta: "Explore Belong Stories",
    offerTerms: "Cookie-free contextual click attribution—respecting reader privacy.",
    offerUrlLabel: "signal-studio.example/belong",
    tileBgFrom: "#3D2618",
    tileBgTo: "#593823",
    tileText: "#FAF3E6",
    tileBorder: "rgba(250, 243, 230, 0.28)",
    accentColor: "#8A5A3C",
  },
  {
    id: "dream-big",
    adWord: "DREAM BIG",
    name: "Dream Big",
    tagline: "Aspiration scaled across multi-word phrase breaks",
    category: "Ambition & Vision",
    valueProp:
      "Two electric words woven with a clear natural break—demonstrating how bold multi-word emotional anthems live effortlessly inside journalism, AI chat, and social posts.",
    offerHeadline: "Build something worthy of the next decade",
    offerSummary:
      "Dream Big showcases how phrase-length campaigns unlock millions of unique emotional slots while preserving every fact, date, and number verbatim.",
    offerCta: "See Dream Big Brief",
    offerTerms: "Identical full content on mobile, tablet, and desktop.",
    offerUrlLabel: "signal-studio.example/dream-big",
    tileBgFrom: "#1E1B4B",
    tileBgTo: "#312E81",
    tileText: "#FDE68A",
    tileBorder: "rgba(253, 230, 138, 0.3)",
    accentColor: "#4338CA",
  },
  {
    id: "fearless",
    adWord: "FEARLESS",
    name: "Fearless",
    tagline: "Unshakeable clarity when the stakes run high",
    category: "Confidence & Craft",
    valueProp:
      "From creators launching independent studios to athletes stepping onto the global stage, Fearless captures bold energy in a single unmistakable vertical spine.",
    offerHeadline: "Step into every room with quiet conviction",
    offerSummary:
      "High-contrast editorial tiles carry the confidence of a major broadcast spot straight inside everyday reading without a single pop-up.",
    offerCta: "Open Fearless Spotlight",
    offerTerms: "Pure typographic placement—immune to script-based ad blockers.",
    offerUrlLabel: "signal-studio.example/fearless",
    tileBgFrom: "#111111",
    tileBgTo: "#26231F",
    tileText: "#F5C96B",
    tileBorder: "rgba(245, 201, 107, 0.36)",
    accentColor: "#B8892E",
  },
  {
    id: "pure-joy",
    adWord: "PURE JOY",
    name: "Pure Joy",
    tagline: "Celebration woven quietly into everyday stories",
    category: "Delight & Celebration",
    valueProp:
      "Laughter, reunions, and shared milestones remain the highest-recall themes in advertising—bringing effortless warmth to every reader interaction.",
    offerHeadline: "Moments worth remembering long after the scroll",
    offerSummary:
      "Pure Joy illustrates how two joyful words separate cleanly across the margin while keeping every reporting detail accurate and intact.",
    offerCta: "Explore Pure Joy Moments",
    offerTerms: "Served fast in real time with deterministic fact verification.",
    offerUrlLabel: "signal-studio.example/pure-joy",
    tileBgFrom: "#4A1536",
    tileBgTo: "#6B214F",
    tileText: "#FCE7F3",
    tileBorder: "rgba(252, 231, 243, 0.3)",
    accentColor: "#9D174D",
  },
  {
    id: "kindness",
    adWord: "KINDNESS",
    name: "Kindness",
    tagline: "Humanity that turns readers into lifelong advocates",
    category: "Empathy & Trust",
    valueProp:
      "The ads people replay and share with friends celebrate decency and generosity—words that strengthen both the publisher's reputation and the sponsor's goodwill.",
    offerHeadline: "Quiet generosity leaves the loudest impression",
    offerSummary:
      "Kindness demonstrates how ethical advertising aligns naturally with thoughtful journalism, earning goodwill instead of triggering ad fatigue.",
    offerCta: "Read Kindness Initiatives",
    offerTerms: "Designed to fund free journalism while honoring reader calm.",
    offerUrlLabel: "signal-studio.example/kindness",
    tileBgFrom: "#113A3E",
    tileBgTo: "#185359",
    tileText: "#E6FAF7",
    tileBorder: "rgba(230, 250, 247, 0.28)",
    accentColor: "#0F766E",
  },
  {
    id: "freedom",
    adWord: "FREEDOM",
    name: "Freedom",
    tagline: "Open roads, clear choices, independent spirit",
    category: "Independence & Discovery",
    valueProp:
      "Whether inspiring travel, creative independence, or financial peace of mind, Freedom taps into humanity's most timeless aspiration in seven crisp letters.",
    offerHeadline: "Chart your own course with clarity and calm",
    offerSummary:
      "See how an aspirational emotion seamlessly frames business, lifestyle, and creator reporting—selling possibility instead of clutter.",
    offerCta: "Explore Freedom Stories",
    offerTerms: "Zero pop-ups, zero layout shift, zero wasted screen space.",
    offerUrlLabel: "signal-studio.example/freedom",
    tileBgFrom: "#1E293B",
    tileBgTo: "#334155",
    tileText: "#E2E8F0",
    tileBorder: "rgba(226, 232, 240, 0.3)",
    accentColor: "#475569",
  },
  {
    id: "together",
    adWord: "TOGETHER",
    name: "Together",
    tagline: "Shared purpose builds things no one creates alone",
    category: "Unity & Connection",
    valueProp:
      "Championship teams, thriving towns, and global movements all share one timeless message—bringing people together creates memories no banner can buy.",
    offerHeadline: "Stronger ideas happen when people unite",
    offerSummary:
      "Together weaves effortlessly across full articles and social threads, uniting sponsor intent and editorial integrity in one balanced margin.",
    offerCta: "Discover Together Stories",
    offerTerms: "Verified emotional signal preserved identically across every device.",
    offerUrlLabel: "signal-studio.example/together",
    tileBgFrom: "#6B2A14",
    tileBgTo: "#8C3A1E",
    tileText: "#FDF4E7",
    tileBorder: "rgba(253, 244, 231, 0.28)",
    accentColor: "#B45309",
  },
];

export function buildCustomBrandPalette(
  rawAdWord: string,
  customName?: string,
  customValueProp?: string
): BrandPalette {
  const displayPhrase = normalizeAdPhrase(rawAdWord) || "BELIEVE";
  const slug = displayPhrase.toLowerCase().replace(/\s+/g, "-");
  const readableName =
    customName?.trim() ||
    displayPhrase
      .split(" ")
      .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
      .join(" ");

  return {
    id: `custom-${slug}`,
    adWord: displayPhrase,
    name: readableName,
    tagline: "Custom campaign phrase woven live",
    category: "Custom Acrostic Brief",
    valueProp:
      customValueProp?.trim() ||
      `${readableName} highlights high-trust, practical value relevant to thoughtful readers without disrupting the underlying reporting.`,
    offerHeadline: `Discover how ${readableName} connects with this story`,
    offerSummary:
      customValueProp?.trim() ||
      `This contextual placement was woven in real time to integrate "${displayPhrase}" along the initial letters while preserving every fact, date, and sentence meaning.`,
    offerCta: `Explore ${readableName}`,
    offerTerms: "Custom phrase preview served fast with identical content across desktop and mobile.",
    offerUrlLabel: `${slug}.example/acrostic`,
    tileBgFrom: "#3B0D18",
    tileBgTo: "#521423",
    tileText: "#FDF8F6",
    tileBorder: "rgba(253, 248, 246, 0.26)",
    accentColor: "#7F1D32",
    isCustom: true,
  };
}

export const CANONICAL_ARTICLE = {
  section: "Global Economy & Enterprise",
  issueMeta: "Special Report · Vol. XIV · January 2027",
  headline:
    "Small businesses are rebuilding around a more intentional kind of growth",
  deck: "After a decade defined by rapid expansion, independent founders across Europe and North America are prioritizing balance-sheet durability, repeat clientele, and quieter operational leverage.",
  byline: "By Eleanor Finch & Thomas Hale",
  location: "London & San Francisco",
  readTime: "4 min read",
  // 10 immutable canonical dense executive summary lines paired 1-to-1 with paragraphs
  denseSummary: [
    "Independent workshops now favor sturdy, slower economics.",
    "Standards from 1914 still guide durable, repairable goods.",
    "Operating margins matter more than raw top-line speed.",
    "Monday 08:30 cash reviews anchor lean twelve-person teams.",
    "Lending shifts in 2024 rewarded firms funded by profit.",
    "Repeat buyers now generate 65% of annual workshop revenue.",
    "Predictable schedules halved skilled staff turnover.",
    "Local suppliers deliver steady batches every Friday.",
    "Durable businesses keep apprenticeships and towns strong.",
    "Independent publishers need calm, respectful funding too.",
  ],
  // 10 canonical ordered paragraphs (20 total sentences) — supports single words AND multi-word phrases!
  paragraphs: [
    "Independent workshop owners across London, Portland, and Lyon are quietly rewriting how ambition is measured. After years of chasing rapid headcount expansion, founders are rebuilding around slower, sturdier economics.",
    "1914 saw the earliest European trade guilds formalize standards for durable, repairable goods. Modern family firms cite that century-old blueprint as proof that patient stewardship outlasts frantic hype.",
    "Operating margins and cash reserves now carry greater prestige in boardrooms than raw top-line velocity. Studios report trimming redundant software tiers to preserve capital for product quality.",
    "Monday mornings at many neighborhood workshops begin by 08:30 with a brief cashflow and supplier review. Twelve-person teams handle forecasting and logistics that once demanded regional offices.",
    "2024 marked a decisive turning point in lending costs across both Atlantic markets. Businesses funded by retained profit weathered those rate shifts without laying off skilled staff.",
    "Repeat patrons now account for 65% of annual revenue at the strongest specialty makers surveyed. Shoppers increasingly reward transparent pricing, clear warranties, and zero aggressive clutter.",
    "Craftspeople say predictable schedules have halved turnover compared with five years ago. Experienced makers stay longer when leadership protects workshop focus instead of chasing quarterly spikes.",
    "Suppliers have adjusted too, offering smaller batch runs and steadier delivery windows every Friday. Tighter local loops cut freight waste while keeping shelf availability dependable.",
    "Economists note that this shift strengthens civic resilience far beyond balance sheets. Firms anchored in operating profit keep apprenticeships funded and storefronts active across changing cycles.",
    "Independent publishers face a parallel lesson as reading habits move toward direct answers. Sustainable funding must respect the reader's attention and preserve every essential fact intact.",
  ],
  get context(): string {
    return this.paragraphs.join("\n");
  },
};

export const SUGGESTED_CHAT_PROMPTS = [
  "How should a 12-person studio manage rising software and supply costs?",
  "Why are independent publishers losing revenue to zero-click summaries?",
  "What practical habits help a business move from fast growth to steady profit?",
  "How can a small team keep loyal customers without heavy discounting?",
];

export const SOCIAL_THREADS: SocialThreadSeed[] = [
  {
    id: "thread-clara",
    authorName: "Clara Vance",
    handle: "@claravance",
    role: "Economics Columnist",
    timestamp: "2h",
    topic: "Publishing & AI Economics",
    avatarKey: "clara",
    voiceNote: "Crisp, analytical, plain-English financial columnist voice. Keep every fact exact.",
    canonicalPost: [
      "2003 proved the open web could fund free journalism through intent-aligned revenue.",
      "A specialist publication in Lisbon could earn a living without erecting a paywall.",
      "By 2027, zero-click summaries disrupted that bargain overnight.",
      "Independent newsrooms still require predictable income every Monday through Sunday.",
      "Readers reject pop-ups and flashing banners that interrupt a thoughtful argument.",
      "Graceful typography placed inside the prose respects everyone's attention equally.",
      "Marketers gain higher recall when a message sits calmly beside relevant ideas.",
      "No essential date, statistic, or nuance ever disappears to fit a layout.",
      "Sustainable publishing protects free knowledge for the next generation online.",
    ].join(" "),
    likes: 1842,
    replies: 146,
    reposts: 412,
  },
  {
    id: "thread-marcus",
    authorName: "Marcus Sterling",
    handle: "@msterling",
    role: "Partner, Alder Press Ventures",
    timestamp: "5h",
    topic: "Founder Discipline",
    avatarKey: "marcus",
    voiceNote: "Measured, grounded investor who values profitability and enduring craft over noise.",
    canonicalPost: [
      "1998 was the last time small founders spoke this plainly about unit economics.",
      "Every resilient team I backed in 2026 trimmed bloated software spend first.",
      "Honest pricing rooted in genuine craftsmanship keeps repeat buyers coming back.",
      "Direct calls with the best fifty customers every Friday catch friction early.",
      "Healthy cash reserves let leaders invest calmly while rivals scramble for debt.",
      "Overstaffing during quiet quarters creates pressure no product tweak can fix.",
      "Twelve focused people routinely out-ship bloated teams chasing vanity targets.",
      "Long-term reputation compounds far faster than aggressive seasonal promotions.",
      "Calm operators consistently outlast louder competitors when capital grows tight.",
    ].join(" "),
    likes: 2390,
    replies: 198,
    reposts: 534,
  },
  {
    id: "thread-elena",
    authorName: "Elena Rostova",
    handle: "@elenarostova",
    role: "Product Strategy & Essayist",
    timestamp: "9h",
    topic: "Interface Design & UX",
    avatarKey: "elena",
    voiceNote: "Clear, forward-looking product thinker focused on humane interfaces and reader trust.",
    canonicalPost: [
      "Readers never hated sponsorship; they hated abrupt interruption at 09:00 online.",
      "Auto-playing video and cookie walls steadily wore down trust across the web.",
      "Clear book-grade typography makes every social network calmer and easier to scan.",
      "Speed matters just as much as taste when pages load on mobile connections.",
      "Contextually matched keywords feel thoughtful rather than loud or intrusive.",
      "Structural clarity keeps every fact, date, and nuance completely untouched.",
      "Advertisers reach attentive audiences without paying for wasted banner impressions.",
      "Independent creators keep full ownership of their voice on every single post.",
      "Quiet design earns lasting attention far longer than flashing boxes ever could.",
    ].join(" "),
    likes: 3128,
    replies: 274,
    reposts: 689,
  },
];
