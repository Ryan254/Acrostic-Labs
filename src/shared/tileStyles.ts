import type { CSSProperties } from "react";
import type { BrandPalette } from "./types.ts";

export interface TileFontOption {
  id: string;
  name: string;
  note: string;
  fontFamily: string;
  fontWeight: number;
  letterScale: number;
  tracking?: string;
}

export interface TileFinishOption {
  id: string;
  name: string;
  note: string;
  mode: "brand" | "solid" | "frosted-glass" | "clear-glass";
  bgFrom?: string;
  bgTo?: string;
  text?: string;
  border?: string;
  opacity?: number;
  blurPx?: number;
  frame?: "hairline" | "double" | "none";
}

export interface TileStyleConfig {
  fontId: string;
  finishId: string;
  /** 0 (pure transparent) to 100 (solid) */
  opacity: number;
  frame: "hairline" | "double" | "none";
  /** Optional custom overrides when user uses color pickers */
  customBgHex: string | null;
  customTextHex: string | null;
  blurGlass: boolean;
  /** Uniform letter size scale percentage inside every tile (safe readability bounds) */
  letterSize: number;
  /** Letter vertical height fill: 100 (natural) to 200 (matches full box/paragraph height) */
  letterHeight: number;
  /** Optional contextual emoji tile(s) after the last letter of the acrostic */
  showEmoji: boolean;
  emojiMode: "single" | "all";
  emojiMotion: "still" | "animated";
}

export const TILE_LETTER_SIZE_MIN = 80;
export const TILE_LETTER_SIZE_MAX = 125;
export const TILE_LETTER_SIZE_DEFAULT = 105;

export const TILE_LETTER_HEIGHT_MIN = 100;
export const TILE_LETTER_HEIGHT_MAX = 200;
export const TILE_LETTER_HEIGHT_DEFAULT = 100;

export const TILE_FONTS: TileFontOption[] = [
  {
    id: "fraunces",
    name: "Fraunces",
    note: "Broadsheet Soft Serif",
    fontFamily: '"Fraunces", Georgia, serif',
    fontWeight: 800,
    letterScale: 1,
  },
  {
    id: "cormorant",
    name: "Cormorant Garamond",
    note: "Renaissance Book Roman",
    fontFamily: '"Cormorant Garamond", Georgia, serif',
    fontWeight: 700,
    letterScale: 1.12,
  },
  {
    id: "cinzel",
    name: "Cinzel",
    note: "Imperial Carved Capitals",
    fontFamily: '"Cinzel", Georgia, serif',
    fontWeight: 700,
    letterScale: 0.86,
  },
  {
    id: "bodoni",
    name: "Bodoni Moda",
    note: "High-Contrast Didone",
    fontFamily: '"Bodoni Moda", Georgia, serif',
    fontWeight: 800,
    letterScale: 0.92,
  },
  {
    id: "playfair",
    name: "Playfair Display",
    note: "Parisian Fine Press",
    fontFamily: '"Playfair Display", Georgia, serif',
    fontWeight: 800,
    letterScale: 0.9,
  },
  {
    id: "blackletter",
    name: "Unifraktur",
    note: "Illuminated Manuscript",
    fontFamily: '"UnifrakturMaguntia", "Fraunces", serif',
    fontWeight: 400,
    letterScale: 1,
  },
  {
    id: "syne",
    name: "Syne",
    note: "Architectural Modernist",
    fontFamily: '"Syne", "Plus Jakarta Sans", sans-serif',
    fontWeight: 800,
    letterScale: 0.68,
  },
];

export const TILE_FINISHES: TileFinishOption[] = [
  {
    id: "brand",
    name: "Brand Signature",
    note: "Active campaign palette",
    mode: "brand",
    opacity: 100,
    blurPx: 0,
    frame: "hairline",
  },
  {
    id: "frosted-glass",
    name: "Frosted Glass",
    note: "Luminous translucent ice",
    mode: "frosted-glass",
    bgFrom: "#FFFFFF",
    bgTo: "#F4EFE6",
    text: "#1A1916",
    border: "rgba(26, 25, 22, 0.22)",
    opacity: 42,
    blurPx: 10,
    frame: "hairline",
  },
  {
    id: "clear-glass",
    name: "Clear Transparent",
    note: "Pure ink on open paper",
    mode: "clear-glass",
    bgFrom: "#FAF7F0",
    bgTo: "#FAF7F0",
    text: "#0F1E36",
    border: "rgba(15, 30, 54, 0.28)",
    opacity: 0,
    blurPx: 0,
    frame: "double",
  },
  {
    id: "gilded-obsidian",
    name: "Gilded Obsidian",
    note: "Lacquer black & gold",
    mode: "solid",
    bgFrom: "#0D0D0C",
    bgTo: "#23211E",
    text: "#F3D38C",
    border: "rgba(243, 211, 140, 0.36)",
    opacity: 100,
    blurPx: 0,
    frame: "double",
  },
  {
    id: "vermilion",
    name: "Archival Vermilion",
    note: "Rubricated manuscript red",
    mode: "solid",
    bgFrom: "#741A1A",
    bgTo: "#942424",
    text: "#FCF8F0",
    border: "rgba(252, 248, 240, 0.3)",
    opacity: 100,
    blurPx: 0,
    frame: "hairline",
  },
  {
    id: "royal-lapis",
    name: "Royal Lapis",
    note: "Ultramarine mineral ink",
    mode: "solid",
    bgFrom: "#152552",
    bgTo: "#1E3A8A",
    text: "#F8F6F0",
    border: "rgba(248, 246, 240, 0.28)",
    opacity: 100,
    blurPx: 0,
    frame: "hairline",
  },
  {
    id: "warm-parchment",
    name: "Warm Parchment",
    note: "Letterpress cotton deboss",
    mode: "solid",
    bgFrom: "#EFE8D9",
    bgTo: "#E2D8C3",
    text: "#1A1916",
    border: "rgba(26, 25, 22, 0.24)",
    opacity: 100,
    blurPx: 0,
    frame: "double",
  },
];

