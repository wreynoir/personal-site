'use client';

/**
 * Photo-based character overlay layered on the room scene.
 *
 * Uses CSS filters to soften the photographic look and blend with the
 * painted illustration. The bottom of the image is clipped so the
 * desk remnant from the original photo doesn't show.
 *
 * Respects prefers-reduced-motion via CSS media query in globals.css.
 */

interface DeskCharacterProps {
  theme?: 'day' | 'night';
}

/** Position & size in the 1536×1024 design space (as percentages of scene wrapper) */
const POSITION = {
  left: '37%',
  top: '32%',
  width: '14%',
  height: '40%',
} as const;

export default function DeskCharacter({ theme = 'day' }: DeskCharacterProps) {
  const isNight = theme === 'night';

  return (
    <div
      className="character-idle pointer-events-none absolute overflow-hidden"
      style={{
        ...POSITION,
        /* Clip the bottom ~12% to hide desk remnant from the original photo */
        clipPath: 'inset(0 0 12% 0)',
      }}
    >
      <img
        src="/will-photo.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="h-full w-full object-contain object-bottom"
        style={{
          filter: isNight
            ? 'saturate(0.4) brightness(0.45) contrast(0.9) sepia(0.3)'
            : 'saturate(0.75) brightness(0.92) contrast(0.9) sepia(0.15)',
          opacity: isNight ? 0.7 : 0.88,
          transition: 'filter 700ms ease, opacity 700ms ease',
        }}
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = 'none';
        }}
      />
    </div>
  );
}
