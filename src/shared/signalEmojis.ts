export interface SignalEmojiItem {
  char: string;
  label: string;
  motion: "soar" | "sway" | "float" | "pulse";
}

const PRESET_SIGNAL_EMOJIS: Record<string, SignalEmojiItem[]> = {
  BELIEVE: [
    { char: "✨", label: "Sparkles", motion: "pulse" },
    { char: "🌟", label: "Glowing star", motion: "pulse" },
    { char: "🦅", label: "Eagle", motion: "soar" },
  ],
  COURAGE: [
    { char: "🦁", label: "Lion", motion: "pulse" },
    { char: "🔥", label: "Flame", motion: "pulse" },
    { char: "⚡", label: "Lightning", motion: "pulse" },
  ],
  HOPE: [
    { char: "🌅", label: "Sunrise", motion: "float" },
    { char: "🌱", label: "New growth", motion: "sway" },
    { char: "🕊️", label: "Dove", motion: "soar" },
  ],
  BELONG: [
    { char: "🏡", label: "Home", motion: "float" },
    { char: "🤝", label: "Connection", motion: "pulse" },
    { char: "💛", label: "Warmth", motion: "pulse" },
  ],
  "DREAM BIG": [
    { char: "🚀", label: "Rocket", motion: "soar" },
    { char: "🌌", label: "Galaxy", motion: "pulse" },
    { char: "⭐", label: "Star", motion: "pulse" },
  ],
  FEARLESS: [
    { char: "⚡", label: "Lightning", motion: "pulse" },
    { char: "🏔️", label: "Mountain peak", motion: "float" },
    { char: "🦅", label: "Eagle", motion: "soar" },
  ],
  "PURE JOY": [
    { char: "🎉", label: "Celebration", motion: "pulse" },
    { char: "☀️", label: "Sunshine", motion: "sway" },
    { char: "😄", label: "Smile", motion: "float" },
  ],
  KINDNESS: [
    { char: "❤️", label: "Heart", motion: "pulse" },
    { char: "🌻", label: "Sunflower", motion: "sway" },
    { char: "🤲", label: "Care", motion: "float" },
  ],
  FREEDOM: [
    { char: "🕊️", label: "Dove", motion: "soar" },
    { char: "🌍", label: "Open world", motion: "float" },
    { char: "🌊", label: "Ocean wave", motion: "sway" },
  ],
  TOGETHER: [
    { char: "🤝", label: "Unity", motion: "pulse" },
    { char: "🫂", label: "Togetherness", motion: "float" },
    { char: "✨", label: "Spark", motion: "pulse" },
  ],
};

interface KeywordRule {
  pattern: RegExp;
  emojis: SignalEmojiItem[];
}

