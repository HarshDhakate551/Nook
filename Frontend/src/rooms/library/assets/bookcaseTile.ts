import { Container, Graphics, Text } from 'pixi.js';

export interface BookcaseOptions {
  label?: string;
  cellSize?: number;
  variantSeed?: number;
  doorStyle?: 'glass' | 'solid';
  showLabel?: boolean;
}

const SILHOUETTE_COLORS = [0x6c3a3a, 0x3d5a73, 0x496a4e, 0x7c6238, 0x5c3d6e];

/**
 * Builds an independent 2x3 cell (64x96 px) double-door library bookcase
 * with glass mullions, subtle book silhouettes, brass handles, and a genre plaque.
 */
export function createDoubleBookcase(
  x: number,
  y: number,
  options: BookcaseOptions = {},
): Container {
  const {
    label = 'FICTION',
    cellSize: s = 32,
    variantSeed = 0,
    doorStyle = 'glass',
    showLabel = true,
  } = options;

  const container = new Container();
  container.position.set(x, y);

  const gfx = new Graphics();
  const W = s * 2;
  const H = s * 3;
  const bw = Math.round(W * 0.9);
  const bx = Math.floor((W - bw) / 2);
  const by = 3;
  const bh = H - 6;

  const wood = 0x7a4c1e;
  const woodDk = 0x563210;
  const woodLt = 0x966230;
  const woodIn = 0x432208;
  const trim = 0xd4a030;

  const cornH = 9;
  const baseH = 7;
  const sideW = 4;
  const midW = 4;

  // Drop shadow on floor
  gfx.rect(bx + 2, by + bh, bw - 1, 4).fill({ color: 0x000000, alpha: 0.14 });
  gfx.rect(bx + bw, by + 3, 2, bh - 1).fill({ color: 0x000000, alpha: 0.14 });

  // Cabinet body, cornice & plinth
  gfx.rect(bx, by, bw, bh).fill(wood);
  gfx.rect(bx - 2, by, bw + 4, cornH).fill(woodLt);
  gfx.rect(bx - 1, by + 2, bw + 2, 1).fill(trim);
  gfx.rect(bx - 1, by + bh - baseH, bw + 2, baseH).fill(woodDk);
  gfx.rect(bx - 1, by + bh - baseH, bw + 2, 1).fill(woodLt);

  // Double doors
  const doorTop = by + cornH + 2;
  const doorH = bh - cornH - baseH - 4;
  const doorW = Math.floor((bw - sideW * 2 - midW) / 2);
  const doors = [bx + sideW, bx + sideW + doorW + midW];

  doors.forEach((dx, dIdx) => {
    gfx.rect(dx, doorTop, doorW, doorH).fill(woodDk);
    const ix = dx + 3;
    const iy = doorTop + 3;
    const iw = doorW - 6;
    const ih = doorH - 6;

    if (doorStyle === 'glass') {
      gfx.rect(ix, iy, iw, ih).fill(woodIn);

      // Subtle book silhouettes behind glass
      const rows = 3;
      const rowH = ih / rows;
      for (let r = 0; r < rows; r++) {
        const sy = Math.round(iy + (r + 1) * rowH) - 2;
        gfx.rect(ix, sy, iw, 2).fill(woodDk);
        let cx = ix + 1;
        for (let b = 0; b < 5 && cx + 2 < ix + iw; b++) {
          const bkW = b % 2 === 0 ? 3 : 2;
          const bkH = Math.max(4, Math.floor(rowH * (0.5 + ((r + b + variantSeed) % 3) * 0.1)));
          const col = SILHOUETTE_COLORS[(r * 3 + b + dIdx + variantSeed) % SILHOUETTE_COLORS.length];
          gfx.rect(cx, sy - bkH, bkW, bkH).fill({ color: col, alpha: 0.65 });
          cx += bkW + 1;
        }
      }

      // Glass tint & reflection streak
      gfx.rect(ix, iy, iw, ih).fill({ color: 0xb8d8e8, alpha: 0.32 });
      gfx.rect(ix + 2, iy + 2, 2, 6).fill({ color: 0xffffff, alpha: 0.22 });

      // Mullions
      for (let r = 1; r < rows; r++) {
        const my = Math.round(iy + (ih / rows) * r);
        gfx.rect(ix, my - 1, iw, 2).fill(wood);
      }
      gfx.rect(ix + Math.floor(iw / 2), iy, 1, ih).fill(wood);
    } else {
      gfx.rect(ix, iy, iw, ih).fill(wood);
      const splitH = Math.floor((ih - 3) / 2);
      [iy, iy + splitH + 3].forEach((py) => {
        gfx.rect(ix + 1, py + 1, iw - 2, splitH - 2).fill(woodDk);
        gfx.rect(ix + 2, py + 3, iw - 4, splitH - 5).fill(wood);
      });
    }
  });

  // Center stile & brass handles
  const midX = bx + sideW + doorW;
  gfx.rect(midX, doorTop, midW, doorH).fill(woodLt);
  gfx.rect(midX - 2, doorTop + Math.floor(doorH * 0.48), 2, 6).fill(trim);
  gfx.rect(midX + midW, doorTop + Math.floor(doorH * 0.48), 2, 6).fill(trim);

  // Outer outline
  gfx.rect(bx - 0.5, by + 0.5, bw + 1, bh - 1).stroke({ width: 1, color: 0x341c06 });
  container.addChild(gfx);

  // Genre label plaque
  if (showLabel && label) {
    const cleanLabel = label.toUpperCase();
    const pqW = Math.min(bw - 8, Math.max(30, cleanLabel.length * 5 + 8));
    const pqX = bx + Math.floor((bw - pqW) / 2);
    const pqY = by + 1;

    const plaque = new Graphics()
      .rect(pqX + 1, pqY + 1, pqW, 11)
      .fill({ color: 0x000000, alpha: 0.3 })
      .rect(pqX, pqY, pqW, 11)
      .fill(0xf5ecd8)
      .stroke({ width: 1, color: trim });

    const text = new Text({
      text: cleanLabel,
      resolution: 4,
      style: {
        fontFamily: 'monospace',
        fontSize: 7,
        fontWeight: 'bold',
        fill: 0x2b1a0e,
      },
    });
    text.anchor.set(0.5);
    text.position.set(pqX + pqW / 2, pqY + 5.5);

    container.addChild(plaque, text);
  }

  return container;
}
