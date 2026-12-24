import { useEffect, useRef } from "react";

/** Bubble diameter in CSS pixels. */
const BUBBLE_SIZE = 80;
/** Strength of the backdrop displacement, in pixels. */
const DISPLACE_SCALE = 36;

/** Spherical-lens displacement map (R = x shift, G = y shift) as a data URL. */
function bubbleDisplacementMap(): string {
  const size = 256;
  const map = document.createElement("canvas");
  map.width = size;
  map.height = size;
  const mapCtx = map.getContext("2d");
  if (!mapCtx) return "";
  const image = mapCtx.createImageData(size, size);
  const centre = size / 2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x - centre) / centre;
      const dy = (y - centre) / centre;
      const r2 = dx * dx + dy * dy;
      let shiftX = 0;
      let shiftY = 0;
      if (r2 < 1) {
        const bend = 1 - Math.sqrt(1 - r2);
        shiftX = -dx * bend * 26;
        shiftY = -dy * bend * 26;
      }
      const i = (y * size + x) * 4;
      image.data[i] = Math.max(
        0,
        Math.min(255, 128 + (shiftX / DISPLACE_SCALE) * 255),
      );
      image.data[i + 1] = Math.max(
        0,
        Math.min(255, 128 + (shiftY / DISPLACE_SCALE) * 255),
      );
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  }
  mapCtx.putImageData(image, 0, 0);
  return map.toDataURL("image/png");
}

type BurstShard = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  width: number;
  height: number;
  color: string;
  born: number;
  maxLife: number;
};

/** Colors for the shattered glass shards (match the bubble's soap-film palette). */
const SHARD_COLORS = ["#5de8d1", "#ffffff", "#ffd27a", "#ff9ecd", "#8ecae6"];

/**
 * Glass bubble cursor that bends the backdrop contents through an SVG
 * displacement filter. When the pointer goes idle, the bubble floats to
 * the nearest text, pops up over it and then bursts into shards with an
 * expanding shockwave ring.
 * Desktop pointers only; the native cursor is restored for touch users
 * and people who prefer reduced motion.
 */
