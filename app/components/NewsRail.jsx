"use client";
import { useRef } from "react";
import SmartLink from "./SmartLink";
import Ornament from "./Ornament";
import { news } from "../data/site";
import { Chevron } from "./Icons";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function NewsRail() {
  const list = useRef(null);
  return (
    <aside className="nr" aria-label="Son xəbərlər">
      <div className="nr-list" ref={list} tabIndex={0}>
        {news.map((n) => (
          <SmartLink key={n.title} href={n.href} className="nr-item">
            <span className="nr-thumb">
              <Ornament color="#FFFFFF" opacity={0.18} />
              <img src={BASE + "/logo.png"} alt="" />
              <span className="nr-tag">{n.tag}</span>
            </span>
            <span className="nr-text">
              <span className="nr-title">{n.title}</span>
              <span className="nr-date">{n.date}</span>
            </span>
          </SmartLink>
        ))}
      </div>
      <button type="button" className="nr-more" aria-label="Daha çox xəbər" onClick={() => list.current?.scrollBy({ top: 260, behavior: "smooth" })}>
        <Chevron width={22} height={22} />
      </button>
    </aside>
  );
}
