import {
  computeTileVisualStyle,
  DEFAULT_TILE_STYLE,
  type TileStyleConfig,
} from "../shared/tileStyles.ts";
import type { AcrosticBlockItem, BrandPalette } from "../shared/types.ts";

interface AcrosticTileProps {
  letter: string;
  brand: BrandPalette;
  size: "dense" | "sentence" | "paragraph" | "chat" | "social";
  tileStyle?: TileStyleConfig;
  onClick?: (letter: string) => void;
}

export function AcrosticTile({
  letter,
  brand,
  size,
  tileStyle = DEFAULT_TILE_STYLE,
  onClick,
}: AcrosticTileProps) {
  const { style: baseStyle, font } = computeTileVisualStyle(tileStyle, brand);

  // `self-stretch` keeps consecutive letters of a word (e.g. S-H-O-P) physically joined
  // with zero blank white hole even if a sentence wraps onto 2 lines on narrow viewports.
  const sizeClass =
    size === "dense"
      ? "self-stretch w-[22px] md:w-[24px] min-h-[22px] md:min-h-[24px] text-[14.5px] md:text-[16px] leading-none rounded-[2px] mr-[2px]"
      : size === "sentence"
      ? "self-stretch w-[28px] md:w-[34px] min-h-[28px] md:min-h-[34px] text-[19px] md:text-[24px] leading-none rounded-[2px] mr-[2px]"
      : size === "paragraph"
      ? "self-stretch w-[40px] min-h-[48px] text-[34px] md:w-[70px] md:min-h-[68px] md:text-[60px] leading-[0.84] rounded-[2px] mr-[3px] md:mr-[4px] py-1"
      : size === "chat"
      ? "self-stretch w-[24px] md:w-[25px] min-h-[24px] md:min-h-[25px] text-[15.5px] md:text-[16.5px] leading-none rounded-[2px] mr-[2px]"
      : "self-stretch w-[24px] md:w-[25px] min-h-[24px] md:min-h-[25px] text-[16px] md:text-[16.5px] leading-none rounded-[2px] mr-[2px]";

  const scaledGlyph = (
    <span
      className="leading-none inline-block"
      style={
        font.letterScale !== 1
          ? { fontSize: `${font.letterScale}em` }
          : undefined
      }
    >
      {letter}
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={() => onClick(letter)}
        title={`View ${brand.name} — "${brand.adWord}"`}
        aria-label={`Open ${brand.name} advert (letter ${letter} of ${brand.adWord})`}
        style={baseStyle}
        className={`inline-flex items-center justify-center shrink-0 select-none cursor-pointer transition-all duration-150 hover:scale-[1.06] hover:brightness-110 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1916] ${sizeClass}`}
      >
        {scaledGlyph}
      </button>
    );
  }

  return (
    <span
      aria-hidden="true"
      style={baseStyle}
      className={`inline-flex items-center justify-center shrink-0 select-none transition-all duration-150 ${sizeClass}`}
    >
      {scaledGlyph}
    </span>
  );
}

interface AcrosticLineRowProps {
  item: AcrosticBlockItem;
  brand: BrandPalette;
  variant: "dense" | "sentence" | "chat" | "social";
  tileStyle?: TileStyleConfig;
  onTileClick?: (letter: string) => void;
}

export function AcrosticLineRow({
  item,
  brand,
  variant,
  tileStyle = DEFAULT_TILE_STYLE,
  onTileClick,
}: AcrosticLineRowProps) {
  // 6x Gestalt Proximity Ratio: 2px intra-word gap vs. 12px inter-word break
  const breakSpacing = item.phraseBreakBefore ? "mt-[12px]" : "";

  if (variant === "dense") {
    return (
      <div className={`flex items-stretch leading-[24px] md:leading-[26px] ${breakSpacing}`}>
        <AcrosticTile
          letter={item.letter}
          brand={brand}
          size="dense"
          tileStyle={tileStyle}
          onClick={onTileClick}
        />
        <p className="font-editorial text-[14.5px] md:text-[15.5px] text-[#1A1916] leading-snug min-w-0 break-words flex items-center py-[1px]">
          <span>
            <span className="font-medium tracking-[-0.01em]">{item.firstWordRest}</span>
            {item.bodyText ? ` ${item.bodyText}` : ""}
          </span>
        </p>
      </div>
    );
  }

  if (variant === "sentence") {
    return (
      <div className={`flex items-stretch leading-[1.42] ${breakSpacing}`}>
        <AcrosticTile
          letter={item.letter}
          brand={brand}
          size="sentence"
          tileStyle={tileStyle}
          onClick={onTileClick}
        />
        <p className="font-editorial text-[15.5px] md:text-[17.5px] text-[#1A1916] py-[2px] min-w-0 flex items-center">
          <span>
            <span className="font-medium tracking-[-0.01em]">{item.firstWordRest}</span>
            {item.bodyText ? ` ${item.bodyText}` : ""}
          </span>
        </p>
      </div>
    );
  }

  if (variant === "chat") {
    return (
      <div className={`flex items-stretch ${breakSpacing}`}>
        <AcrosticTile
          letter={item.letter}
          brand={brand}
          size="chat"
          tileStyle={tileStyle}
          onClick={onTileClick}
        />
        <p className="font-ui text-[14.5px] md:text-[15px] text-[#1A1916] leading-[1.48] py-[1px] min-w-0 flex items-center">
          <span>
            <span className="font-semibold tracking-[-0.01em]">{item.firstWordRest}</span>
            {item.bodyText ? ` ${item.bodyText}` : ""}
          </span>
        </p>
      </div>
    );
  }

  // social — self-stretch eliminates any vertical gap between letters like O -> P on wrapped lines
  return (
    <div className={`flex items-stretch ${breakSpacing}`}>
      <AcrosticTile
        letter={item.letter}
        brand={brand}
        size="social"
        tileStyle={tileStyle}
        onClick={onTileClick}
      />
      <p className="font-ui text-[14px] md:text-[14.5px] text-[#1A1916] leading-[1.48] py-[1px] min-w-0 flex items-center">
        <span>
          <span className="font-semibold tracking-[-0.01em]">{item.firstWordRest}</span>
          {item.bodyText ? ` ${item.bodyText}` : ""}
        </span>
      </p>
    </div>
  );
}
