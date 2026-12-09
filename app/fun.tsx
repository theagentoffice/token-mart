"use client";

import { useEffect, useRef, useState } from "react";

const marquee = [
  "Free shipping on orders over 1B tokens",
  "Now hiring: nobody, the agents have it",
  "Returns accepted if it doesn't work on your machine",
  "New drop every time a PR merges",
  "All prices include a 10% hallucination fee",
];

export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="overflow-hidden border-b border-line bg-accent text-black">
      <div className="marquee flex w-max gap-10 py-2 font-mono text-xs font-semibold uppercase tracking-wider">
        {items.map((m, i) => (
          <span key={i} className="flex items-center gap-10">
            {m} <span aria-hidden>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const words = ["agents", "bots", "robots", "interns who never sleep", "your future coworkers"];

export function RotatingWord() {
  const [i, setI] = useState(0);
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    let cancelled = false;
    const word = words[(i + 1) % words.length];
    const run = async () => {
      await sleep(2200);
      for (let n = text.length; n >= 0 && !cancelled; n--) {
        setText(text.slice(0, n));
        await sleep(35);
      }
      for (let n = 1; n <= word.length && !cancelled; n++) {
        setText(word.slice(0, n));
        await sleep(60);
      }
      if (!cancelled) setI((v) => (v + 1) % words.length);
    };
    run();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);
  return (
    <span className="text-accent">
      {text}
      <span className="cursor font-light">|</span>
    </span>
  );
}

export function TokenCounter() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((v) => v + Math.floor(800 + Math.random() * 4200)), 50);
    return () => clearInterval(t);
  }, []);
  return (
    <p className="font-mono text-sm text-muted">
      Tokens burned since you got here:{" "}
      <span className="tabular-nums text-foreground">{n.toLocaleString("en-US")}</span>
    </p>
  );
}

const replies = [
  "Shop is being built",
  "Asked a worker…",
  "Worker says 5 more minutes",
  "Worker's hand is up ✋",
  "PR is in review",
  "Okay, it's really almost done",
  "Please stop clicking",
];

export function ImpatientButton() {
  const [i, setI] = useState(0);
  const [shake, setShake] = useState(false);
  return (
    <button
      onClick={() => {
        setI((v) => Math.min(v + 1, replies.length - 1));
        setShake(true);
        setTimeout(() => setShake(false), 400);
      }}
      className={`rounded-md bg-accent px-5 py-3 font-medium text-black transition-transform hover:-translate-y-0.5 active:translate-y-0 ${shake ? "shake" : ""}`}
    >
      {replies[i]}
    </button>
  );
}

const stickers = [
  { text: "LGTM", bg: "#b8ff3c", fg: "#000", x: 8, y: 6, r: -8, shape: "rounded-full" },
  { text: "works on my machine", bg: "#ff6b9d", fg: "#000", x: 28, y: 4, r: 6, shape: "rounded-xl" },
  { text: "needs you ✋", bg: "#ffd23f", fg: "#000", x: 52, y: 42, r: -4, shape: "rounded-full" },
  { text: "ship it friday", bg: "#5ce1e6", fg: "#000", x: 4, y: 46, r: 10, shape: "rounded-md" },
  { text: "git push --force", bg: "#1f2937", fg: "#ff5f57", x: 26, y: 72, r: -6, shape: "rounded-md" },
  { text: "0 bugs*", bg: "#ffffff", fg: "#000", x: 60, y: 66, r: 12, shape: "rounded-full" },
  { text: "human in the loop", bg: "#a78bfa", fg: "#000", x: 30, y: 30, r: 3, shape: "rounded-xl" },
];

export function StickerWall() {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(stickers.map((s) => ({ x: s.x, y: s.y, z: 1 })));
  const drag = useRef<{ i: number; dx: number; dy: number } | null>(null);
  const top = useRef(stickers.length);

  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    const el = box.current;
    if (!d || !el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left - d.dx) / rect.width) * 100;
    const y = ((e.clientY - rect.top - d.dy) / rect.height) * 100;
    setPos((p) => p.map((v, j) => (j === d.i ? { ...v, x: clamp(x, -5, 85), y: clamp(y, -5, 90) } : v)));
  };

  return (
    <div
      ref={box}
      onPointerMove={move}
      onPointerUp={() => (drag.current = null)}
      onPointerLeave={() => (drag.current = null)}
      className="relative h-80 touch-none select-none rounded-2xl border border-dashed border-line bg-panel md:h-[26rem]"
    >
      <p className="absolute bottom-3 left-4 font-mono text-xs text-muted">↖ drag the stickers</p>
      {stickers.map((s, i) => (
        <div
          key={s.text}
          onPointerDown={(e) => {
            const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
            drag.current = { i, dx: e.clientX - r.left, dy: e.clientY - r.top };
            top.current += 1;
            const z = top.current;
            setPos((p) => p.map((v, j) => (j === i ? { ...v, z } : v)));
          }}
          style={{
            left: `${pos[i].x}%`,
            top: `${pos[i].y}%`,
            zIndex: pos[i].z,
            background: s.bg,
            color: s.fg,
            transform: `rotate(${s.r}deg)`,
            animationDelay: `${i * 0.4}s`,
          }}
          className={`bob absolute cursor-grab whitespace-nowrap border-2 border-black px-3 py-1.5 font-mono text-xs font-bold md:px-4 md:py-2 md:text-sm shadow-[4px_4px_0_#000] active:cursor-grabbing ${s.shape}`}
        >
          {s.text}
        </div>
      ))}
    </div>
  );
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

function clamp(v: number, a: number, b: number) {
  return Math.max(a, Math.min(b, v));
}
