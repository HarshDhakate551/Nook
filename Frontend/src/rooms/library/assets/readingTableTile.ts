import type { Graphics } from 'pixi.js';

/**
 * Draws a horizontal 5x1 cell (160x32 px) 6-person reading table with
 * full-sized armchairs (3 along top, 3 along bottom), 6 open books, and 2 wax candle bodies.
 */
export function drawReadingTable(
  gfx: Graphics,
  x: number,
  y: number,
  s = 32,
  cellsWide = 5,
): void {
  const th = Math.floor(s * 0.82);
  const padY = Math.floor((s - th) / 2);
  const tx = x + 3;
  const ty = y + padY;
  const tw = s * cellsWide - 6;

  const topCol = 0x7a4c1e;
  const sideCol = 0x4e2e0a;
  const legCol = 0x432208;
  const outlineCol = 0x341c06;

  // 6 Full-sized Armchairs (3 along top, 3 along bottom)
  const cw = Math.floor(s * 0.52); // ~16px wide per seat
  const ch = Math.floor(s * 0.4);  // ~12px deep
  const gap = 2;
  const frameCol = 0x5a3010;
  const frameHi = 0x7a461c;
  const cushionCol = 0xc8824a;
  const cushionHi = 0xdea068;

  const seatXs = [tx + tw * 0.18, tx + tw * 0.5, tx + tw * 0.82];
  seatXs.forEach((cx) => {
    const left = Math.floor(cx - cw / 2);

    // Top armchair (backrest on top, facing down toward table)
    const topY = ty - ch - gap;
    gfx.rect(left + 1, topY + 1, cw, ch).fill({ color: 0x000000, alpha: 0.16 });
    gfx.rect(left, topY, cw, ch).fill(frameCol);
    gfx.rect(left + 1, topY + 1, cw - 2, 2).fill(frameHi);
    gfx.rect(left + 2, topY + 3, cw - 4, ch - 4).fill(cushionCol);
    gfx.rect(left + 3, topY + 4, cw - 6, 2).fill(cushionHi);
    gfx.rect(left, topY, cw, ch).stroke({ width: 0.8, color: outlineCol });

    // Bottom armchair (backrest on bottom, facing up toward table)
    const botY = ty + th + gap + 4;
    gfx.rect(left + 1, botY + 1, cw, ch).fill({ color: 0x000000, alpha: 0.16 });
    gfx.rect(left, botY, cw, ch).fill(frameCol);
    gfx.rect(left + 1, botY + ch - 3, cw - 2, 2).fill(frameHi);
    gfx.rect(left + 2, botY + 1, cw - 4, ch - 4).fill(cushionCol);
    gfx.rect(left + 3, botY + 2, cw - 6, 2).fill(cushionHi);
    gfx.rect(left, botY, cw, ch).stroke({ width: 0.8, color: outlineCol });
  });

  // Corner legs along bottom edge
  const legW = Math.max(3, Math.floor(s / 10));
  const legH = Math.floor(s * 0.14);
  const legY = ty + th + 4;
  [tx + 4, tx + tw - legW - 4].forEach((lx) => {
    gfx.rect(lx, legY, legW, legH).fill(legCol);
  });

  // Front 3D depth face
  gfx.rect(tx + 1, ty + th, tw - 1, 4).fill(sideCol);

  // Table top & lacquer sheen
  gfx.rect(tx, ty, tw, th).fill(topCol);
  gfx.rect(tx, ty, tw, Math.floor(th * 0.24)).fill({ color: 0xffdc78, alpha: 0.16 });
  gfx.rect(tx, ty, tw, th).stroke({ width: 1, color: outlineCol });

  // 2 Wax candle bodies along horizontal centerline (no brass holder)
  const cW = Math.max(3, Math.floor(s / 10));
  const cH = Math.max(4, Math.floor(s / 7));
  const candleY = ty + Math.floor((th - cH) / 2);
  [tx + Math.floor(tw * 0.34), tx + Math.floor(tw * 0.66)].forEach((cx) => {
    const cLeft = cx - Math.floor(cW / 2);
    gfx.rect(cLeft - 1, candleY + cH - 1, cW + 2, 2).fill({ color: 0xd4d0b8, alpha: 0.45 });
    gfx.rect(cLeft, candleY, cW, cH).fill(0xf0ecd4);
    gfx.rect(cLeft + cW - 1, candleY, 1, cH).fill(0xd4d0b8);
    gfx.rect(cLeft + (cW >> 1), candleY - 2, 1, 2).fill(0x6e6a52);
  });

  // 6 Open books (3 along top edge, 3 along bottom edge)
  const bkW = Math.floor(s * 0.36); // ~11px wide
  const bkH = Math.floor(th * 0.3); // ~7px tall
  const topBookY = ty + Math.floor(th * 0.24);
  const botBookY = ty + Math.floor(th * 0.76);
  seatXs.forEach((bx) => {
    [topBookY, botBookY].forEach((by) => {
      gfx.rect(bx - bkW / 2, by - bkH / 2, bkW / 2, bkH).fill(0xfdf8f0);
      gfx.rect(bx, by - bkH / 2, bkW / 2, bkH).fill(0xf0e8d8);
      gfx.rect(bx - 1, by - bkH / 2, 2, bkH).fill(0xb8a080);
      gfx.rect(bx - bkW / 2, by - bkH / 2, bkW, bkH).stroke({
        width: 0.6,
        color: 0x785a32,
        alpha: 0.4,
      });
    });
  });
}

/**
 * Draws the animated candle flames and warm radial glow for a horizontal 6-person reading table.
 */
export function drawTableCandleFlames(
  gfx: Graphics,
  x: number,
  y: number,
  timeSec: number,
  s = 32,
  seed = 0,
  cellsWide = 5,
): void {
  const th = Math.floor(s * 0.82);
  const padY = Math.floor((s - th) / 2);
  const tx = x + 3;
  const ty = y + padY;
  const tw = s * cellsWide - 6;

  const cW = Math.max(3, Math.floor(s / 10));
  const cH = Math.max(4, Math.floor(s / 7));
  const candleY = ty + Math.floor((th - cH) / 2);
  const wickY = candleY - 2;

  [tx + Math.floor(tw * 0.34), tx + Math.floor(tw * 0.66)].forEach((cx, idx) => {
    const cLeft = cx - Math.floor(cW / 2);
    const centerX = cLeft + cW / 2;
    const flicker = 0.9 + Math.sin(timeSec * 7 + seed + idx) * 0.08;
    const lean = Math.sin(timeSec * 5 + seed + idx) * 0.2;

    gfx.circle(centerX, wickY - 1, s * 0.45).fill({ color: 0xff8820, alpha: 0.18 * flicker });
    gfx.circle(centerX, wickY - 1, s * 0.24).fill({ color: 0xff8820, alpha: 0.28 * flicker });

    gfx.ellipse(centerX + lean, wickY - 1.2, 1.1, 1.5 * flicker).fill(0xff8820);
    gfx.ellipse(centerX + lean * 0.5, wickY - 1.1, 0.55, 0.85 * flicker).fill(0xfff4a0);
  });
}
