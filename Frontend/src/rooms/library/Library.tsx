import { useEffect, useRef } from 'react';
import { Application, Container, Graphics } from 'pixi.js';
import {
  CELL_SIZE,
  createDoubleBookcase,
  drawFloorTile,
  drawReadingTable,
  drawTableCandleFlames,
  drawWallTile,
  type WallSide,
} from './assets';

const COLS = 24;
const ROWS = 18;
const ROOM_WIDTH = COLS * CELL_SIZE;
const ROOM_HEIGHT = ROWS * CELL_SIZE;

const GENRES = ['FICTION', 'FANTASY', 'HISTORY', 'SCI-FI', 'POETRY'] as const;
const TABLE_COORDS: ReadonlyArray<readonly [number, number]> = [
  [6, 3],
  [14, 3],
  [6, 8],
  [14, 8],
  [6, 13],
  [14, 13],
];

export default function Library() {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let destroyed = false;
    let initialized = false;
    const app = new Application();

    const init = async () => {
      await app.init({
        resizeTo: host,
        backgroundColor: 0xe6dcc8,
        antialias: false,
        resolution: Math.max(2, window.devicePixelRatio || 1),
        autoDensity: true,
        roundPixels: true,
      });
      initialized = true;

      if (destroyed) {
        app.destroy(true, { children: true });
        return;
      }

      app.canvas.style.imageRendering = 'pixelated';
      host.innerHTML = '';
      host.appendChild(app.canvas);

      const world = new Container();
      app.stage.addChild(world);

      // 1. Static floor & walls layer
      const bgGfx = new Graphics();
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const isEntrance = c === COLS - 1 && r >= 7 && r <= 9;
          const wallSide = getWallSide(r, c);
          if (wallSide && !isEntrance) {
            drawWallTile(bgGfx, c * CELL_SIZE, r * CELL_SIZE, CELL_SIZE, wallSide);
          } else {
            drawFloorTile(bgGfx, c * CELL_SIZE, r * CELL_SIZE, CELL_SIZE, 'travertine');
          }
        }
      }
      world.addChild(bgGfx);

      // 2. 2-Door labeled bookcases along the west wall (cols 1-2, rows 2/5/8/11/14)
      const shelvesLayer = new Container();
      GENRES.forEach((label, idx) => {
        const bookcase = createDoubleBookcase(
          1 * CELL_SIZE,
          (2 + idx * 3) * CELL_SIZE,
          { label, cellSize: CELL_SIZE, variantSeed: idx },
        );
        shelvesLayer.addChild(bookcase);
      });
      world.addChild(shelvesLayer);

      // 3. Static 6-person reading tables
      const tablesGfx = new Graphics();
      TABLE_COORDS.forEach(([col, row]) => {
        drawReadingTable(tablesGfx, col * CELL_SIZE, row * CELL_SIZE, CELL_SIZE);
      });
      world.addChild(tablesGfx);

      // 4. Animated candle flames overlay
      const flamesGfx = new Graphics();
      world.addChild(flamesGfx);

      const fitRoom = () => {
        const w = app.screen.width;
        const h = app.screen.height;
        const scale = Math.min(w / ROOM_WIDTH, h / ROOM_HEIGHT);
        world.scale.set(scale);
        world.position.set(
          (w - ROOM_WIDTH * scale) / 2,
          (h - ROOM_HEIGHT * scale) / 2,
        );
      };

      fitRoom();
      app.renderer.on('resize', fitRoom);

      let elapsed = 0;
      app.ticker.add((ticker) => {
        elapsed += ticker.deltaMS / 1000;
        flamesGfx.clear();
        TABLE_COORDS.forEach(([col, row], idx) => {
          drawTableCandleFlames(
            flamesGfx,
            col * CELL_SIZE,
            row * CELL_SIZE,
            elapsed,
            CELL_SIZE,
            idx * 1.7,
          );
        });
      });
    };

    void init();

    return () => {
      destroyed = true;
      if (initialized) {
        app.destroy(true, { children: true });
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      style={{
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
      }}
    />
  );
}

function getWallSide(r: number, c: number): WallSide | null {
  if (r === 0 && c === 0) return 'corner-nw';
  if (r === 0 && c === COLS - 1) return 'corner-ne';
  if (r === ROWS - 1 && c === 0) return 'corner-sw';
  if (r === ROWS - 1 && c === COLS - 1) return 'corner-se';
  if (r === 0) return 'north';
  if (r === ROWS - 1) return 'south';
  if (c === 0) return 'west';
  if (c === COLS - 1) return 'east';
  return null;
}