export const DEFAULT_TILE_STYLE: TileStyleConfig = {
  fontId: "fraunces",
  finishId: "brand",
  opacity: 100,
  frame: "hairline",
  customBgHex: null,
  customTextHex: null,
  blurGlass: false,
  letterSize: TILE_LETTER_SIZE_DEFAULT,
  letterHeight: TILE_LETTER_HEIGHT_DEFAULT,
  showEmoji: false,
  emojiMode: "single",
  emojiMotion: "animated",
};

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  if (full.length !== 6) return hex;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha)).toFixed(2)})`;
}

function getRelativeLuminance(hex: string): number {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  if (full.length !== 6) return 0.1;
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const r = toLinear(parseInt(full.slice(0, 2), 16));
  const g = toLinear(parseInt(full.slice(2, 4), 16));
  const b = toLinear(parseInt(full.slice(4, 6), 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getTileFont(fontId: string): TileFontOption {
  return TILE_FONTS.find((f) => f.id === fontId) || TILE_FONTS[0];
}

export function getTileFinish(finishId: string): TileFinishOption {
  return TILE_FINISHES.find((f) => f.id === finishId) || TILE_FINISHES[0];
}

/**
 * Computes crisp CSS styling for any tile combination including translucent frosted glass,
 * pure transparent open book typography, engraved double borders, and custom user colors,
 * automatically protecting letter legibility on low-opacity backgrounds.
 */
export function computeTileVisualStyle(
  config: TileStyleConfig,
  brand: BrandPalette
): { style: CSSProperties; font: TileFontOption } {
  const font = getTileFont(config.fontId);
  const finish = getTileFinish(config.finishId);

  const bgFrom = config.customBgHex || (finish.mode === "brand" ? brand.tileBgFrom : finish.bgFrom || brand.tileBgFrom);
  const bgTo = config.customBgHex || (finish.mode === "brand" ? brand.tileBgTo : finish.bgTo || brand.tileBgTo);
  const alpha = Math.max(0, Math.min(1, config.opacity / 100));

  // Protect contrast automatically when a dark tile turns translucent over warm light paper (#FAF7F0)
  const rawTextColor =
    config.customTextHex ||
    (finish.mode === "brand" ? brand.tileText : finish.text || brand.tileText);
  const bgLum = getRelativeLuminance(bgFrom);
  const effectiveBgLum = bgLum * alpha + 0.94 * (1 - alpha);
  const textLum = getRelativeLuminance(rawTextColor);

  let finalTextColor = rawTextColor;
  if (!config.customTextHex) {
    if (effectiveBgLum > 0.56 && textLum > 0.45) {
      // Light/glass background with light text would vanish — switch smoothly to deep ink
      finalTextColor = "#142033";
    } else if (effectiveBgLum < 0.3 && textLum < 0.25) {
      finalTextColor = "#FAF6EE";
    }
  }

  const borderColor =
    alpha < 0.45
      ? "rgba(26, 25, 22, 0.24)"
      : finish.mode === "brand"
      ? brand.tileBorder
      : finish.border || "rgba(26, 25, 22, 0.22)";

  let boxShadow: string | undefined;
  if (config.frame === "hairline") {
    boxShadow =
      config.blurGlass && alpha > 0.05 && alpha < 0.85
        ? `inset 0 0 0 1px rgba(255, 255, 255, 0.65), 0 0 0 1px ${borderColor}, 0 2px 6px rgba(26, 25, 22, 0.08)`
        : `inset 0 0 0 1px ${borderColor}`;
  } else if (config.frame === "double") {
    boxShadow = `inset 0 0 0 1px ${borderColor}, inset 0 0 0 3px ${
      effectiveBgLum > 0.5 ? "rgba(250, 247, 240, 0.72)" : "rgba(15, 23, 42, 0.28)"
    }, inset 0 0 0 4px ${borderColor}`;
  } else if (config.blurGlass && alpha > 0.05) {
    boxShadow = "0 2px 8px rgba(26, 25, 22, 0.08)";
  }

  const background =
    alpha === 0
      ? "transparent"
      : `linear-gradient(160deg, ${hexToRgba(bgFrom, alpha)} 0%, ${hexToRgba(bgTo, alpha)} 100%)`;

  const useBlur = config.blurGlass || finish.mode === "frosted-glass";

  const style: CSSProperties = {
    background,
    color: finalTextColor,
    fontFamily: font.fontFamily,
    fontWeight: font.fontWeight,
    boxShadow,
    backdropFilter: useBlur && alpha < 0.96 ? "blur(10px) saturate(140%)" : undefined,
    WebkitBackdropFilter: useBlur && alpha < 0.96 ? "blur(10px) saturate(140%)" : undefined,
  };

  return { style, font };
}
