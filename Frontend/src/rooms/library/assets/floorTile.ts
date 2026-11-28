import type { Graphics } from 'pixi.js';

export type FloorPattern = 'stone' | 'herring' | 'checker' | 'planks';
export type FloorPreset = 'travertine' | 'sage' | 'ash' | 'lavender';

export interface FloorPalette {
  cA: number;
  cB: number;
  cGrout: number;
  hi: number;
  pattern: FloorPattern;
}

/**
 * Color-theory-balanced floor palettes designed for strong figure-ground
 * separation against warm walnut furniture (#7A4C1E) and Nook purple (#AA3BFF).
 */
export const FLOOR_PRESETS: Record<FloorPreset, FloorPalette> = {
  travertine: {
    cA: 0xe6dcc8,
    cB: 0xddd1ba,
    cGrout: 0xbfb198,
    hi: 0xf4ecdc,
    pattern: 'stone',
  },
  sage: {
    cA: 0xd2dad0,
    cB: 0xc6cfc4,
    cGrout: 0xa5b0a2,
    hi: 0xe2e8e0,
    pattern: 'stone',
  },
  ash: {
    cA: 0xdfd0b8,
    cB: 0xd4c3a8,
    cGrout: 0xb5a082,
    hi: 0xede0cc,
    pattern: 'herring',
  },
  lavender: {
    cA: 0xe0dae8,
    cB: 0xd4cce0,
    cGrout: 0xb4a9c4,
    hi: 0xeee9f4,
    pattern: 'checker',
  },
};

/**
 * Draws a single seamless 32x32 library floor tile onto a PixiJS Graphics instance.
 */
export function drawFloorTile(
  gfx: Graphics,
  x: number,
  y: number,
  s = 32,
  preset: FloorPreset = 'travertine',
): void {
  const { cA, cB, cGrout, hi, pattern } = FLOOR_PRESETS[preset];
  gfx.rect(x, y, s, s).fill(cGrout);

  if (pattern === 'stone') {
    const h = s / 2;
    const q = h / 2;
    // Top row
    gfx.rect(x, y, h - 1, h - 1).fill(cA);
    gfx.rect(x + h, y, h - 1, h - 1).fill(cB);
    // Staggered bottom row
    gfx.rect(x, y + h, q - 1, h - 1).fill(cB);
    gfx.rect(x + q, y + h, h - 1, h - 1).fill(cA);
    gfx.rect(x + q + h, y + h, q - 1, h - 1).fill(cB);
    // Top bevel highlights
    gfx.rect(x, y, h - 1, 1).fill(hi);
    gfx.rect(x + h, y, h - 1, 1).fill(hi);
    gfx.rect(x, y + h, q - 1, 1).fill(hi);
    gfx.rect(x + q, y + h, h - 1, 1).fill(hi);
    gfx.rect(x + q + h, y + h, q - 1, 1).fill(hi);
  } else if (pattern === 'herring') {
    const ph = Math.max(4, Math.floor(s / 4));
    const bsz = ph * 2;
    for (let by = 0; by < s; by += bsz) {
      for (let bx = 0; bx < s; bx += bsz) {
        const even = (Math.floor(by / bsz) + Math.floor(bx / bsz)) % 2 === 0;
        for (let i = 0; i < 2; i++) {
          if (even) {
            gfx.rect(x + bx + i * ph, y + by, ph - 1, ph - 1).fill(cA);
            gfx.rect(x + bx + i * ph, y + by, ph - 1, 1).fill(hi);
          } else {
            gfx.rect(x + bx, y + by + i * ph, ph - 1, ph - 1).fill(cB);
            gfx.rect(x + bx, y + by + i * ph, 1, ph - 1).fill(hi);
          }
        }
      }
    }
  } else if (pattern === 'checker') {
    const h = s / 2;
    gfx.rect(x, y, h - 1, h - 1).fill(cA);
    gfx.rect(x + h, y, h - 1, h - 1).fill(cB);
    gfx.rect(x, y + h, h - 1, h - 1).fill(cB);
    gfx.rect(x + h, y + h, h - 1, h - 1).fill(cA);
    gfx.rect(x, y, h - 1, 1).fill(hi);
    gfx.rect(x + h, y, h - 1, 1).fill(hi);
    gfx.rect(x, y + h, h - 1, 1).fill(hi);
    gfx.rect(x + h, y + h, h - 1, 1).fill(hi);
  } else {
    const ph = s / 4;
    for (let r = 0; r < 4; r++) {
      const py = y + r * ph;
      gfx.rect(x, py, s, ph - 1).fill(r % 2 === 0 ? cA : cB);
      gfx.rect(x, py, s, 1).fill(hi);
      const seamX = (r % 2) * (s / 2);
      gfx.rect(x + seamX, py, 1, ph - 1).fill(cGrout);
    }
  }
}