const KEYWORD_EMOJI_RULES: KeywordRule[] = [
  {
    pattern: /\b(FLIGHT|FLIGHTS|FLY|FLYING|AIRLINE|AIRLINES|AIRCRAFT|PLANE|PLANES|JET|JETS|AVIATION|AIRPORT|SOAR)\b/,
    emojis: [
      { char: "✈️", label: "Aircraft", motion: "soar" },
      { char: "🚁", label: "Helicopter", motion: "float" },
      { char: "🧳", label: "Travel bag", motion: "float" },
    ],
  },
  {
    pattern: /\b(HOLIDAY|HOLIDAYS|VACATION|VACATIONS|GETAWAY|RESORT|TROPICAL|ISLAND|PARADISE|BEACH|SUMMER|SUNNY|PALM)\b/,
    emojis: [
      { char: "🌴", label: "Palm tree", motion: "sway" },
      { char: "☀️", label: "Sunshine", motion: "sway" },
      { char: "🏖️", label: "Beach", motion: "float" },
    ],
  },
  {
    pattern: /\b(TRAVEL|TRIP|JOURNEY|TOUR|TOURS|EXPLORE|ADVENTURE|ROAM|DESTINATIONS|WANDER)\b/,
    emojis: [
      { char: "✈️", label: "Airplane", motion: "soar" },
      { char: "🧭", label: "Compass", motion: "sway" },
      { char: "🌍", label: "World", motion: "float" },
    ],
  },
  {
    pattern: /\b(HELICOPTER|CHOPPER|HELI)\b/,
    emojis: [
      { char: "🚁", label: "Helicopter", motion: "float" },
      { char: "✈️", label: "Aircraft", motion: "soar" },
      { char: "☁️", label: "Cloud", motion: "float" },
    ],
  },
  {
    pattern: /\b(HOTEL|HOTELS|STAY|STAYS|HOME|HOMES|HOUSE|CABIN|LODGE|COZY|WELCOME)\b/,
    emojis: [
      { char: "🏡", label: "Home", motion: "float" },
      { char: "🛎️", label: "Hospitality", motion: "pulse" },
      { char: "🛏️", label: "Comfort stay", motion: "float" },
    ],
  },
  {
    pattern: /\b(COFFEE|CAFE|ESPRESSO|LATTE|TEA|BREW|ROAST|MORNING)\b/,
    emojis: [
      { char: "☕", label: "Coffee", motion: "float" },
      { char: "🌅", label: "Morning sun", motion: "float" },
      { char: "🥐", label: "Pastry", motion: "sway" },
    ],
  },
  {
    pattern: /\b(FOOD|EAT|DINING|DINE|PIZZA|BURGER|CHEF|TASTE|DELICIOUS|FEAST|COOK|RESTAURANT|MEAL)\b/,
    emojis: [
      { char: "🍽️", label: "Dining", motion: "pulse" },
      { char: "🍕", label: "Pizza", motion: "sway" },
      { char: "👨‍🍳", label: "Chef", motion: "float" },
    ],
  },
  {
    pattern: /\b(SHOP|SHOPPING|SAVE|SAVINGS|SALE|SALES|DEAL|DEALS|DISCOUNT|DISCOUNTS|BUY|OFFER|STORE|GIFT)\b/,
    emojis: [
      { char: "🛍️", label: "Shopping", motion: "sway" },
      { char: "🏷️", label: "Savings tag", motion: "pulse" },
      { char: "✨", label: "Sparkle", motion: "pulse" },
    ],
  },
  {
    pattern: /\b(DREAM|DREAMS|STAR|STARS|SKY|MOON|NIGHT|MAGIC|WISH|SHINE|RISE)\b/,
    emojis: [
      { char: "🌟", label: "Star", motion: "pulse" },
      { char: "🚀", label: "Rocket", motion: "soar" },
      { char: "✨", label: "Sparkles", motion: "pulse" },
    ],
  },
  {
    pattern: /\b(PEACE|CALM|SERENE|RELAX|ZEN|BREATHE|HAPPINESS|HAPPY|JOY|SMILE|LAUGH)\b/,
    emojis: [
      { char: "🕊️", label: "Peace dove", motion: "soar" },
      { char: "☀️", label: "Sunshine", motion: "sway" },
      { char: "😊", label: "Happiness", motion: "float" },
    ],
  },
  {
    pattern: /\b(LOVE|HEART|KIND|CARE|FAMILY|FRIEND|FRIENDS|TOGETHER|STRONGER|UNITED|UNITY)\b/,
    emojis: [
      { char: "❤️", label: "Heart", motion: "pulse" },
      { char: "🤝", label: "Together", motion: "pulse" },
      { char: "✨", label: "Warmth", motion: "pulse" },
    ],
  },
  {
    pattern: /\b(NEVER GIVE UP|STRONG|STRENGTH|POWER|WIN|WINNER|CHAMPION|VICTORY|GOAL|GOALS|SUCCESS|BOLD|BRAVE|COURAGE)\b/,
    emojis: [
      { char: "🏆", label: "Trophy", motion: "pulse" },
      { char: "🔥", label: "Fire", motion: "pulse" },
      { char: "💪", label: "Strength", motion: "float" },
    ],
  },
  {
    pattern: /\b(MUSIC|SONG|SOUND|BEAT|DANCE|CONCERT|AUDIO|RADIO|LISTEN)\b/,
    emojis: [
      { char: "🎵", label: "Music note", motion: "float" },
      { char: "🎧", label: "Headphones", motion: "pulse" },
      { char: "🎶", label: "Melody", motion: "sway" },
    ],
  },
  {
    pattern: /\b(CAR|CARS|DRIVE|DRIVING|ROAD|AUTO|SPEED|ELECTRIC|RACE|RIDE|MOTOR)\b/,
    emojis: [
      { char: "🚗", label: "Car", motion: "soar" },
      { char: "⚡", label: "Electric", motion: "pulse" },
      { char: "🛣️", label: "Open road", motion: "float" },
    ],
  },
  {
    pattern: /\b(NATURE|GREEN|EARTH|ECO|PLANET|FOREST|TREE|TREES|GARDEN|FLOWER|OCEAN|SEA|MOUNTAIN)\b/,
    emojis: [
      { char: "🌿", label: "Leaf", motion: "sway" },
      { char: "🌍", label: "Earth", motion: "float" },
      { char: "🌊", label: "Wave", motion: "sway" },
    ],
  },
  {
    pattern: /\b(PARTY|CELEBRATE|CELEBRATION|FESTIVAL|FUN|CHEERS|BIRTHDAY|NEW YEAR)\b/,
    emojis: [
      { char: "🎉", label: "Party", motion: "pulse" },
      { char: "🥂", label: "Cheers", motion: "sway" },
      { char: "✨", label: "Sparkles", motion: "pulse" },
    ],
  },
  {
    pattern: /\b(TECH|AI|FUTURE|DIGITAL|CODE|SMART|INNOVATE|INNOVATION|DATA|CYBER|SPACE)\b/,
    emojis: [
      { char: "🚀", label: "Rocket", motion: "soar" },
      { char: "💡", label: "Idea", motion: "pulse" },
      { char: "⚡", label: "Spark", motion: "pulse" },
    ],
  },
  {
    pattern: /\b(BOOK|BOOKS|READ|READING|LEARN|STUDY|STORY|STORIES|WRITE|NEWS|PRESS|CRAFT)\b/,
    emojis: [
      { char: "📖", label: "Open book", motion: "float" },
      { char: "✒️", label: "Fountain pen", motion: "sway" },
      { char: "✨", label: "Spark", motion: "pulse" },
    ],
  },
  {
    pattern: /\b(MONEY|CASH|BANK|FINANCE|INVEST|WEALTH|GOLD|PROFIT|PAY|CREDIT|GROWTH)\b/,
    emojis: [
      { char: "📈", label: "Growth", motion: "soar" },
      { char: "💎", label: "Value", motion: "pulse" },
      { char: "✨", label: "Shine", motion: "pulse" },
    ],
  },
  {
    pattern: /\b(FITNESS|FIT|GYM|RUN|RUNNING|SPORT|SPORTS|HEALTH|WELLNESS|YOGA|TRAIN)\b/,
    emojis: [
      { char: "🏃", label: "Running", motion: "soar" },
      { char: "⚡", label: "Energy", motion: "pulse" },
      { char: "🏅", label: "Medal", motion: "sway" },
    ],
  },
];

