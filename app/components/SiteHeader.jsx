"use client";
import { useState } from "react";
import SmartLink from "./SmartLink";
import { nav } from "../data/site";
import { Chevron, Search, Phone, Eye, Lock, Globe } from "./Icons";
import Ornament from "./Ornament";
import Social from "./Social";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

function Flag() {
  return (
    <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true" style={{ borderRadius: 2, flexShrink: 0 }}>
      <rect width="22" height="14" fill="#00B5E2" />
      <rect y="4.67" width="22" height="4.67" fill="#EF3340" />
      <rect y="9.33" width="22" height="4.67" fill="#509E2F" />
      <circle cx="10.2" cy="7" r="1.9" fill="#fff" />
      <circle cx="10.75" cy="7" r="1.55" fill="#EF3340" />
      <path d="M12.6 5.9l.25.6.65.05-.5.42.16.63-.56-.34-.56.34.16-.63-.5-.42.65-.05z" fill="#fff" />
    </svg>
  );
}

export default function SiteHeader({ active }) {
  const [gov, setGov] = useState(false);
  return (
    <div className="sh">
      <div className="sh-gov">
        <div className="sh-wrap sh-gov-row">
          <Flag />
          <span>Azərbaycan Respublikasının rəsmi dövlət platforması</span>
          <button type="button" className="sh-gov-toggle" aria-expanded={gov} onClick={() => setGov((v) => !v)}>
            Rəsmi veb-saytları necə tanımaq olar? <Chevron style={{ transform: gov ? "rotate(180deg)" : "none", transition: "transform .2s" }} />
          </button>
        </div>
        <div className={"sh-gov-panel" + (gov ? " is-open" : "")} hidden={!gov}>
          <div className="sh-wrap sh-gov-grid">
            <div><Globe /><p><strong>Rəsmi saytlar .gov.az domenindən istifadə edir</strong><br />Dövlət orqanlarının saytlarının ünvanı .gov.az ilə bitir.</p></div>
            <div><Lock /><p><strong>Təhlükəsiz saytlar HTTPS protokolundan istifadə edir</strong><br />Ünvan sətrindəki kilid işarəsi əlaqənin şifrələndiyini göstərir.</p></div>
          </div>
        </div>
      </div>

      <div className="sh-util">
        <div className="sh-wrap sh-util-row">
          <Social className="soc soc--util" size={16} />
          <a href="tel:916" className="sh-hot"><Phone width={16} height={16} /> Qaynar xətt <strong>916</strong></a>
          <span className="sh-sep" />
          <a href="#" className="sh-lang is-on">AZ</a>
          <a href="#" className="sh-lang">EN</a>
          <a href="#" className="sh-ico" aria-label="Əlçatan versiya"><Eye /></a>
          <a href="#" className="sh-ico" aria-label="Axtarış"><Search /></a>
        </div>
      </div>

      <header className="sh-main">
        <Ornament className="sh-pattern" color="#FFFFFF" opacity={0.55} />
        <div className="sh-wrap sh-main-row">
          <SmartLink href="/" className="sh-brand">
            <img src={BASE + "/logo.png"} alt="" width="62" height="50" />
            <span>
              <span className="sh-brand-top">Azərbaycan Respublikasının</span>
              <span className="sh-brand-name">İnsan Hüquqları üzrə Müvəkkili (Ombudsman)</span>
            </span>
          </SmartLink>
          <nav aria-label="Əsas menyu" className="sh-nav">
            {nav.map((n) => (
              <div key={n.label} className={"sh-item" + ((active && n.key === active) || (active === "home" && n.href === "/") ? " is-active" : "")}>
                <SmartLink href={n.href} className="sh-link" aria-current={(active && n.key === active) || (active === "home" && n.href === "/") ? "page" : undefined}>
                  {n.label}
                  {n.items && <Chevron />}
                </SmartLink>
                {n.items && (
                  <div className="sh-drop">
                    {n.items.map((i) => (
                      <SmartLink key={i.label} href={i.href}>{i.label}</SmartLink>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <SmartLink href="/muraciet/" className="sh-cta">Müraciət et</SmartLink>
        </div>
      </header>
    </div>
  );
}
