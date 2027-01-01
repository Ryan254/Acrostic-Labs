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
    id: "discounts",
    adWord: "DISCOUNTS",
    name: "Everyday Discounts",
    tagline: "Smart savings for independent teams and shoppers",
    category: "Retail & Commerce",
    valueProp:
      "Transparent seasonal savings, wholesale supply pricing, and member discounts that help households and small businesses stretch operating budgets without hidden fees.",
    offerHeadline: "Lock in practical savings across everyday essentials",
    offerSummary:
      "Compare verified discounts on workspace supplies, shipping rates, and seasonal equipment—built for operators who measure every purchase against long-term durability.",
    offerCta: "Browse Verified Discounts",
    offerTerms: "Updated weekly with transparent unit pricing and zero auto-renewing trial traps.",
    offerUrlLabel: "savings-directory.example/discounts",
    tileBgFrom: "#0F1E36",
    tileBgTo: "#172B4D",
    tileText: "#F5D78E",
    tileBorder: "rgba(245, 215, 142, 0.28)",
    accentColor: "#B38A3E",
  },
  {
    id: "shop-and-save",
    adWord: "SHOP AND SAVE",
    name: "Shop & Save Seasonal",
    tagline: "Multi-word phrase campaign woven with natural word breaks",
    category: "Seasonal Retail Phrase",
    valueProp:
      "Longer multi-word phrase campaigns unlock virtually unlimited advertiser slots—demonstrating how 'SHOP AND SAVE' flows across full-length articles and social posts with crisp readability.",
    offerHeadline: "Shop thoughtful essentials and save across the season",
    offerSummary:
      "Phrase-length Acrostic campaigns let brands move past crowded single keywords and align complete value messages seamlessly alongside journalism.",
    offerCta: "Explore Seasonal Offers",
    offerTerms: "Zero banner clutter. Full reporting stays unchanged across desktop and mobile.",
    offerUrlLabel: "seasonal-guide.example/shop-and-save",
    tileBgFrom: "#1E293B",
    tileBgTo: "#334155",
    tileText: "#FDE68A",
    tileBorder: "rgba(253, 230, 138, 0.3)",
    accentColor: "#475569",
  },
  {
    id: "watches",
    adWord: "WATCHES",
    name: "Fine Watches",
    tagline: "Mechanical permanence crafted for daily wear",
    category: "Timepieces & Craft",
    valueProp:
      "Serviceable mechanical watches, clear warranty terms, and enduring field-tested design for readers who prefer repairable instruments over disposable electronics.",
    offerHeadline: "Timepieces engineered to be serviced, not replaced",
    offerSummary:
      "Explore curated mechanical and solar watches built with sapphire crystals, replaceable leather straps, and multi-decade serviceability from independent watchmakers.",
    offerCta: "Explore Fine Watches",
    offerTerms: "Includes five-year movement coverage and transparent overhaul pricing.",
    offerUrlLabel: "horology-guide.example/watches",
    tileBgFrom: "#0D2B22",
    tileBgTo: "#143D30",
    tileText: "#FAF6EE",
    tileBorder: "rgba(250, 246, 238, 0.24)",
    accentColor: "#143D30",
  },
  {
    id: "shoes",
    adWord: "SHOES",
    name: "Everyday Shoes",
    tagline: "Durable, resoleable footwear built for long days",
    category: "Footwear & Apparel",
    valueProp:
      "Supportive leather and knit shoes crafted with replaceable soles, natural materials, and honest sizing for people who spend long hours on their feet in workshops and cities.",
    offerHeadline: "Footwear designed to outlast a dozen seasons",
    offerSummary:
      "Independent cobblers and footwear workshops highlight everyday shoes constructed with stitched welts, breathable linings, and free minor sole restoration.",
    offerCta: "Discover Everyday Shoes",
    offerTerms: "Free size exchanges within 30 days and repair guides included with every pair.",
    offerUrlLabel: "workshop-goods.example/shoes",
    tileBgFrom: "#111827",
    tileBgTo: "#1F2937",
    tileText: "#D1FAE5",
    tileBorder: "rgba(234, 179, 8, 0.35)",
    accentColor: "#047857",
  },
];

export function buildCustomBrandPalette(
  rawAdWord: string,
  customName?: string,
  customValueProp?: string
): BrandPalette {
  const displayPhrase = normalizeAdPhrase(rawAdWord) || "SAVINGS";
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
