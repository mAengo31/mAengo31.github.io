"use client";

import { useEffect, useRef } from "react";
import { Clock } from "./bits";

const NAME = "EDWARD KIM";
const HEAT = ["#edeae3", "#f7c6a3", "#ff9a5e", "#ff6b2c"];
const BG = "#0b0b0a";

export const morphField = (text: string) =>
  window.dispatchEvent(new CustomEvent("field:morph", { detail: text }));
export const burstField = () => window.dispatchEvent(new Event("field:burst"));

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hudRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const input = inputRef.current!;
    const host = canvas.parentElement!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const family =
      getComputedStyle(document.documentElement).getPropertyValue("--font-geist-sans").trim() ||
      "sans-serif";
    const font = (px: number) => `800 ${px}px ${family}`;

    let w = 0, h = 0, n = 0, word = NAME;
    let x = new Float32Array(0), y = x, vx = x, vy = x, tx = x, ty = x;
    let heat = new Uint8Array(0);
    const ptr = { x: 0, y: 0, on: false, down: false, pressed: false, at: 0 };
    let raf = 0, last = 0, fps = 60, hudAt = 0, inView = true, ready = false, dead = false;

    const narrow = () => w < 720;
    const hud = (text: string) => {
      if (hudRef.current) hudRef.current.textContent = text;
    };

    function size() {
      const r = host.getBoundingClientRect();
      w = r.width;
      h = r.height;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    // Rasterise the word off-screen, then give every particle a random lit pixel as its home.
    function aim() {
      const W = Math.ceil(w), H = Math.ceil(h);
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const g = off.getContext("2d", { willReadFrequently: true })!;
      const lines = narrow() ? word.split(/\s+/).filter(Boolean) : [word];
      g.font = font(200);
      const widest = Math.max(1, ...lines.map((l) => g.measureText(l).width));
      const px = Math.min((200 * w * 0.9) / widest, (h * (narrow() ? 0.4 : 0.5)) / lines.length);
      g.font = font(px);
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillStyle = "#fff";
      const cy = h * (narrow() ? 0.36 : 0.42);
      lines.forEach((l, i) => g.fillText(l, W / 2, cy + (i - (lines.length - 1) / 2) * px * 0.98));
      const data = g.getImageData(0, 0, W, H).data;
      const pts: number[] = [];
      for (let j = 0; j < H; j += 2)
        for (let i = 0; i < W; i += 2) if (data[(j * W + i) * 4 + 3] > 128) pts.push(i, j);
      const m = pts.length / 2;
      if (!m) return;
      const order = new Uint32Array(m).map((_, k) => k);
      for (let k = m - 1; k > 0; k--) {
        const r = (Math.random() * (k + 1)) | 0;
        [order[k], order[r]] = [order[r], order[k]];
      }
      for (let i = 0; i < n; i++) {
        const k = order[i < m ? i : (Math.random() * m) | 0];
        tx[i] = pts[k * 2] + Math.random() * 2 - 1;
        ty[i] = pts[k * 2 + 1] + Math.random() * 2 - 1;
      }
    }

    function step(f: number) {
      const k = ptr.down ? 0.0015 : 0.012;
      const R = narrow() ? 80 : 120;
      const damp = Math.pow(0.9, f);
      const near = ptr.on || ptr.down;
      let e = 0;
      for (let i = 0; i < n; i++) {
        let ax = (tx[i] - x[i]) * k;
        let ay = (ty[i] - y[i]) * k;
        if (near) {
          const dx = x[i] - ptr.x, dy = y[i] - ptr.y;
          const d = Math.sqrt(dx * dx + dy * dy) + 0.001;
          if (ptr.down) {
            const g = 60 / (d + 40);
            ax += (-dx / d) * g + (-dy / d) * g * 0.9;
            ay += (-dy / d) * g + (dx / d) * g * 0.9;
          } else if (d < R) {
            const p = (1 - d / R) * 1.8;
            ax += (dx / d) * p;
            ay += (dy / d) * p;
          }
        }
        vx[i] = (vx[i] + ax * f) * damp;
        vy[i] = (vy[i] + ay * f) * damp;
        x[i] += vx[i] * f;
        y[i] += vy[i] * f;
        const s = vx[i] * vx[i] + vy[i] * vy[i];
        e += s;
        heat[i] = s < 1 ? 0 : s < 9 ? 1 : s < 36 ? 2 : 3;
      }
      return e / 2 / n;
    }

    function draw(clear: boolean) {
      ctx.globalAlpha = clear ? 1 : 0.3;
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
      const s = narrow() ? 1.6 : 1.8;
      for (let b = 0; b < HEAT.length; b++) {
        ctx.fillStyle = HEAT[b];
        for (let i = 0; i < n; i++) if (heat[i] === b) ctx.fillRect(x[i], y[i], s, s);
      }
    }

    function frame(now: number) {
      raf = 0;
      if (!inView || document.hidden) return;
      const dt = last ? now - last : 16.7;
      last = now;
      fps += (1000 / Math.max(dt, 1) - fps) * 0.08;
      const e = step(Math.min(dt / 16.67, 2.5));
      const resting = e < 0.0004 && !ptr.on && !ptr.down;
      draw(resting);
      if (resting) return hud(`n=${n}  ⟨E⟩=0.000  at rest`);
      if (now - hudAt > 250) {
        hudAt = now;
        hud(`n=${n}  ⟨E⟩=${e.toFixed(3)}  ${Math.round(fps)} fps`);
      }
      raf = requestAnimationFrame(frame);
    }

    function wake() {
      if (still || !ready || raf || !inView || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    }

    function settle() {
      x.set(tx);
      y.set(ty);
      draw(true);
    }

    function burst(cx: number, cy: number, radius: number, power: number) {
      if (still) return;
      for (let i = 0; i < n; i++) {
        const dx = x[i] - cx, dy = y[i] - cy;
        const d = Math.sqrt(dx * dx + dy * dy) + 0.001;
        if (d >= radius) continue;
        const p = (1 - d / radius) * power + Math.random() * 2;
        vx[i] += (dx / d) * p;
        vy[i] += (dy / d) * p;
      }
      wake();
    }

    let lastW = 0, lastH = 0;
    function init() {
      if (dead) return;
      size();
      lastW = w;
      lastH = h;
      n = Math.round(Math.min(5200, Math.max(1800, (w * h) / 260)));
      x = new Float32Array(n);
      y = new Float32Array(n);
      vx = new Float32Array(n);
      vy = new Float32Array(n);
      tx = new Float32Array(n);
      ty = new Float32Array(n);
      heat = new Uint8Array(n);
      for (let i = 0; i < n; i++) {
        x[i] = Math.random() * w;
        y[i] = Math.random() * h;
      }
      aim();
      ready = true;
      if (still) {
        settle();
        hud(`n=${n}  motion off`);
      } else wake();
    }

    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ptr.x = e.clientX - r.left;
      ptr.y = e.clientY - r.top;
    };
    const onMove = (e: PointerEvent) => {
      local(e);
      ptr.on = true;
      wake();
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && !ptr.down) ptr.on = false;
    };
    const onDown = (e: PointerEvent) => {
      if ((e.target as Element).closest("a,button,input,label")) return;
      local(e);
      ptr.pressed = true;
      ptr.down = e.pointerType === "mouse";
      ptr.at = performance.now();
      wake();
    };
    const onUp = (e: PointerEvent) => {
      if (!ptr.pressed) return;
      const held = ptr.down && performance.now() - ptr.at > 200;
      ptr.pressed = ptr.down = false;
      if (e.pointerType !== "mouse") ptr.on = false;
      burst(ptr.x, ptr.y, held ? 320 : 220, held ? 18 : 10);
    };
    const onCancel = () => {
      ptr.pressed = ptr.down = ptr.on = false;
    };
    const onMorph = (e: Event) => {
      const text = String((e as CustomEvent<string>).detail ?? "");
      if (input.value !== text) input.value = text;
      word = (text.trim() || NAME).toUpperCase().slice(0, 16);
      if (!ready) return;
      aim();
      if (still) return settle();
      for (let i = 0; i < n; i++) {
        vx[i] += (Math.random() - 0.5) * 6;
        vy[i] += (Math.random() - 0.5) * 6;
      }
      wake();
    };
    const onBurst = () => burst(w / 2, h * 0.42, Math.max(w, h), 22);
    const onVisibility = () => wake();

    const ro = new ResizeObserver(() => {
      if (!ready) return;
      const r = host.getBoundingClientRect();
      if (Math.abs(r.width - lastW) < 1 && Math.abs(r.height - lastH) < 120) return;
      lastW = r.width;
      lastH = r.height;
      size();
      aim();
      if (still) return settle();
      draw(true);
      wake();
    });
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      wake();
    });

    ro.observe(host);
    io.observe(host);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    window.addEventListener("field:morph", onMorph);
    window.addEventListener("field:burst", onBurst);
    document.addEventListener("visibilitychange", onVisibility);
    document.fonts.load(font(100)).catch(() => {}).finally(init);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("field:morph", onMorph);
      window.removeEventListener("field:burst", onBurst);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <section id="top" className="relative h-[100svh] min-h-[560px] overflow-hidden">
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <h1 className="sr-only">Edward Kim</h1>
      <div className="wrap absolute inset-x-0 bottom-0 flex flex-col gap-8 pb-10 md:flex-row md:items-end md:justify-between md:pb-14">
        <div className="enter pointer-events-none select-none">
          <p className="font-serif text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.02] tracking-[-0.01em]">
            Founding engineer at Causality.
            <br />
            Founder of Proreus.
            <br />
            <em className="text-sun">Physics at SNU. Seoul ⇄ San Francisco.</em>
          </p>
          <p className="mt-5 font-mono text-xs text-mute">
            Seoul <Clock /> · San Francisco <Clock tz="America/Los_Angeles" />
          </p>
        </div>
        <div className="enter enter-late w-full md:w-80">
          <label htmlFor="reshape" className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
            Reshape the field
          </label>
          <input
            ref={inputRef}
            id="reshape"
            type="text"
            maxLength={16}
            autoComplete="off"
            spellCheck={false}
            placeholder="type a word"
            onChange={(e) => morphField(e.target.value)}
            className="mt-2 block h-11 w-full border-b border-line bg-transparent font-mono text-sm uppercase text-paper placeholder:normal-case placeholder:text-mute focus:border-sun focus:outline-none"
          />
          <p className="mt-3 font-mono text-[11px] text-mute">
            <span className="[@media(hover:none)]:hidden">hover to push · hold to pull · let go to burst</span>
            <span className="[@media(hover:hover)]:hidden">tap the field to burst it</span>
          </p>
          <p ref={hudRef} aria-hidden="true" className="mt-1 font-mono text-[11px] text-mute tabular-nums">
            n=…
          </p>
        </div>
      </div>
    </section>
  );
}
