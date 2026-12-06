"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { slides } from "../data/slides";
import Ornament from "./Ornament";
import { Calendar } from "./Icons";

const DURATION = 6500;
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [cycle, setCycle] = useState(0);
  const startX = useRef(null);
  const count = slides.length;
  const paused = hovered || focused || hidden;

  const go = useCallback((i) => { setIndex(((i % count) + count) % count); setCycle((c) => c + 1); }, [count]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener("change", set);
    const vis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => { mq.removeEventListener("change", set); document.removeEventListener("visibilitychange", vis); };
  }, []);

  useEffect(() => {
    if (paused || reduced) return undefined;
    const t = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(t);
  }, [index, paused, reduced, go, cycle]);

  return (
    <section
      className={"ts" + (paused ? " ts--paused" : "")}
      aria-roledescription="carousel"
      aria-label="Əsas xəbərlər"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      onKeyDown={(e) => { if (e.key === "ArrowLeft") go(index - 1); if (e.key === "ArrowRight") go(index + 1); }}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current == null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      {slides.map((s, i) => (
        <article key={s.id} className={"ts-slide" + (i === index ? " is-active" : "")} role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${count}`} aria-hidden={i !== index} inert={i !== index}>
          <div className="ts-media">
            {s.image ? (
              <img src={s.image.startsWith("/") ? BASE + s.image : s.image} alt="" />
            ) : (
              <div className="ts-fallback">
                <Ornament color="#FFFFFF" opacity={0.12} />
                <img src={BASE + "/logo.png"} alt="" />
              </div>
            )}
          </div>
          <div className="ts-shade" />
          <div className="ts-content">
            <h2 className="ts-title"><a href={s.href}>{s.title}</a></h2>
            <p className="ts-meta"><Calendar /> {s.date} <span aria-hidden="true">•</span> {s.category}</p>
          </div>
        </article>
      ))}

      <button type="button" className="ts-arrow ts-prev" aria-label="Əvvəlki slayd" onClick={() => go(index - 1)}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 6-6 6 6 6" /></svg>
      </button>
      <button type="button" className="ts-arrow ts-next" aria-label="Növbəti slayd" onClick={() => go(index + 1)}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
      </button>

      <div className="ts-dots" role="tablist" aria-label="Slaydı seçin">
        {slides.map((s, i) => (
          <button key={s.id} type="button" role="tab" aria-selected={i === index} aria-label={`${i + 1}-ci slayd: ${s.title}`} className={"ts-dot" + (i === index ? " is-active" : "")} onClick={() => go(i)}>
            <span key={i === index ? cycle : "s"} style={{ animationDuration: DURATION + "ms" }} />
          </button>
        ))}
      </div>
    </section>
  );
}