const FALLBACK_EMOJIS: SignalEmojiItem[] = [
  { char: "✨", label: "Sparkles", motion: "pulse" },
  { char: "🌟", label: "Star", motion: "pulse" },
  { char: "🎯", label: "Focus", motion: "float" },
];

/**
 * Returns 1 to 3 contextually matched emojis for any preset or custom acrostic phrase.
 * Multi-concept phrases (e.g., "HOLIDAY FLIGHTS") blend the top match from each concept
 * first so the reader sees e.g. ✈️ + 🌴 + 🚁 together.
 */
export function resolveSignalEmojis(
  phrase: string,
  mode: "single" | "all" = "single"
): SignalEmojiItem[] {
  const normalized = String(phrase || "")
    .toUpperCase()
    .replace(/[^A-Z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const preset = PRESET_SIGNAL_EMOJIS[normalized];
  if (preset) {
    return mode === "single" ? [preset[0]] : preset;
  }

  const matchedRules = KEYWORD_EMOJI_RULES.filter((rule) =>
    rule.pattern.test(normalized)
  );

  if (matchedRules.length === 0) {
    return mode === "single" ? [FALLBACK_EMOJIS[0]] : FALLBACK_EMOJIS;
  }

  // Round-robin pick across matched concepts so "HOLIDAY FLIGHTS" surfaces ✈️, 🌴, 🚁
  const picked: SignalEmojiItem[] = [];
  const seen = new Set<string>();
  const maxItems = mode === "single" ? 1 : 3;

  for (let pass = 0; pass < 3 && picked.length < maxItems; pass++) {
    for (const rule of matchedRules) {
      const candidate = rule.emojis[pass];
      if (candidate && !seen.has(candidate.char)) {
        seen.add(candidate.char);
        picked.push(candidate);
        if (picked.length >= maxItems) break;
      }
    }
  }

  return picked.length > 0 ? picked : [FALLBACK_EMOJIS[0]];
}

export function getEmojiMotionClass(
  motion: SignalEmojiItem["motion"],
  enabled: boolean
): string {
  if (!enabled) return "";
  switch (motion) {
    case "soar":
      return "emoji-anim-soar";
    case "sway":
      return "emoji-anim-sway";
    case "float":
      return "emoji-anim-float";
    case "pulse":
    default:
      return "emoji-anim-pulse";
  }
}
