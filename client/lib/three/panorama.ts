import type { TourScene } from "@/data/tour";

const WIDTH = 2048;
const HEIGHT = 1024;

/**
 * Maps a yaw/pitch direction (degrees) to equirectangular canvas pixels.
 * Matches the sphere UV layout used by PanoramaViewer.
 */
export function toCanvasPixel(yaw: number, pitch: number) {
  const u = ((((yaw - 90) / 360) % 1) + 1) % 1;
  return { x: u * WIDTH, y: (0.5 - pitch / 180) * HEIGHT };
}

function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

function drawIsland(ctx: CanvasRenderingContext2D, x: number, horizon: number, size: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, horizon, size * 1.6, size * 0.5, 0, Math.PI, 2 * Math.PI);
  ctx.fill();
}

export function createPanoramaCanvas(scene: TourScene) {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context không khả dụng");

  const horizon = HEIGHT / 2;

  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, scene.sky[0]);
  sky.addColorStop(1, scene.sky[1]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, WIDTH, horizon);

  const sea = ctx.createLinearGradient(0, horizon, 0, HEIGHT);
  sea.addColorStop(0, scene.sea[0]);
  sea.addColorStop(1, scene.sea[1]);
  ctx.fillStyle = sea;
  ctx.fillRect(0, horizon, WIDTH, HEIGHT - horizon);

  const random = seededRandom(scene.seed);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.07)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 300; i++) {
    const y = horizon + 6 + random() * (HEIGHT - horizon - 12);
    const x = random() * WIDTH;
    const width = 30 + random() * 120;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + width / 2, y - 6, x + width, y);
    ctx.stroke();
  }

  if (scene.sun) {
    const { x, y } = toCanvasPixel(scene.sun.yaw, scene.sun.pitch);
    const glow = ctx.createRadialGradient(x, y, 0, x, y, 180);
    glow.addColorStop(0, "rgba(255, 244, 214, 0.95)");
    glow.addColorStop(0.2, "rgba(255, 226, 160, 0.45)");
    glow.addColorStop(1, "rgba(255, 226, 160, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(x - 180, y - 180, 360, 360);
  }

  for (const island of scene.islands) {
    const { x } = toCanvasPixel(island.yaw, 0);
    for (const offset of [-WIDTH, 0, WIDTH]) {
      drawIsland(ctx, x + offset, horizon, island.size, island.color);
    }
  }

  return canvas;
}
