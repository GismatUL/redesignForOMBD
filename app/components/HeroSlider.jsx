"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { slides } from "../data/slides";

const DURATION = 6500;
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const pad = (n) => String(n).padStart(2, "0");

export default function HeroSlider({ compact = false }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts the progress animation
  const startX = useRef(null);
  const count = slides.length;
  const paused = hovered || focused || hidden;

  const go = useCallback(
    (i) => {
      setIndex(((i % count) + count) % count);
      setCycle((c) => c + 1);
    },
    [count]
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener("change", set);
    const vis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => {
      mq.removeEventListener("change", set);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  useEffect(() => {
    if (paused || reduced) return undefined;
    const t = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(t);
  }, [index, paused, reduced, go, cycle]);

  const onKey = (e) => {
    if (e.key === "ArrowLeft") go(index - 1);
    if (e.key === "ArrowRight") go(index + 1);
  };

  return (
    <section
      className={"hs" + (compact ? " hs--compact" : "") + (paused ? " hs--paused" : "")}
      aria-roledescription="carousel"
      aria-label="Əsas xəbərlər"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      onKeyDown={onKey}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current == null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="hs-track" aria-live={paused ? "polite" : "off"}>
        {slides.map((s, i) => (
          <article
            key={s.id}
            className={"hs-slide" + (i === index ? " is-active" : "")}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${count}`}
            aria-hidden={i !== index}
            inert={i !== index}
          >
            <div className="hs-media">
              {s.image ? (
                <img src={s.image.startsWith("/") ? BASE + s.image : s.image} alt="" />
              ) : (
                <div className="hs-fallback" aria-hidden="true">
                  <img src={BASE + "/logo.png"} alt="" />
                </div>
              )}
            </div>
            <div className="hs-shade" />
            <div className="hs-content">
              <div className="hs-meta">
                <span className="hs-chip">{s.category}</span>
                <span className="hs-date">
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>
                  {s.date}
                </span>
              </div>
              <h2 className="hs-title">
                <a href={s.href}>{s.title}</a>
              </h2>
              <a className="hs-cta" href={s.href} tabIndex={i === index ? 0 : -1}>
                Ətraflı oxu
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="hs-counter" aria-hidden="true">
        <strong>{pad(index + 1)}</strong>
        <span>/ {pad(count)}</span>
      </div>

      <div className="hs-bar">
        <div className="hs-progress" role="tablist" aria-label="Slaydı seçin">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`${i + 1}-ci slayd: ${s.title}`}
              className={"hs-seg" + (i < index ? " is-done" : "") + (i === index ? " is-active" : "")}
              onClick={() => go(i)}
            >
              <span key={i === index ? cycle : "s"} style={{ animationDuration: DURATION + "ms" }} />
            </button>
          ))}
        </div>
        <div className="hs-nav">
          <button type="button" className="hs-arrow" aria-label="Əvvəlki slayd" onClick={() => go(index - 1)}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 6-6 6 6 6" /></svg>
          </button>
          <button type="button" className="hs-arrow" aria-label="Növbəti slayd" onClick={() => go(index + 1)}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
