"use client";

import { useEffect, useRef } from "react";

const DURATION_MS = 1600;
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/**
 * Counts a leading number up from 0 ("120k+" → 0k+ … 120k+) once it scrolls into view.
 * The server renders the final value, and screen readers get only that value, so
 * crawlers, assistive tech and no-JS visitors never see a partial number. Values
 * without a leading number ("Production") are rendered as-is. Skipped for reduced motion.
 */
export function CountUp({ value, delay = 0 }: { value: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = Number(match[1]);
    // Small targets ("2M+") count with one decimal so the motion isn't just 0 → 1 → 2.
    const decimals = Math.max(match[1].split(".")[1]?.length ?? 0, target < 10 ? 1 : 0);
    const suffix = match[2];
    const render = (n: number) => {
      el.textContent = `${n.toFixed(decimals)}${suffix}`;
    };

    let frame = 0;
    let timer = 0;
    render(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = window.setTimeout(() => {
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min((now - start) / DURATION_MS, 1);
            if (t < 1) {
              render(target * easeOutCubic(t));
              frame = requestAnimationFrame(tick);
            } else {
              el.textContent = value;
            }
          };
          frame = requestAnimationFrame(tick);
        }, delay);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
    // `match` is derived from `value`; re-run only when the value itself changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, delay]);

  if (!match) return value;

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
    </>
  );
}
