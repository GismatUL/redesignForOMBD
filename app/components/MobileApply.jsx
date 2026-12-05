import Link from "next/link";

export default function MobileApply() {
  return (
    <div style={{ boxSizing: "border-box", display: "flex", flexDirection: "column", fontFamily: "Inter, system-ui, sans-serif", color: "#0E1B2C", background: "#F3F6F9", minHeight: "100vh" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "#FFFFFF", borderBottom: "1px solid #E3E8EE" }}>
        <Link href="/" aria-label="Geri" style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid #D5DCE4", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0B2545" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 6-6 6 6 6" />
          </svg>
        </Link>
        {" "}
        <span style={{ fontSize: "17px", fontWeight: "700", flex: "1" }}>
          {"Onlayn müraciət"}
        </span>
        {" "}
        <span style={{ fontSize: "14px", fontWeight: "600", color: "#4A5565" }}>
          {"1 / 3"}
        </span>
      </header>
      {" "}
      <div style={{ height: "4px", background: "#E3E8EE" }}>
        <div style={{ width: "33%", height: "4px", background: "#0072A3" }} />
      </div>
      {" "}
      <form style={{ padding: "24px 16px", display: "flex", flexDirection: "column", gap: "18px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <h1 style={{ margin: "0", fontSize: "26px", fontWeight: "800", color: "#0B2545" }}>
            {"Şəxsi məlumatlar"}
          </h1>
          {" "}
          <p style={{ margin: "0", fontSize: "15px", color: "#4A5565", lineHeight: "1.5" }}>
            {"Sizinlə əlaqə saxlamaq üçün lazımdır."}
          </p>
        </div>
        {" "}
        <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
          {"Ad *"}
          <input type="text" style={{ height: "50px", border: "1px solid #C5CFDA", borderRadius: "10px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF" }} />
        </label>
        {" "}
        <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
          {"Soyad *"}
          <input type="text" style={{ height: "50px", border: "1px solid #C5CFDA", borderRadius: "10px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF" }} />
        </label>
        {" "}
        <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
          {"Ata adı"}
          <input type="text" style={{ height: "50px", border: "1px solid #C5CFDA", borderRadius: "10px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF" }} />
        </label>
        {" "}
        <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
          {"Mobil telefon *"}
          <input type="tel" placeholder="+994 __ ___ __ __" style={{ height: "50px", border: "1px solid #C5CFDA", borderRadius: "10px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF" }} />
        </label>
        {" "}
        <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
          {"E-poçt"}
          <input type="email" placeholder="ad@numune.az" style={{ height: "50px", border: "1px solid #C5CFDA", borderRadius: "10px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF" }} />
        </label>
        {" "}
        <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
          {"Yaşayış ünvanı *"}
          <input type="text" placeholder="Şəhər/rayon, küçə, ev" style={{ height: "50px", border: "1px solid #C5CFDA", borderRadius: "10px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF" }} />
        </label>
        {" "}
        <div style={{ background: "#E1EEF5", borderRadius: "12px", padding: "16px", display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "14px", lineHeight: "1.5", color: "#0B2545" }}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8h.01M11 12h1v5h1" />
          </svg>
          <span>
            {"Kömək lazımdırsa, "}
            <strong>
              {"916"}
            </strong>
            {" çağrı mərkəzinə zəng edin."}
          </span>
        </div>
      </form>
      {" "}
      <div style={{ flex: "1" }} />
      {" "}
      <div style={{ background: "#FFFFFF", borderTop: "1px solid #E3E8EE", padding: "16px", display: "flex", gap: "10px" }}>
        <button type="button" style={{ flex: "1", height: "52px", borderRadius: "10px", border: "1px solid #C5CFDA", background: "#FFFFFF", fontSize: "15px", fontWeight: "600", fontFamily: "inherit", color: "#0B2545" }}>
          {"Saxla"}
        </button>
        {" "}
        <button type="button" style={{ flex: "2", height: "52px", borderRadius: "10px", border: "0", background: "#0072A3", fontSize: "15px", fontWeight: "600", fontFamily: "inherit", color: "#FFFFFF" }}>
          {"Növbəti addım"}
        </button>
      </div>
    </div>
  );
}
