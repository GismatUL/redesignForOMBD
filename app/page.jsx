import Link from "next/link";
import MobileHome from "./components/MobileHome";

export default function HomePage() {
  return (
    <>
      <div className="d-only">
        <div style={{ fontFamily: "Inter, system-ui, sans-serif", color: "#0E1B2C", background: "#FFFFFF", minWidth: "0" }}>
          <div style={{ background: "#0B2545", color: "#DCE6F2", fontSize: "13px" }}>
            <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "10px 24px", display: "flex", flexWrap: "wrap", gap: "12px 28px", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", alignItems: "center" }}>
                <span style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7FD3EA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                  </svg>
                  {"Qaynar xətt: "}
                  <strong style={{ color: "#FFFFFF" }}>
                    {"916"}
                  </strong>
                </span>
                {" "}
                <span>
                  {"Vətəndaşların qəbulu: B.e.–Cümə, 09:00–18:00"}
                </span>
              </div>
              {" "}
              <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
                <a href="#" style={{ color: "#DCE6F2" }}>
                  {"Əlçatan versiya"}
                </a>
                {" "}
                <a href="https://ombudsman.az/az/live" style={{ color: "#DCE6F2" }}>
                  {"Canlı yayım"}
                </a>
                {" "}
                <span style={{ display: "flex", gap: "4px" }}>
                  <a href="#" style={{ color: "#FFFFFF", fontWeight: "700", padding: "2px 6px" }}>
                    {"AZ"}
                  </a>
                  <a href="#" style={{ color: "#DCE6F2", padding: "2px 6px" }}>
                    {"EN"}
                  </a>
                </span>
              </div>
            </div>
          </div>
          {" "}
          <header style={{ borderBottom: "1px solid #E3E8EE", background: "#FFFFFF" }}>
            <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "18px 24px", display: "flex", flexWrap: "wrap", gap: "16px 24px", alignItems: "center", justifyContent: "space-between" }}>
              <a href="#" style={{ display: "flex", gap: "14px", alignItems: "center", minWidth: "0" }}>
                <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="Ombudsman loqosu" style={{ width: "64px", height: "52px", objectFit: "contain", flexShrink: "0" }} />
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "12px", fontWeight: "500", color: "#5A6778", letterSpacing: "0.02em" }}>
                    {"Azərbaycan Respublikasının"}
                  </span>
                  {" "}
                  <span style={{ fontSize: "16px", fontWeight: "700", color: "#0B2545", lineHeight: "1.25" }}>
                    {"İnsan Hüquqları üzrə Müvəkkili (Ombudsman)"}
                  </span>
                </div>
              </a>
              {" "}
              <nav aria-label="Əsas menyu" style={{ display: "flex", flexWrap: "wrap", gap: "4px 22px", alignItems: "center", fontSize: "15px", fontWeight: "500" }}>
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
                <Link href="/elaqe/">
                  {"Regional mərkəzlər"}
                </Link>
                {" "}
                <Link href="/elaqe/">
                  {"Əlaqə"}
                </Link>
              </nav>
              {" "}
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <button type="button" aria-label="Axtarış" style={{ width: "44px", height: "44px", border: "1px solid #D5DCE4", borderRadius: "10px", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B2545" strokeWidth="2" strokeLinecap="round">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                  </svg>
                </button>
                {" "}
                <Link href="/muraciet/" style={{ background: "#0072A3", color: "#FFFFFF", fontWeight: "600", fontSize: "15px", padding: "12px 20px", borderRadius: "10px", minHeight: "44px", boxSizing: "border-box", display: "flex", alignItems: "center" }}>
                  {"Müraciət et"}
                </Link>
              </div>
            </div>
          </header>
          {" "}
          <section style={{ background: "#0B2545", color: "#FFFFFF" }}>
            <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "72px 24px 80px", display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "stretch" }}>
              <div style={{ flex: "999 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px", justifyContent: "center" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#7FD3EA" }}>
                  {"İnsan hüquqlarının müdafiəsi"}
                </span>
                {" "}
                <h1 style={{ margin: "0", fontSize: "56px", lineHeight: "1.08", fontWeight: "800", letterSpacing: "-0.02em" }}>
                  {"Hüququnuz pozulubsa, susmayın — bizə müraciət edin."}
                </h1>
                {" "}
                <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", color: "#C9D6E5", maxWidth: "600px" }}>
                  {"Ombudsman dövlət və bələdiyyə orqanları, vəzifəli şəxslər tərəfindən insan hüquqlarının pozulması ilə bağlı şikayətlərə baxır və pozulmuş hüquqların bərpasına kömək edir."}
                </p>
                {" "}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "8px" }}>
                  <Link href="/muraciet/" style={{ background: "#0072A3", color: "#FFFFFF", fontWeight: "600", fontSize: "16px", padding: "15px 26px", borderRadius: "10px", display: "flex", gap: "10px", alignItems: "center" }}>
                    {"Onlayn müraciət et"}
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                  {" "}
                  <a href="#" style={{ color: "#FFFFFF", border: "1px solid #4C6787", fontWeight: "600", fontSize: "16px", padding: "15px 26px", borderRadius: "10px" }}>
                    {"Hüquqlarınızı öyrənin"}
                  </a>
                </div>
              </div>
              {" "}
              <div style={{ flex: "1 1 360px", minWidth: "0", background: "#FFFFFF", color: "#0E1B2C", borderRadius: "18px", padding: "28px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <h2 style={{ margin: "0 0 10px", fontSize: "18px", fontWeight: "700" }}>
                  {"Müraciət yolları"}
                </h2>
                {" "}
                <a href="https://www.e-gov.az" style={{ display: "flex", gap: "14px", alignItems: "center", padding: "14px", borderRadius: "12px", background: "#F3F6F9" }}>
                  <span style={{ width: "42px", height: "42px", borderRadius: "10px", background: "#E1EEF5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="14" rx="2" />
                      <path d="M8 21h8M12 18v3" />
                    </svg>
                  </span>
                  {" "}
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px", flex: "1" }}>
                    <strong style={{ fontSize: "15px" }}>
                      {"e-Hökumət portalı ilə"}
                    </strong>
                    <span style={{ fontSize: "13px", color: "#5A6778" }}>
                      {"ASAN İmza və ya SİMA ilə giriş"}
                    </span>
                  </span>
                </a>
                {" "}
                <Link href="/muraciet/" style={{ display: "flex", gap: "14px", alignItems: "center", padding: "14px", borderRadius: "12px", background: "#F3F6F9" }}>
                  <span style={{ width: "42px", height: "42px", borderRadius: "10px", background: "#E1EEF5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                      <path d="M14 3v6h6M8 13h8M8 17h5" />
                    </svg>
                  </span>
                  {" "}
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px", flex: "1" }}>
                    <strong style={{ fontSize: "15px" }}>
                      {"Birbaşa müraciət"}
                    </strong>
                    <span style={{ fontSize: "13px", color: "#5A6778" }}>
                      {"Sayt üzərindən şikayət formu"}
                    </span>
                  </span>
                </Link>
                {" "}
                <a href="#" style={{ display: "flex", gap: "14px", alignItems: "center", padding: "14px", borderRadius: "12px", background: "#F3F6F9" }}>
                  <span style={{ width: "42px", height: "42px", borderRadius: "10px", background: "#E1EEF5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 8h.01M11 12h1v5h1" />
                    </svg>
                  </span>
                  {" "}
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px", flex: "1" }}>
                    <strong style={{ fontSize: "15px" }}>
                      {"Məlumat sorğusu"}
                    </strong>
                    <span style={{ fontSize: "13px", color: "#5A6778" }}>
                      {"Məlumat əldə etmək hüququ"}
                    </span>
                  </span>
                </a>
                {" "}
                <a href="#" style={{ display: "flex", gap: "14px", alignItems: "center", padding: "14px", borderRadius: "12px", background: "#F3F6F9" }}>
                  <span style={{ width: "42px", height: "42px", borderRadius: "10px", background: "#E1EEF5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                    </svg>
                  </span>
                  {" "}
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px", flex: "1" }}>
                    <strong style={{ fontSize: "15px" }}>
                      {"Çağrı mərkəzi — 916"}
                    </strong>
                    <span style={{ fontSize: "13px", color: "#5A6778" }}>
                      {"Şifahi müraciət və məsləhət"}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </section>
          {" "}
          <section style={{ background: "#F3F6F9" }}>
            <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "64px 24px", display: "flex", flexDirection: "column", gap: "28px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <h2 style={{ margin: "0", fontSize: "32px", fontWeight: "700", letterSpacing: "-0.01em" }}>
                    {"Kimin hüquqlarını müdafiə edirik"}
                  </h2>
                  {" "}
                  <p style={{ margin: "0", fontSize: "16px", color: "#4A5565" }}>
                    {"Həssas qruplar üzrə xüsusi istiqamətlər"}
                  </p>
                </div>
                {" "}
                <a href="#" style={{ fontWeight: "600", fontSize: "15px", color: "#005A82" }}>
                  {"Bütün fəaliyyət istiqamətləri →"}
                </a>
              </div>
              {" "}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
                <a href="https://ombudsman.az/az/pages/18" style={{ background: "#FFFFFF", border: "1px solid #E3E8EE", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontSize: "17px", fontWeight: "700", color: "#0B2545" }}>
                    {"Uşaqlar"}
                  </span>
                  <span style={{ fontSize: "14px", color: "#4A5565", lineHeight: "1.5" }}>
                    {"Uşaq hüquqları və uşaqlarla bağlı müraciətlər"}
                  </span>
                </a>
                {" "}
                <a href="https://ombudsman.az/az/pages/17" style={{ background: "#FFFFFF", border: "1px solid #E3E8EE", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontSize: "17px", fontWeight: "700", color: "#0B2545" }}>
                    {"Qadınlar"}
                  </span>
                  <span style={{ fontSize: "14px", color: "#4A5565", lineHeight: "1.5" }}>
                    {"Gender bərabərliyi və qadın hüquqları"}
                  </span>
                </a>
                {" "}
                <a href="https://ombudsman.az/az/pages/20" style={{ background: "#FFFFFF", border: "1px solid #E3E8EE", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontSize: "17px", fontWeight: "700", color: "#0B2545" }}>
                    {"Əlilliyi olan şəxslər"}
                  </span>
                  <span style={{ fontSize: "14px", color: "#4A5565", lineHeight: "1.5" }}>
                    {"Əlçatanlıq və bərabər imkanlar"}
                  </span>
                </a>
                {" "}
                <a href="https://ombudsman.az/az/pages/19" style={{ background: "#FFFFFF", border: "1px solid #E3E8EE", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontSize: "17px", fontWeight: "700", color: "#0B2545" }}>
                    {"Yaşlılar"}
                  </span>
                  <span style={{ fontSize: "14px", color: "#4A5565", lineHeight: "1.5" }}>
                    {"Yaşlı vətəndaşların sosial hüquqları"}
                  </span>
                </a>
                {" "}
                <a href="https://ombudsman.az/az/pages/16" style={{ background: "#FFFFFF", border: "1px solid #E3E8EE", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontSize: "17px", fontWeight: "700", color: "#0B2545" }}>
                    {"Hərbi qulluqçular"}
                  </span>
                  <span style={{ fontSize: "14px", color: "#4A5565", lineHeight: "1.5" }}>
                    {"Hərbçilərin hüquqlarının müdafiəsi"}
                  </span>
                </a>
                {" "}
                <a href="https://ombudsman.az/az/pages/21" style={{ background: "#FFFFFF", border: "1px solid #E3E8EE", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontSize: "17px", fontWeight: "700", color: "#0B2545" }}>
                    {"Şəhid ailələri və veteranlar"}
                  </span>
                  <span style={{ fontSize: "14px", color: "#4A5565", lineHeight: "1.5" }}>
                    {"Sosial müdafiə və dəstək"}
                  </span>
                </a>
                {" "}
                <a href="https://ombudsman.az/az/pages/15" style={{ background: "#FFFFFF", border: "1px solid #E3E8EE", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontSize: "17px", fontWeight: "700", color: "#0B2545" }}>
                    {"Azadlıqdan məhrum edilmiş şəxslər"}
                  </span>
                  <span style={{ fontSize: "14px", color: "#4A5565", lineHeight: "1.5" }}>
                    {"Saxlanılma yerlərində hüquqların təmini"}
                  </span>
                </a>
                {" "}
                <a href="https://ombudsman.az/az/pages/14" style={{ background: "#FFFFFF", border: "1px solid #E3E8EE", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontSize: "17px", fontWeight: "700", color: "#0B2545" }}>
                    {"Qaçqınlar və miqrantlar"}
                  </span>
                  <span style={{ fontSize: "14px", color: "#4A5565", lineHeight: "1.5" }}>
                    {"Məcburi köçkünlər, qaçqınlar, miqrantlar"}
                  </span>
                </a>
              </div>
            </div>
          </section>
          {" "}
          <section>
            <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "72px 24px", display: "flex", flexDirection: "column", gap: "28px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "space-between", alignItems: "flex-end" }}>
                <h2 style={{ margin: "0", fontSize: "32px", fontWeight: "700", letterSpacing: "-0.01em" }}>
                  {"Xəbərlər"}
                </h2>
                {" "}
                <Link href="/xeberler/" style={{ fontWeight: "600", fontSize: "15px", color: "#005A82" }}>
                  {"Bütün xəbərlər →"}
                </Link>
              </div>
              {" "}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
                <Link href="/xeber/" style={{ flex: "999 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ aspectRatio: "16 / 9", borderRadius: "16px", background: "linear-gradient(135deg, #0B2545 0%, #1D4E89 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
                  </div>
                  {" "}
                  <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
                    {"04.12.2026 · Beynəlxalq əməkdaşlıq"}
                  </span>
                  {" "}
                  <span style={{ fontSize: "26px", fontWeight: "700", lineHeight: "1.3", color: "#0B2545" }}>
                    {"Azərbaycan və Albaniya Ombudsmanları əməkdaşlığın genişləndirilməsi məsələlərini müzakirə ediblər"}
                  </span>
                </Link>
                {" "}
                <div style={{ flex: "1 1 340px", minWidth: "0", display: "flex", flexDirection: "column" }}>
                  <a href="https://ombudsman.az/az/news/2626" style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "18px 0", borderBottom: "1px solid #E3E8EE" }}>
                    <span style={{ fontSize: "13px", color: "#5A6778" }}>
                      {"04.12.2026 · Əlilliyi olan şəxslər"}
                    </span>
                    <span style={{ fontSize: "16px", fontWeight: "600", lineHeight: "1.45", color: "#0B2545" }}>
                      {"Beynəlxalq Əlilliyi olan Şəxslər Günü ilə bağlı tədbir keçirilib"}
                    </span>
                  </a>
                  {" "}
                  <a href="https://ombudsman.az/az/news/2627" style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "18px 0", borderBottom: "1px solid #E3E8EE" }}>
                    <span style={{ fontSize: "13px", color: "#5A6778" }}>
                      {"04.12.2026 · Beynəlxalq əməkdaşlıq"}
                    </span>
                    <span style={{ fontSize: "16px", fontWeight: "600", lineHeight: "1.45", color: "#0B2545" }}>
                      {"Ombudsman Aparatında Beynəlxalq Dekolonizasiya Cəbhəsinin nümayəndə heyəti ilə görüş keçirilib"}
                    </span>
                  </a>
                  {" "}
                  <a href="https://ombudsman.az/az/news/2625" style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "18px 0", borderBottom: "1px solid #E3E8EE" }}>
                    <span style={{ fontSize: "13px", color: "#5A6778" }}>
                      {"03.12.2026 · Milli Preventiv Mexanizm"}
                    </span>
                    <span style={{ fontSize: "16px", fontWeight: "600", lineHeight: "1.45", color: "#0B2545" }}>
                      {"Milli Preventiv Mexanizm fəaliyyəti çərçivəsində Penitensiar Xidmətin 7 saylı cəzaçəkmə müəssisəsinə başçəkmə keçirilib"}
                    </span>
                  </a>
                  {" "}
                  <a href="https://ombudsman.az/az/news/2624" style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "18px 0", borderBottom: "1px solid #E3E8EE" }}>
                    <span style={{ fontSize: "13px", color: "#5A6778" }}>
                      {"02.12.2026 · Beynəlxalq əməkdaşlıq"}
                    </span>
                    <span style={{ fontSize: "16px", fontWeight: "600", lineHeight: "1.45", color: "#0B2545" }}>
                      {"Ombudsman Səbinə Əliyeva AOA-nın 30 illiyinə həsr olunmuş Beynəlxalq Sammitdə və İdarə Heyətinin 27-ci iclasında iştirak edib"}
                    </span>
                  </a>
                  {" "}
                  <a href="https://ombudsman.az/az/news/2623" style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "18px 0" }}>
                    <span style={{ fontSize: "13px", color: "#5A6778" }}>
                      {"01.12.2026 · Beynəlxalq əməkdaşlıq"}
                    </span>
                    <span style={{ fontSize: "16px", fontWeight: "600", lineHeight: "1.45", color: "#0B2545" }}>
                      {"Azərbaycan və Honkonq ombudsmanları arasında Anlaşma Memorandumu imzalanıb"}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </section>
          {" "}
          <section style={{ background: "#F3F6F9" }}>
            <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "64px 24px", display: "flex", flexDirection: "column", gap: "28px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <h2 style={{ margin: "0", fontSize: "32px", fontWeight: "700", letterSpacing: "-0.01em" }}>
                  {"Xüsusi mandatlar"}
                </h2>
                {" "}
                <p style={{ margin: "0", fontSize: "16px", color: "#4A5565", maxWidth: "640px" }}>
                  {"Ombudsmana qanunla həvalə edilmiş monitorinq və nəzarət funksiyaları"}
                </p>
              </div>
              {" "}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
                <a href="https://ombudsman.az/az/category/news/9" style={{ background: "#0B2545", color: "#FFFFFF", borderRadius: "14px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px", minHeight: "170px", boxSizing: "border-box" }}>
                  <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.1em", color: "#7FD3EA" }}>
                    {"MPM"}
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.35" }}>
                    {"Milli Preventiv Mexanizm"}
                  </span>
                  <span style={{ fontSize: "14px", color: "#C9D6E5", lineHeight: "1.5" }}>
                    {"İşgəncə və digər qəddar rəftarın qarşısının alınması"}
                  </span>
                </a>
                {" "}
                <a href="https://ombudsman.az/az/pages/167" style={{ background: "#0B2545", color: "#FFFFFF", borderRadius: "14px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px", minHeight: "170px", boxSizing: "border-box" }}>
                  <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.1em", color: "#7FD3EA" }}>
                    {"MMM"}
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.35" }}>
                    {"Müstəqil Monitorinq Mexanizmi"}
                  </span>
                  <span style={{ fontSize: "14px", color: "#C9D6E5", lineHeight: "1.5" }}>
                    {"Əlilliyi olan şəxslərin hüquqları üzrə monitorinq"}
                  </span>
                </a>
                {" "}
                <a href="https://ombudsman.az/az/pages/13" style={{ background: "#0B2545", color: "#FFFFFF", borderRadius: "14px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px", minHeight: "170px", boxSizing: "border-box" }}>
                  <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.1em", color: "#7FD3EA" }}>
                    {"MƏLUMAT"}
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.35" }}>
                    {"Məlumat əldə etmək hüququ"}
                  </span>
                  <span style={{ fontSize: "14px", color: "#C9D6E5", lineHeight: "1.5" }}>
                    {"İnformasiya sahiblərinin fəaliyyətinə nəzarət"}
                  </span>
                </a>
                {" "}
                <a href="https://ombudsman.az/az/pages/41" style={{ background: "#0B2545", color: "#FFFFFF", borderRadius: "14px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px", minHeight: "170px", boxSizing: "border-box" }}>
                  <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.1em", color: "#7FD3EA" }}>
                    {"BƏRABƏRLİK"}
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.35" }}>
                    {"Bərabərlik və ayrı-seçkiliyin monitorinqi"}
                  </span>
                  <span style={{ fontSize: "14px", color: "#C9D6E5", lineHeight: "1.5" }}>
                    {"Ayrı-seçkiliyə qarşı müdafiə"}
                  </span>
                </a>
              </div>
            </div>
          </section>
          {" "}
          <section>
            <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "72px 24px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
              <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
                <h2 style={{ margin: "0", fontSize: "32px", fontWeight: "700", letterSpacing: "-0.01em" }}>
                  {"Regional mərkəzlər"}
                </h2>
                {" "}
                <p style={{ margin: "0", fontSize: "16px", color: "#4A5565", lineHeight: "1.6" }}>
                  {"Paytaxta gəlmədən, yaşadığınız bölgədəki mərkəzdə qəbula yazıla bilərsiniz."}
                </p>
                {" "}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
                  <a href="https://ombudsman.az/az/elaqe" style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "16px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "15px", color: "#0B2545" }}>
                      {"Bakı"}
                    </strong>
                    <span style={{ fontSize: "13px", color: "#5A6778" }}>
                      {"Mərkəzi aparat"}
                    </span>
                  </a>
                  {" "}
                  <a href="https://ombudsman.az/az/elaqe?region=ganja" style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "16px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "15px", color: "#0B2545" }}>
                      {"Gəncə"}
                    </strong>
                    <span style={{ fontSize: "13px", color: "#5A6778" }}>
                      {"Qərb regional mərkəzi"}
                    </span>
                  </a>
                  {" "}
                  <a href="https://ombudsman.az/az/elaqe?region=sheki" style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "16px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "15px", color: "#0B2545" }}>
                      {"Şəki"}
                    </strong>
                    <span style={{ fontSize: "13px", color: "#5A6778" }}>
                      {"Şimal-Qərb regional mərkəzi"}
                    </span>
                  </a>
                  {" "}
                  <a href="https://ombudsman.az/az/elaqe?region=masalli" style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "16px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "15px", color: "#0B2545" }}>
                      {"Masallı"}
                    </strong>
                    <span style={{ fontSize: "13px", color: "#5A6778" }}>
                      {"Cənub regional mərkəzi"}
                    </span>
                  </a>
                  {" "}
                  <a href="https://ombudsman.az/az/elaqe?region=guba" style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "16px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "15px", color: "#0B2545" }}>
                      {"Quba"}
                    </strong>
                    <span style={{ fontSize: "13px", color: "#5A6778" }}>
                      {"Şimal regional mərkəzi"}
                    </span>
                  </a>
                  {" "}
                  <a href="https://ombudsman.az/az/elaqe?region=karabakh" style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "16px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "15px", color: "#0B2545" }}>
                      {"Qarabağ"}
                    </strong>
                    <span style={{ fontSize: "13px", color: "#5A6778" }}>
                      {"Qarabağ regional mərkəzi"}
                    </span>
                  </a>
                  {" "}
                  <a href="https://ombudsman.az/az/elaqe?region=nakhchivan" style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "16px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "15px", color: "#0B2545" }}>
                      {"Naxçıvan"}
                    </strong>
                    <span style={{ fontSize: "13px", color: "#5A6778" }}>
                      {"Naxçıvan regional mərkəzi"}
                    </span>
                  </a>
                </div>
              </div>
              {" "}
              <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
                <h2 style={{ margin: "0", fontSize: "32px", fontWeight: "700", letterSpacing: "-0.01em" }}>
                  {"Sənədlər"}
                </h2>
                {" "}
                <p style={{ margin: "0", fontSize: "16px", color: "#4A5565", lineHeight: "1.6" }}>
                  {"Məruzələr, bəyanatlar və nəşrlər bir yerdə."}
                </p>
                {" "}
                <div style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #E3E8EE" }}>
                  <a href="https://ombudsman.az/az/pages/165" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 4px", borderBottom: "1px solid #E3E8EE", fontSize: "16px", fontWeight: "600", color: "#0B2545" }}>
                    {"İllik məruzələr"}
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                  {" "}
                  <a href="https://ombudsman.az/az/pages/165" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 4px", borderBottom: "1px solid #E3E8EE", fontSize: "16px", fontWeight: "600", color: "#0B2545" }}>
                    {"Tematik məruzələr"}
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                  {" "}
                  <a href="https://ombudsman.az/az/pages/165" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 4px", borderBottom: "1px solid #E3E8EE", fontSize: "16px", fontWeight: "600", color: "#0B2545" }}>
                    {"Bəyanatlar"}
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                  {" "}
                  <a href="https://ombudsman.az/az/pages/165" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 4px", borderBottom: "1px solid #E3E8EE", fontSize: "16px", fontWeight: "600", color: "#0B2545" }}>
                    {"Faktaraşdırıcı missiyaların hesabatları"}
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                  {" "}
                  <a href="https://ombudsman.az/az/pages/170" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 4px", borderBottom: "1px solid #E3E8EE", fontSize: "16px", fontWeight: "600", color: "#0B2545" }}>
                    {"Nəşrlər və elektron kitabxana"}
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </section>
          {" "}
          <section style={{ borderTop: "1px solid #E3E8EE" }}>
            <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "36px 24px", display: "flex", flexWrap: "wrap", gap: "16px 40px", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A6778" }}>
                {"Beynəlxalq tərəfdaşlar"}
              </span>
              {" "}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 36px", fontSize: "16px", fontWeight: "700", color: "#4A5565" }}>
                <a href="https://www.ohchr.org" style={{ color: "#4A5565" }}>
                  {"BMT İHAK"}
                </a>
                <a href="https://ganhri.org" style={{ color: "#4A5565" }}>
                  {"GANHRI"}
                </a>
                <a href="https://ennhri.org" style={{ color: "#4A5565" }}>
                  {"ENNHRI"}
                </a>
                <a href="https://www.theioi.org" style={{ color: "#4A5565" }}>
                  {"IOI"}
                </a>
                <a href="https://www.asianombudsman.com" style={{ color: "#4A5565" }}>
                  {"AOA"}
                </a>
                <a href="#" style={{ color: "#4A5565" }}>
                  {"İƏT-OA"}
                </a>
              </div>
            </div>
          </section>
          {" "}
          <footer style={{ background: "#0B2545", color: "#C9D6E5" }}>
            <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "56px 24px 32px", display: "flex", flexDirection: "column", gap: "40px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "40px" }}>
                <div style={{ flex: "2 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span style={{ fontSize: "18px", fontWeight: "700", color: "#FFFFFF", lineHeight: "1.35" }}>
                    {"Azərbaycan Respublikasının İnsan Hüquqları üzrə Müvəkkili (Ombudsman)"}
                  </span>
                  {" "}
                  <span style={{ fontSize: "14px", lineHeight: "1.6" }}>
                    {"AZ 1000, Bakı şəhəri, Üzeyir Hacıbəyli küç. 80, Hökumət evi, II Ala qapı (Vətəndaşların Qəbul Mərkəzi)"}
                  </span>
                </div>
                {" "}
                <div style={{ flex: "1 1 200px", minWidth: "0", display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px" }}>
                  <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#7FD3EA" }}>
                    {"Əlaqə"}
                  </span>
                  {" "}
                  <span>
                    {"Qaynar xətt: "}
                    <strong style={{ color: "#FFFFFF" }}>
                      {"916"}
                    </strong>
                  </span>
                  {" "}
                  <span>
                    {"Tel/faks: (+99412) 493 74 22"}
                  </span>
                  {" "}
                  <span>
                    {"(+99412) 498 23 65"}
                  </span>
                  {" "}
                  <a href="mailto:ombudsman@ombudsman.az" style={{ color: "#FFFFFF" }}>
                    {"ombudsman@ombudsman.az"}
                  </a>
                  {" "}
                  <a href="mailto:apparat@ombudsman.az" style={{ color: "#FFFFFF" }}>
                    {"apparat@ombudsman.az"}
                  </a>
                </div>
                {" "}
                <div style={{ flex: "1 1 200px", minWidth: "0", display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px" }}>
                  <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#7FD3EA" }}>
                    {"Bölmələr"}
                  </span>
                  {" "}
                  <a href="#" style={{ color: "#C9D6E5" }}>
                    {"Ombudsman haqqında"}
                  </a>
                  {" "}
                  <a href="#" style={{ color: "#C9D6E5" }}>
                    {"Fəaliyyət"}
                  </a>
                  {" "}
                  <a href="#" style={{ color: "#C9D6E5" }}>
                    {"Sənədlər"}
                  </a>
                  {" "}
                  <a href="#" style={{ color: "#C9D6E5" }}>
                    {"Media"}
                  </a>
                  {" "}
                  <a href="#" style={{ color: "#C9D6E5" }}>
                    {"Könüllülük"}
                  </a>
                </div>
                {" "}
                <div style={{ flex: "1 1 200px", minWidth: "0", display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px" }}>
                  <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#7FD3EA" }}>
                    {"Sosial şəbəkələr"}
                  </span>
                  {" "}
                  <a href="#" style={{ color: "#C9D6E5" }}>
                    {"Facebook"}
                  </a>
                  {" "}
                  <a href="#" style={{ color: "#C9D6E5" }}>
                    {"Instagram"}
                  </a>
                  {" "}
                  <a href="#" style={{ color: "#C9D6E5" }}>
                    {"X"}
                  </a>
                  {" "}
                  <a href="#" style={{ color: "#C9D6E5" }}>
                    {"YouTube"}
                  </a>
                  {" "}
                  <a href="#" style={{ color: "#C9D6E5" }}>
                    {"Telegram"}
                  </a>
                </div>
              </div>
              {" "}
              <div style={{ borderTop: "1px solid #284466", paddingTop: "22px", display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "space-between", fontSize: "13px" }}>
                <span>
                  {"© 2002–2026 Ombudsman. Bütün hüquqlar qorunur."}
                </span>
                {" "}
                <span>
                  {"Qəbul saatları: B.e.–Cümə, 09:00–18:00"}
                </span>
              </div>
            </div>
          </footer>
        </div>
      </div>
      <div className="m-only">
        <MobileHome />
      </div>
    </>
  );
}
