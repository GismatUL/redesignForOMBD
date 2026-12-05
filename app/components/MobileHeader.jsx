import Link from "next/link";
import MenuButton from "./MenuButton";

export default function MobileHeader() {
  return (
    <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderBottom: "1px solid #E3E8EE", gap: "12px", background: "#FFFFFF" }}>
      <Link href="/" style={{ display: "flex", gap: "10px", alignItems: "center", minWidth: "0" }}>
        <div style={{ width: "40px", height: "40px", borderRadius: "50%", border: "2px dashed #9AA8B8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "8px", fontWeight: "600", color: "#5A6778", flexShrink: "0" }}>
          {"LOQO"}
        </div>
        {" "}
        <span style={{ fontSize: "15px", fontWeight: "800", color: "#0B2545" }}>
          {"Ombudsman"}
        </span>
      </Link>
      {" "}
      <div style={{ display: "flex", gap: "8px" }}>
        <a href="#" aria-label="Qaynar xətt 916" style={{ height: "44px", padding: "0 12px", borderRadius: "10px", background: "#E1EEF5", display: "flex", alignItems: "center", gap: "6px", fontWeight: "700", fontSize: "15px", color: "#005A82" }}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
          </svg>
          {"916"}
        </a>
        {" "}
        <MenuButton aria-label="Menyunu aç" style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid #D5DCE4", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0B2545" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </MenuButton>
      </div>
    </header>
  );
}
