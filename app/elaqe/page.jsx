import Link from "next/link";
import MobileHeader from "../components/MobileHeader";

export const metadata = { title: "Əlaqə — Ombudsman" };

export default function ContactPage() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", color: "#0E1B2C", background: "#FFFFFF", minWidth: "0" }}>
      <div className="m-only">
        <MobileHeader />
      </div>
      {" "}
      <div className="d-only">
        <div style={{ background: "#0B2545", color: "#DCE6F2", fontSize: "13px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "10px 24px", display: "flex", flexWrap: "wrap", gap: "8px 24px", justifyContent: "space-between" }}>
            <span>
              {"Qaynar xətt: "}
              <strong style={{ color: "#FFFFFF" }}>
                {"916"}
              </strong>
              {" · B.e.–Cümə, 09:00–18:00"}
            </span>
            {" "}
            <span style={{ display: "flex", gap: "4px" }}>
              <a href="#" style={{ color: "#FFFFFF", fontWeight: "700", padding: "0 6px" }}>
                {"AZ"}
              </a>
              <a href="#" style={{ color: "#DCE6F2", padding: "0 6px" }}>
                {"EN"}
              </a>
            </span>
          </div>
        </div>
      </div>
      {" "}
      <div className="d-only">
        <header style={{ borderBottom: "1px solid #E3E8EE" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "18px 24px", display: "flex", flexWrap: "wrap", gap: "16px 32px", alignItems: "center", justifyContent: "space-between" }}>
            <Link href="/" style={{ display: "flex", gap: "14px", alignItems: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="Ombudsman loqosu" style={{ width: "64px", height: "52px", objectFit: "contain", flexShrink: "0" }} />
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "12px", fontWeight: "500", color: "#5A6778" }}>
                  {"Azərbaycan Respublikasının"}
                </span>
                <span style={{ fontSize: "16px", fontWeight: "700", color: "#0B2545" }}>
                  {"İnsan Hüquqları üzrə Müvəkkili (Ombudsman)"}
                </span>
              </div>
            </Link>
            {" "}
            <nav aria-label="Əsas menyu" style={{ display: "flex", flexWrap: "wrap", gap: "4px 26px", fontSize: "15px", fontWeight: "500" }}>
              <Link href="/haqqinda/">
                {"Ombudsman"}
              </Link>
              {" "}
              <a href="https://ombudsman.az/az/pages/41">
                {"Fəaliyyət"}
              </a>
              {" "}
              <a href="https://ombudsman.az/az/pages/165">
                {"Sənədlər"}
              </a>
              {" "}
              <Link href="/xeberler/">
                {"Xəbərlər"}
              </Link>
              {" "}
              <Link href="/elaqe/" aria-current="page" style={{ color: "#005A82", fontWeight: "700", borderBottom: "2px solid #005A82", paddingBottom: "4px" }}>
                {"Əlaqə"}
              </Link>
            </nav>
            {" "}
            <Link href="/muraciet/" style={{ background: "#0072A3", color: "#FFFFFF", fontWeight: "600", fontSize: "15px", padding: "12px 20px", borderRadius: "10px" }}>
              {"Müraciət et"}
            </Link>
          </div>
        </header>
      </div>
      {" "}
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "40px 24px 80px", display: "flex", flexDirection: "column", gap: "36px" }}>
        <nav aria-label="Naviqasiya zənciri" style={{ fontSize: "14px", color: "#5A6778", display: "flex", gap: "8px" }}>
          <Link href="/" style={{ color: "#005A82" }}>
            {"Ana səhifə"}
          </Link>
          <span aria-hidden="true">
            {"/"}
          </span>
          <span>
            {"Əlaqə"}
          </span>
        </nav>
        {" "}
        <h1 style={{ margin: "0", fontSize: "48px", fontWeight: "800", letterSpacing: "-0.02em", color: "#0B2545" }}>
          {"Əlaqə"}
        </h1>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
          <div style={{ background: "#0B2545", color: "#FFFFFF", borderRadius: "16px", padding: "26px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "#7FD3EA" }}>
              {"Qaynar xətt"}
            </span>
            <span style={{ fontSize: "44px", fontWeight: "800" }}>
              {"916"}
            </span>
            <span style={{ fontSize: "14px", color: "#C9D6E5" }}>
              {"Çağrı mərkəzi"}
            </span>
          </div>
          {" "}
          <div style={{ background: "#F3F6F9", borderRadius: "16px", padding: "26px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "#005A82" }}>
              {"Telefon / faks"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700" }}>
              {"(+99412) 493 74 22"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700" }}>
              {"(+99412) 498 23 65"}
            </span>
          </div>
          {" "}
          <div style={{ background: "#F3F6F9", borderRadius: "16px", padding: "26px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "#005A82" }}>
              {"E-poçt"}
            </span>
            <a href="mailto:ombudsman@ombudsman.az" style={{ fontSize: "17px", fontWeight: "700" }}>
              {"ombudsman@ombudsman.az"}
            </a>
            <a href="mailto:apparat@ombudsman.az" style={{ fontSize: "17px", fontWeight: "700" }}>
              {"apparat@ombudsman.az"}
            </a>
            <span style={{ fontSize: "13px", color: "#5A6778" }}>
              {"müraciətlər üçün"}
            </span>
          </div>
          {" "}
          <div style={{ background: "#F3F6F9", borderRadius: "16px", padding: "26px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "#005A82" }}>
              {"Qəbul saatları"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700" }}>
              {"Bazar ertəsi – Cümə"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700" }}>
              {"09:00 – 18:00"}
            </span>
          </div>
        </div>
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
          <div style={{ flex: "999 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
            <iframe title="Xəritə — Hökumət evi, Bakı" src="https://www.openstreetmap.org/export/embed.html?bbox=49.8455%2C40.3680%2C49.8625%2C40.3770&layer=mapnik&marker=40.37265%2C49.85400" loading="lazy" style={{ aspectRatio: "16 / 10", width: "100%", borderRadius: "18px", border: "1px solid #E3E8EE", display: "block" }} />
            {" "}
            <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0", marginTop: "2px" }}>
                <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              <span style={{ fontSize: "16px", lineHeight: "1.6" }}>
                {"AZ 1000, Bakı şəhəri, Üzeyir Hacıbəyli küç. 80, Hökumət evi, II Ala qapı (Vətəndaşların Qəbul Mərkəzi)"}
              </span>
            </div>
          </div>
          {" "}
          <form style={{ flex: "1 1 360px", minWidth: "0", border: "1px solid #E3E8EE", borderRadius: "18px", padding: "28px", display: "flex", flexDirection: "column", gap: "16px", boxSizing: "border-box" }}>
            <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>
              {"Sual göndərin"}
            </h2>
            {" "}
            <p style={{ margin: "0", fontSize: "14px", color: "#4A5565", lineHeight: "1.55" }}>
              {"Şikayət üçün "}
              <Link href="/muraciet/" style={{ color: "#005A82", fontWeight: "600" }}>
                {"onlayn müraciət formasından"}
              </Link>
              {" istifadə edin."}
            </p>
            {" "}
            <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
              {"Ad, soyad"}
              <input type="text" style={{ height: "48px", border: "1px solid #C5CFDA", borderRadius: "10px", padding: "0 14px", fontSize: "15px", fontFamily: "inherit" }} />
            </label>
            {" "}
            <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
              {"E-poçt"}
              <input type="email" style={{ height: "48px", border: "1px solid #C5CFDA", borderRadius: "10px", padding: "0 14px", fontSize: "15px", fontFamily: "inherit" }} />
            </label>
            {" "}
            <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
              {"Sualınız"}
              <textarea rows={4} style={{ border: "1px solid #C5CFDA", borderRadius: "10px", padding: "12px 14px", fontSize: "15px", fontFamily: "inherit" }} />
            </label>
            {" "}
            <button type="submit" style={{ height: "50px", borderRadius: "10px", border: "0", background: "#0072A3", color: "#FFFFFF", fontSize: "15px", fontWeight: "600", fontFamily: "inherit", cursor: "pointer" }}>
              {"Göndər"}
            </button>
          </form>
        </div>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", paddingTop: "16px" }}>
          <h2 style={{ margin: "0", fontSize: "28px", fontWeight: "700" }}>
            {"Regional mərkəzlər"}
          </h2>
          {" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "12px" }}>
            <div style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "18px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <strong style={{ fontSize: "16px" }}>
                {"Gəncə — Qərb"}
              </strong>
              <span style={{ fontSize: "14px", color: "#5A6778", lineHeight: "1.5" }}>
                {"Gəncə, Heydər Əliyev meydanı, inzibati bina, 1-ci mərtəbə, AZ 2000 · (022) 266-05-65"}
              </span>
            </div>
            {" "}
            <div style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "18px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <strong style={{ fontSize: "16px" }}>
                {"Şəki — Şimal-Qərb"}
              </strong>
              <span style={{ fontSize: "14px", color: "#5A6778", lineHeight: "1.5" }}>
                {"Şəki ASAN Xidməti, Zərifə Əliyeva küç. 104, AZ 5500 · (02424) 4-01-33"}
              </span>
            </div>
            {" "}
            <div style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "18px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <strong style={{ fontSize: "16px" }}>
                {"Masallı — Cənub"}
              </strong>
              <span style={{ fontSize: "14px", color: "#5A6778", lineHeight: "1.5" }}>
                {"Masallı, Heydər Əliyev pr., “ASAN həyat” kompleksi, AZ 4400 · (025) 215 19 16"}
              </span>
            </div>
            {" "}
            <div style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "18px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <strong style={{ fontSize: "16px" }}>
                {"Quba — Şimal"}
              </strong>
              <span style={{ fontSize: "14px", color: "#5A6778", lineHeight: "1.5" }}>
                {"Quba, Yusif Qasımov küç. 68, AZ 4000 · (02333) 5-15-99"}
              </span>
            </div>
            {" "}
            <div style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "18px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <strong style={{ fontSize: "16px" }}>
                {"Qarabağ"}
              </strong>
              <span style={{ fontSize: "14px", color: "#5A6778", lineHeight: "1.5" }}>
                {"Tezliklə fəaliyyətə başlayacaq"}
              </span>
            </div>
            {" "}
            <div style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "18px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <strong style={{ fontSize: "16px" }}>
                {"Naxçıvan"}
              </strong>
              <span style={{ fontSize: "14px", color: "#5A6778", lineHeight: "1.5" }}>
                {"Naxçıvan şəhəri, Atatürk küç. 8, AZ 7000"}
              </span>
            </div>
          </div>
        </div>
      </div>
      {" "}
      <footer style={{ background: "#0B2545", color: "#C9D6E5" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "40px 24px", display: "flex", flexWrap: "wrap", gap: "16px 40px", justifyContent: "space-between", fontSize: "14px" }}>
          <span>
            {"Facebook · Instagram · X · YouTube · Telegram · WhatsApp"}
          </span>
          {" "}
          <span>
            {"© 2002–2026 Ombudsman. Bütün hüquqlar qorunur."}
          </span>
        </div>
      </footer>
    </div>
  );
}
