import { drawCity } from "@/lib/city-scene";

export function drawSunset(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, moving: boolean) {
  const sky = ctx.createLinearGradient(0, 0, w * .15, h);
  sky.addColorStop(0, "#dcecf8");
  sky.addColorStop(.42, "#e9e6f0");
  sky.addColorStop(.72, "#f5c6b4");
  sky.addColorStop(1, "#e99a83");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  const sunX = w * .82, sunY = h * .67, radius = Math.max(40, Math.min(85, w * .06));
  const glow = ctx.createRadialGradient(sunX, sunY, radius * .4, sunX, sunY, radius * 3.6);
  glow.addColorStop(0, "rgba(255,213,155,.8)");
  glow.addColorStop(1, "rgba(255,200,151,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - radius * 4, sunY - radius * 4, radius * 8, radius * 8);
  ctx.fillStyle = "#ffe1b2";
  ctx.beginPath(); ctx.arc(sunX, sunY, radius, 0, Math.PI * 2); ctx.fill();

  const drift = moving ? time * .004 : 0;
  const cloudScale = Math.max(.5, Math.min(1.2, w / 1100));
  for (const [position, height, scale, opacity] of [[.85,.15,1.3,.8],[.35,.31,.9,.55],[1.35,.4,1.1,.65]]) {
    const x = ((w * position + drift) % (w + 600)) - 300;
    ctx.save();
    ctx.translate(x, h * height);
    ctx.scale(scale * cloudScale, scale * cloudScale);
    ctx.globalAlpha = opacity;
    ctx.fillStyle = "#fffaf7";
    ctx.beginPath();
    ctx.moveTo(-130, 22);
    ctx.bezierCurveTo(-112, 9, -92, 12, -74, 7);
    ctx.bezierCurveTo(-68, -13, -32, -23, -7, -9);
    ctx.bezierCurveTo(12, -44, 66, -45, 88, -14);
    ctx.bezierCurveTo(121, -23, 145, -5, 152, 8);
    ctx.bezierCurveTo(190, 7, 204, 17, 220, 24);
    ctx.bezierCurveTo(113, 35, -27, 38, -130, 22);
    ctx.fill();
    ctx.globalAlpha = opacity * .3;
    ctx.fillStyle = "#b6b7cf";
    ctx.beginPath();
    ctx.ellipse(45, 25, 149, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Quiet left side for readable hero copy; the sunset remains on the right.
  const veil = ctx.createLinearGradient(0, 0, w, 0);
  veil.addColorStop(0, "rgba(245,250,255,.6)");
  veil.addColorStop(.6, "rgba(245,250,255,.15)");
  veil.addColorStop(1, "rgba(245,250,255,0)");
  ctx.fillStyle = veil; ctx.fillRect(0, 0, w, h);
  drawCity(ctx, w, h, true);
}
