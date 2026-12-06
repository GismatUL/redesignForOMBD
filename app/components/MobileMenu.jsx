"use client";
import Link from "next/link";

export default function MobileMenu({ onClose }) {
  return (
    <div className="mm" role="dialog" aria-modal="true" aria-label="Menyu"
      style={{ position: "fixed", inset: 0, zIndex: 1000, overflowY: "auto", background: "#0B2545" }}
      onClick={(e) => { const a = e.target.closest("a"); if (a && a.getAttribute("href") !== "#") onClose(); }}>
      <div style={{ boxSizing: "border-box", display: "flex", flexDirection: "column", fontFamily: "'Nunito Sans', 'Segoe UI', system-ui, sans-serif", color: "#FFFFFF", background: "#4B5D8A", minHeight: "100%" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderBottom: "1px solid #6578A3" }}>
          <span style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="Ombudsman loqosu" style={{ width: "49px", height: "40px", objectFit: "contain", flexShrink: "0" }} />
            <span style={{ fontSize: "15px", fontWeight: "800" }}>
              {"Ombudsman"}
            </span>
          </span>
          {" "}
          <a href="#" onClick={(e) => { e.preventDefault(); onClose(); }} aria-label="Menyunu bağla" style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid #8291B8", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </a>
        </header>
        {" "}
        <nav aria-label="Əsas menyu" style={{ display: "flex", flexDirection: "column", padding: "8px 20px" }}>
          <Link href="/" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 0", borderBottom: "1px solid #6578A3", fontSize: "19px", fontWeight: "600" }}>
            {"Ana səhifə"}
          </Link>
          {" "}
          <Link href="/haqqinda/" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 0", borderBottom: "1px solid #6578A3", fontSize: "19px", fontWeight: "600" }}>
            {"Ombudsman"}
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D3DCF0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </Link>
          {" "}
          <a href="#" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 0", borderBottom: "1px solid #6578A3", fontSize: "19px", fontWeight: "600" }}>
            {"Fəaliyyət"}
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D3DCF0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </a>
          {" "}
          <a href="#" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 0", borderBottom: "1px solid #6578A3", fontSize: "19px", fontWeight: "600" }}>
            {"Sənədlər"}
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D3DCF0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </a>
          {" "}
          <Link href="/xeberler/" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 0", borderBottom: "1px solid #6578A3", fontSize: "19px", fontWeight: "600" }}>
            {"Xəbərlər və media"}
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D3DCF0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </Link>
          {" "}
          <a href="#" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 0", borderBottom: "1px solid #6578A3", fontSize: "19px", fontWeight: "600" }}>
            {"Regional mərkəzlər"}
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D3DCF0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </a>
          {" "}
          <Link href="/elaqe/" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 0", fontSize: "19px", fontWeight: "600" }}>
            {"Əlaqə"}
          </Link>
        </nav>
        {" "}
        <div style={{ flex: "1" }} />
        {" "}
        <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <Link href="/muraciet/" style={{ background: "#6D80AC", fontWeight: "600", fontSize: "16px", padding: "15px", borderRadius: "10px", textAlign: "center" }}>
            {"Müraciət et"}
          </Link>
          {" "}
          <a href="tel:916" style={{ border: "1px solid #8291B8", fontWeight: "600", fontSize: "16px", padding: "15px", borderRadius: "10px", textAlign: "center" }}>
            {"Zəng et: 916"}
          </a>
          {" "}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "8px", fontSize: "14px", color: "#E3E8F4" }}>
            <span style={{ display: "flex", gap: "4px" }}>
              <a href="#" style={{ fontWeight: "700", padding: "10px 8px" }}>
                {"AZ"}
              </a>
              <a href="#" style={{ color: "#E3E8F4", padding: "10px 8px" }}>
                {"EN"}
              </a>
            </span>
            {" "}
            <a href="#" style={{ color: "#E3E8F4", padding: "10px 0" }}>
              {"Əlçatan versiya"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
