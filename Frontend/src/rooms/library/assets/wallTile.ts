import type { Graphics } from 'pixi.js';

export type WallSide =
  | 'north'
  | 'south'
  | 'west'
  | 'east'
  | 'corner-nw'
  | 'corner-ne'
  | 'corner-sw'
  | 'corner-se';

const WALL_CREAM = 0xf2ead8;
const WALL_PANEL = 0xe6dac2;
const WALL_HI = 0xfaf4e8;
const WOOD_MID = 0x6e4720;
const WOOD_DARK = 0x452a10;
const WOOD_LIGHT = 0x8f6232;
const TRIM_GOLD = 0xc99a42;

/**
 * Draws a directional library border wall tile (1x1 cell, default 32x32 px)
 * so north/south/east/west walls and corners connect seamlessly without
 * repeating horizontal stripes.
 */
export function drawWallTile(
  gfx: Graphics,
  x: number,
  y: number,
  s = 32,
  side: WallSide = 'north',
): void {
  if (side === 'north') {
    const wainH = Math.floor(s * 0.44);
    gfx.rect(x, y, s, s).fill(WALL_CREAM);
    // Top dark wood cap
    gfx.rect(x, y, s, 4).fill(WOOD_DARK);
    gfx.rect(x, y + 4, s, 2).fill(WOOD_MID);
    gfx.rect(x, y + 6, s, 1).fill(TRIM_GOLD);
    // Wainscoting along bottom of north wall
    gfx.rect(x, y + s - wainH, s, wainH).fill(WALL_PANEL);
    gfx.rect(x + 2, y + s - wainH + 3, s - 4, wainH - 5).fill(WALL_CREAM);
    gfx.rect(x + 2, y + s - wainH + 3, s - 4, 1).fill(WALL_HI);
    // Chair rail & baseboard
    gfx.rect(x, y + s - wainH, s, 2).fill(WOOD_MID);
    gfx.rect(x, y + s - wainH, s, 1).fill(WOOD_LIGHT);
    gfx.rect(x, y + s - 2, s, 2).fill(WOOD_DARK);
    return;
  }

  if (side === 'south') {
    gfx.rect(x, y, s, s).fill(WOOD_DARK);
    gfx.rect(x, y, s, 3).fill(WOOD_LIGHT);
    gfx.rect(x, y + 3, s, s - 7).fill(WOOD_MID);
    gfx.rect(x, y + 6, s, 1).fill({ color: TRIM_GOLD, alpha: 0.5 });
    return;
  }

  if (side === 'west') {
    gfx.rect(x, y, s, s).fill(WOOD_DARK);
    gfx.rect(x + 4, y, s - 7, s).fill(WOOD_MID);
    gfx.rect(x + s - 3, y, 3, s).fill(WOOD_LIGHT);
    gfx.rect(x + s - 4, y, 1, s).fill({ color: TRIM_GOLD, alpha: 0.45 });
    return;
  }

  if (side === 'east') {
    gfx.rect(x, y, s, s).fill(WOOD_DARK);
    gfx.rect(x + 3, y, s - 7, s).fill(WOOD_MID);
    gfx.rect(x, y, 3, s).fill(WOOD_LIGHT);
    gfx.rect(x + 3, y, 1, s).fill({ color: TRIM_GOLD, alpha: 0.45 });
    return;
  }

  // Corners (nw, ne, sw, se)
  gfx.rect(x, y, s, s).fill(WOOD_DARK);
  gfx.rect(x + 4, y + 4, s - 8, s - 8).fill(WOOD_MID);
  if (side === 'corner-nw') {
    gfx.rect(x + s - 3, y + 4, 3, s - 4).fill(WOOD_LIGHT);
    gfx.rect(x + 4, y + s - 3, s - 4, 3).fill(WOOD_LIGHT);
  } else if (side === 'corner-ne') {
    gfx.rect(x, y + 4, 3, s - 4).fill(WOOD_LIGHT);
    gfx.rect(x, y + s - 3, s - 4, 3).fill(WOOD_LIGHT);
  } else if (side === 'corner-sw') {
    gfx.rect(x + s - 3, y, 3, s - 4).fill(WOOD_LIGHT);
    gfx.rect(x + 4, y, s - 4, 3).fill(WOOD_LIGHT);
  } else {
    gfx.rect(x, y, 3, s - 4).fill(WOOD_LIGHT);
    gfx.rect(x, y, s - 4, 3).fill(WOOD_LIGHT);
  }
}
