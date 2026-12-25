"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { personalInfo } from "@/config/data";
import { DEFAULT_LAYER, LAYERS } from "./data";
import { SqlClient } from "./eras/SqlClient";
import { Worksheet } from "./eras/Worksheet";
import { CloudConsole } from "./eras/CloudConsole";
import { K9s } from "./eras/K9s";

const PULL_MS = 650;

export function LayersApp() {
  const [active, setActive] = useState(DEFAULT_LAYER);
  const [pulling, setPulling] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stackRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduceMotion = useReducedMotion();

  const go = useCallback(
    (next: number) => {
      const target = (next + LAYERS.length) % LAYERS.length;
      if (target === active && pulling === null) return;
      if (timer.current) clearTimeout(timer.current);
      if (reduceMotion) {
        setActive(target);
        setPulling(null);
        return;
      }
      setPulling(target);
      timer.current = setTimeout(() => {
        setActive(target);
        setPulling(null);
      }, PULL_MS);
    },
    [active, pulling, reduceMotion]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const current = pulling ?? active;
      if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "k") {
        e.preventDefault();
        go(current - 1);
      } else if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "j") {
        e.preventDefault();
        go(current + 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, pulling, go]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const layer = LAYERS[active];
  const highlighted = pulling ?? active;

  useEffect(() => {
    stackRefs.current[highlighted]?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [highlighted, reduceMotion]);

  return (
    <div className="flex min-h-dvh flex-col bg-[#141210] text-[#EDE6DA] lg:flex-row">
      {/* ── Dockerfile rail ─────────────────────────────── */}
      <aside className="z-10 flex shrink-0 flex-col gap-3.5 border-b border-[#2E2924] p-5 lg:sticky lg:top-0 lg:h-dvh lg:w-[400px] lg:overflow-y-auto lg:border-r lg:border-b-0 lg:p-6">
        <header className="flex shrink-0 flex-col gap-1">
          <span className="font-[family-name:var(--font-plex-mono)] text-xs text-[#9C9184]">
            <span className="text-[#F2B33D]">$</span> docker history kartikey:2026.12
          </span>
          <h1 className="font-[family-name:var(--font-stencil)] text-4xl leading-none text-white lg:text-[40px]">
            {personalInfo.name.toUpperCase()}
          </h1>
          <p className="text-sm text-[#C7BDAF]">
            {personalInfo.title} · built layer by layer since 2019. Pick a layer to roll the
            page back to that era.
          </p>
        </header>

        {/* Dockerfile source: desktop only */}
        <div className="hidden shrink-0 overflow-hidden rounded-lg border border-[#2E2924] bg-[#1C1916] lg:block">
          <div className="border-b border-[#2E2924] px-4 py-2 font-[family-name:var(--font-plex-mono)] text-[11px] text-[#9C9184]">
            Dockerfile
          </div>
          <ol className="py-1.5">
            {LAYERS.map((l, i) => (
              <li key={l.digest}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === highlighted ? "step" : undefined}
                  className={`flex w-full items-baseline gap-2.5 px-4 py-1.5 text-left font-[family-name:var(--font-plex-mono)] text-[12.5px] leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-[#F2B33D] ${
                    i === highlighted
                      ? "bg-[#2E2924] shadow-[inset_3px_0_0_#F2B33D]"
                      : "hover:bg-[#241F1B]"
                  }`}
                >
                  <span className="w-4 shrink-0 text-right text-[#5E564D]">{i + 1}</span>
                  <span className="shrink-0 font-semibold" style={{ color: l.color }}>
                    {l.op}
                  </span>
                  <span className="min-w-0 break-words">{l.arg}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        {/* Container stack: vertical on desktop, horizontal strip on mobile */}
        <div className="flex shrink-0 flex-col gap-1.5">
          <span className="hidden font-[family-name:var(--font-plex-mono)] text-[10px] tracking-[0.14em] text-[#9C9184] lg:block">
            ▼ NEWEST LAYER
          </span>
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col-reverse lg:gap-[3px] lg:overflow-visible lg:px-0">
            {LAYERS.map((l, i) => {
              const on = i === highlighted;
              return (
                <button
                  key={l.digest}
                  ref={(el) => {
                    stackRefs.current[i] = el;
                  }}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Layer ${i + 1}: ${l.title}`}
                  aria-current={on ? "step" : undefined}
                  className="flex shrink-0 items-center justify-between rounded-[3px] border-2 border-black/35 px-3 text-left transition-transform duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B33D] motion-reduce:transition-none max-lg:h-14 max-lg:w-48 lg:w-full"
                  style={{
                    minHeight: `${Math.round(32 + l.months * 0.3)}px`,
                    backgroundColor: l.color,
                    backgroundImage:
                      "repeating-linear-gradient(90deg, rgba(255,255,255,.10) 0 3px, rgba(0,0,0,.14) 3px 6px, transparent 6px 20px)",
                    boxShadow: on
                      ? "0 0 0 3px #F2B33D, 0 12px 24px rgba(0,0,0,.5)"
                      : "0 3px 8px rgba(0,0,0,.35)",
                    transform: on ? "translateX(14px)" : "none",
                  }}
                >
                  <span className="rounded-sm bg-black/30 px-2 py-0.5 font-[family-name:var(--font-stencil)] text-[16px] tracking-wide whitespace-nowrap text-white">
                    {l.code}
                  </span>
                  <span className="ml-2 rounded-sm bg-black/30 px-1.5 py-0.5 font-[family-name:var(--font-plex-mono)] text-[10px] whitespace-nowrap text-white/85">
                    {l.size}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="hidden h-2.5 rounded-b bg-[#3A332C] lg:block" aria-hidden="true" />
          <span className="hidden font-[family-name:var(--font-plex-mono)] text-[10px] tracking-[0.14em] text-[#9C9184] lg:block">
            BASE · 2019
          </span>
        </div>

        <div className="mt-auto hidden shrink-0 flex-col gap-3 lg:flex">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(highlighted - 1)}
              className="min-h-11 flex-1 rounded-md border border-[#3A332C] font-[family-name:var(--font-plex-mono)] text-sm hover:bg-[#241F1B]"
            >
              ← older
            </button>
            <button
              type="button"
              onClick={() => go(highlighted + 1)}
              className="min-h-11 flex-1 rounded-md bg-[#EDE6DA] font-[family-name:var(--font-plex-mono)] text-sm font-semibold text-[#141210] hover:bg-white"
            >
              newer →
            </button>
          </div>
          <p className="font-[family-name:var(--font-plex-mono)] text-[11px] text-[#7D7468]">
            ← → or j / k to move between layers ·{" "}
            <Link href="/" className="underline hover:text-[#F2B33D]">
              classic site
            </Link>
          </p>
        </div>
      </aside>

      {/* ── Stage ───────────────────────────────────────── */}
      <main className="relative min-h-[80dvh] min-w-0 flex-1 overflow-hidden lg:min-h-dvh">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={reduceMotion ? false : { opacity: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="min-h-full"
          >
            {layer.era === "sql" && <SqlClient />}
            {layer.era === "worksheet" && <Worksheet />}
            {layer.era === "console" && <CloudConsole />}
            {layer.era === "k9s" && <K9s view={layer.view ?? "pods"} />}
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {pulling !== null && (
            <motion.div
              key="pull"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.12 }}
              className="absolute inset-0 z-20 flex items-center justify-center bg-[#141210]/95 p-6"
              role="status"
              aria-live="polite"
            >
              <div className="w-full max-w-md font-[family-name:var(--font-plex-mono)] text-sm text-[#EDE6DA]">
                <div className="mb-2 text-[#9C9184]">
                  {LAYERS[pulling].op} {LAYERS[pulling].arg}
                </div>
                <div className="mb-1 flex justify-between">
                  <span>{LAYERS[pulling].digest}: Pulling fs layer</span>
                  <span className="text-[#F2B33D]">{LAYERS[pulling].size}</span>
                </div>
                <div className="h-2 overflow-hidden rounded bg-[#2E2924]">
                  <motion.div
                    className="h-full rounded"
                    style={{ backgroundColor: LAYERS[pulling].color }}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: PULL_MS / 1000, ease: "easeInOut" }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile controls */}
        <div className="sticky bottom-0 z-10 flex gap-2 border-t border-[#2E2924] bg-[#141210] p-3 lg:hidden">
          <button
            type="button"
            onClick={() => go(highlighted - 1)}
            className="min-h-11 flex-1 rounded-md border border-[#3A332C] font-[family-name:var(--font-plex-mono)] text-sm"
          >
            ← older
          </button>
          <button
            type="button"
            onClick={() => go(highlighted + 1)}
            className="min-h-11 flex-1 rounded-md bg-[#EDE6DA] font-[family-name:var(--font-plex-mono)] text-sm font-semibold text-[#141210]"
          >
            newer →
          </button>
        </div>
      </main>
    </div>
  );
}