export function CursorTrail() {
  const bubbleRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mapRef = useRef<SVGFEImageElement>(null);

  useEffect(() => {
    if (
      typeof window.matchMedia !== "function" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const bubble = bubbleRef.current;
    const canvas = canvasRef.current;
    if (!bubble || !canvas) return;
    if (mapRef.current) {
      mapRef.current.setAttribute("href", bubbleDisplacementMap());
    }
    document.documentElement.classList.add("has-cursor-trail");

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Hi-DPI canvas sizing.
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resizeCanvas = () => {
      canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const mouse = { x: -100, y: -100, seen: false };
    const ring = { x: -100, y: -100 };

    // Idle behaviour: float to the nearest text, pop up over it, burst away.
    type IdleMode = "follow" | "float" | "hold" | "burst" | "gone";
    let mode: IdleMode = "follow";
    let modeStartedAt = 0;
    let lastMoveAt = -10000;
    let floatFrom = { x: 0, y: 0 };
    let floatTarget: HTMLElement | null = null;
    const easeInOut = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const nearestText = (): HTMLElement | null => {
      let best: HTMLElement | null = null;
      let bestDist = Infinity;
      document
        .querySelectorAll("h1, h2, h3, p, button, a, li, strong, span")
        .forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (!node.textContent?.trim()) return;
          if (node.closest('[aria-hidden="true"]')) return;
          const rect = node.getBoundingClientRect();
          if (rect.width < 8 || rect.height < 8) return;
          if (
            rect.bottom < 0 ||
            rect.top > window.innerHeight ||
            rect.right < 0 ||
            rect.left > window.innerWidth
          ) {
            return;
          }
          const dist = Math.hypot(
            rect.left + rect.width / 2 - ring.x,
            rect.top + rect.height / 2 - ring.y,
          );
          if (dist < bestDist) {
            bestDist = dist;
            best = node;
          }
        });
      return best;
    };

    // Burst shards.
    let shards: BurstShard[] = [];
    let burstSpawned = false;
    let burstCentreX = 0;
    let burstCentreY = 0;
    const spawnBurstShards = (cx: number, cy: number) => {
      burstSpawned = true;
      burstCentreX = cx;
      burstCentreY = cy;
      const count = 16;
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const speed = 60 + Math.random() * 280;
        const size = 4 + Math.random() * 10;
        shards.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed - 90,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 5,
          width: size * (0.6 + Math.random() * 0.9),
          height: size * (0.6 + Math.random() * 0.9),
          color: SHARD_COLORS[i % SHARD_COLORS.length],
          born: performance.now(),
          maxLife: 700 + Math.random() * 100,
        });
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      lastMoveAt = performance.now();
      const wasGone = mode === "gone";
      if (!mouse.seen) {
        mouse.seen = true;
        ring.x = mouse.x;
        ring.y = mouse.y;
      } else if (mode === "gone") {
        ring.x = mouse.x;
        ring.y = mouse.y;
      }
      mode = "follow";
      if (wasGone) {
        // Fresh deformation state once the bubble reappears.
        velX = 0;
        velY = 0;
        angle = 0;
        stretch = 1;
        lastBackRadius = 50;
      }
    };
    const onLeave = () => {
      mouse.seen = false;
      bubble.style.opacity = "0";
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    let raf = 0;
    let velX = 0;
    let velY = 0;
    let angle = 0;
    let stretch = 1;
    let lastBackRadius = 50;
    let lastFrameAt = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!mouse.seen) return;
      const now = performance.now();

      // Delta time (seconds) since the previous frame, for shard physics.
      const dt = Math.min(0.05, Math.max(0, (now - lastFrameAt) / 16.7)) / 1000;
      lastFrameAt = now;

      // The burst canvas is redrawn every frame; clear it so shards
      // never linger after the burst is over.
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // --- burst mode: advance, prune and draw the shards + shockwave ---
      if (mode === "burst") {
        if (!burstSpawned) {
          const rect = floatTarget?.getBoundingClientRect();
          if (rect) {
            spawnBurstShards(
              rect.left + rect.width / 2,
              rect.top + rect.height / 2,
            );
          }
        }
        for (let i = shards.length - 1; i >= 0; i--) {
          const s = shards[i];
          const age = (now - s.born) / 1000;
          if (age >= s.maxLife) {
            shards.splice(i, 1);
            continue;
          }
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.vy += 240 * dt;
          s.rot += s.vr * dt;
          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate(s.rot);
          ctx.globalAlpha = 1 - age / s.maxLife;
          ctx.fillStyle = s.color;
          if (s.width === s.height) {
            ctx.beginPath();
            ctx.arc(0, 0, s.width / 2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(-s.width / 2, -s.height / 2, s.width, s.height);
          }
          ctx.restore();
        }
        // Expanding shockwave ring around the burst centre.
        const t = Math.min(1, Math.max(0, (now - modeStartedAt) / 750));
        const r = 10 + t * 160;
        const ringAlpha = 0.8 * (1 - t);
        if (ringAlpha > 0.02) {
          ctx.beginPath();
          ctx.arc(burstCentreX, burstCentreY, r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 255, 255, ${ringAlpha})`;
          ctx.lineWidth = 2 * (1 - t) + 0.5;
          ctx.stroke();
        }
      }

      const prevX = ring.x;
      const prevY = ring.y;

      let popScale = 1;
      let opacity = 1;
      if (mode === "follow") {
        ring.x += (mouse.x - ring.x) * 0.18;
        ring.y += (mouse.y - ring.y) * 0.18;
        if (now - lastMoveAt > 2500) {
          const target = nearestText();
          if (target) {
            floatTarget = target;
            floatFrom = { x: ring.x, y: ring.y };
            mode = "float";
            modeStartedAt = now;
          }
        }
      } else if (mode === "gone") {
        bubble.style.opacity = "0";
        return;
      } else {
        const rect = floatTarget?.getBoundingClientRect();
        if (!floatTarget || !rect) {
          mode = "gone";
          bubble.style.opacity = "0";
          return;
        }
        const centreX = rect.left + rect.width / 2;
        const centreY = rect.top + rect.height / 2;
        if (mode === "float") {
          const progress = Math.min(1, (now - modeStartedAt) / 1400);
          const eased = easeInOut(progress);
          ring.x = floatFrom.x + (centreX - floatFrom.x) * eased;
          ring.y = floatFrom.y + (centreY - floatFrom.y) * eased;
          if (progress >= 1) {
            mode = "hold";
            modeStartedAt = now;
          }
        } else if (mode === "hold") {
          ring.x = centreX + Math.sin(now / 420) * 3;
          ring.y = centreY + Math.cos(now / 360) * 3;
          const heldFor = now - modeStartedAt;
          popScale =
            heldFor < 260
              ? 1 + (heldFor / 260) * 0.3
              : 1.3 + Math.sin(now / 300) * 0.04;
          if (heldFor > 1600) {
            mode = "burst";
            modeStartedAt = now;
          }
        } else {
          // burst: the bubble swells at the text centre.
          ring.x = centreX;
          ring.y = centreY;
          const progress = Math.min(1, (now - modeStartedAt) / 750);
          popScale = 1 + Math.min(1, progress) * 0.5;
          opacity = 1;
          if (progress >= 1) {
            mode = "gone";
          }
        }
      }

      // Deform along the direction of travel: the faster the cursor
      // moves, the longer and more pear-shaped the bubble trails.
      velX = velX * 0.72 + (ring.x - prevX) * 60 * 0.28;
      velY = velY * 0.72 + (ring.y - prevY) * 60 * 0.28;
      const speed = Math.hypot(velX, velY);
      if (speed > 40) {
        const targetAngle = Math.atan2(velY, velX);
        let delta = targetAngle - angle;
        while (delta > Math.PI) delta -= Math.PI * 2;
        while (delta < -Math.PI) delta += Math.PI * 2;
        angle += delta * 0.35;
      }
      const targetStretch = 1 + Math.min(1.15, speed / 650);
      stretch += (targetStretch - stretch) * 0.45;
      const backRadius = Math.max(
        6,
        Math.min(50, 50 - (stretch - 1) * 42),
      );
      if (Math.abs(backRadius - lastBackRadius) > 0.5) {
        lastBackRadius = backRadius;
        bubble.style.borderRadius = `${backRadius}% 50% 50% ${backRadius}% / 50% 50% 50% 50%`;
      }
      bubble.style.opacity = String(opacity);
      bubble.style.transform = `translate3d(${ring.x - BUBBLE_SIZE / 2}px, ${ring.y - BUBBLE_SIZE / 2}px, 0) rotate(${angle}rad) scale(${(stretch * popScale).toFixed(3)}, ${((1 / Math.sqrt(stretch)) * popScale).toFixed(3)})`;
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resizeCanvas);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-cursor-trail");
    };
  }, []);

  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0"
        focusable="false"
      >
        <defs>
          <filter
            id="cursor-bubble"
            x="0"
            y="0"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              ref={mapRef}
              x="0"
              y="0"
              width={BUBBLE_SIZE}
              height={BUBBLE_SIZE}
              preserveAspectRatio="none"
              result="map"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={DISPLACE_SCALE}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      <div
        ref={bubbleRef}
        aria-hidden="true"
        className="cursor-bubble pointer-events-none fixed top-0 left-0 z-[149] rounded-full border border-white/40 opacity-0 shadow-[inset_0_0_10px_rgba(255,255,255,0.3),inset_-6px_-8px_14px_rgba(125,211,252,0.22),inset_6px_8px_14px_rgba(255,182,213,0.18),0_2px_10px_rgba(5,11,22,0.12)]"
        style={{ width: BUBBLE_SIZE, height: BUBBLE_SIZE }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[150]"
      />
    </>
  );
}
