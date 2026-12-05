import Link from "next/link";
import MenuButton from "./MenuButton";

export default function MobileHome() {
  return (
    <div style={{ boxSizing: "border-box", display: "flex", flexDirection: "column", fontFamily: "Inter, system-ui, sans-serif", color: "#0E1B2C", background: "#FFFFFF" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderBottom: "1px solid #E3E8EE", gap: "12px" }}>
        <Link href="/" style={{ display: "flex", gap: "10px", alignItems: "center", minWidth: "0" }}>
          <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="Ombudsman loqosu" style={{ width: "49px", height: "40px", objectFit: "contain", flexShrink: "0" }} />
          {" "}
          <span style={{ fontSize: "15px", fontWeight: "800", color: "#0B2545" }}>
            {"Ombudsman"}
          </span>
        </Link>
        {" "}
        <div style={{ display: "flex", gap: "8px" }}>
          <a href="tel:916" aria-label="Qaynar xətt 916" style={{ height: "44px", padding: "0 12px", borderRadius: "10px", background: "#E1EEF5", display: "flex", alignItems: "center", gap: "6px", fontWeight: "700", fontSize: "15px", color: "#005A82" }}>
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
      {" "}
      <section style={{ background: "#0B2545", color: "#FFFFFF", padding: "36px 20px 32px", display: "flex", flexDirection: "column", gap: "18px" }}>
        <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#7FD3EA" }}>
          {"İnsan hüquqlarının müdafiəsi"}
        </span>
        {" "}
        <h1 style={{ margin: "0", fontSize: "34px", lineHeight: "1.12", fontWeight: "800", letterSpacing: "-0.02em" }}>
          {"Hüququnuz pozulubsa, susmayın — bizə müraciət edin."}
        </h1>
        {" "}
        <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#C9D6E5" }}>
          {"Ombudsman dövlət orqanları və vəzifəli şəxslər tərəfindən hüquq pozuntuları ilə bağlı şikayətlərə baxır."}
        </p>
        {" "}
        <Link href="/muraciet/" style={{ background: "#0072A3", color: "#FFFFFF", fontWeight: "600", fontSize: "16px", padding: "15px", borderRadius: "10px", textAlign: "center" }}>
          {"Onlayn müraciət et"}
        </Link>
        {" "}
        <a href="#" style={{ color: "#FFFFFF", border: "1px solid #4C6787", fontWeight: "600", fontSize: "16px", padding: "15px", borderRadius: "10px", textAlign: "center" }}>
          {"Hüquqlarınızı öyrənin"}
        </a>
      </section>
      {" "}
      <section style={{ padding: "28px 16px", display: "flex", flexDirection: "column", gap: "10px", background: "#F3F6F9" }}>
        <h2 style={{ margin: "0 0 6px 4px", fontSize: "20px", fontWeight: "700" }}>
          {"Müraciət yolları"}
        </h2>
        {" "}
        <a href="https://www.e-gov.az" style={{ display: "flex", gap: "12px", alignItems: "center", padding: "14px", borderRadius: "12px", background: "#FFFFFF" }}>
          <span style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#E1EEF5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="14" rx="2" />
              <path d="M8 21h8M12 18v3" />
            </svg>
          </span>
          <span style={{ display: "flex", flexDirection: "column", gap: "2px", flex: "1" }}>
            <strong style={{ fontSize: "15px" }}>
              {"e-Hökumət portalı ilə"}
            </strong>
            <span style={{ fontSize: "13px", color: "#5A6778" }}>
              {"ASAN İmza və ya SİMA"}
            </span>
          </span>
        </a>
        {" "}
        <Link href="/muraciet/" style={{ display: "flex", gap: "12px", alignItems: "center", padding: "14px", borderRadius: "12px", background: "#FFFFFF" }}>
          <span style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#E1EEF5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
              <path d="M14 3v6h6M8 13h8M8 17h5" />
            </svg>
          </span>
          <span style={{ display: "flex", flexDirection: "column", gap: "2px", flex: "1" }}>
            <strong style={{ fontSize: "15px" }}>
              {"Birbaşa müraciət"}
            </strong>
            <span style={{ fontSize: "13px", color: "#5A6778" }}>
              {"Sayt üzərindən forma"}
            </span>
          </span>
        </Link>
        {" "}
        <a href="#" style={{ display: "flex", gap: "12px", alignItems: "center", padding: "14px", borderRadius: "12px", background: "#FFFFFF" }}>
          <span style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#E1EEF5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8h.01M11 12h1v5h1" />
            </svg>
          </span>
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
        <a href="#" style={{ display: "flex", gap: "12px", alignItems: "center", padding: "14px", borderRadius: "12px", background: "#FFFFFF" }}>
          <span style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#E1EEF5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
            </svg>
          </span>
          <span style={{ display: "flex", flexDirection: "column", gap: "2px", flex: "1" }}>
            <strong style={{ fontSize: "15px" }}>
              {"Çağrı mərkəzi — 916"}
            </strong>
            <span style={{ fontSize: "13px", color: "#5A6778" }}>
              {"Şifahi müraciət və məsləhət"}
            </span>
          </span>
        </a>
      </section>
      {" "}
      <section style={{ padding: "32px 16px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <h2 style={{ margin: "0 4px", fontSize: "22px", fontWeight: "700" }}>
          {"Kimin hüquqlarını müdafiə edirik"}
        </h2>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
          <a href="https://ombudsman.az/az/pages/18" style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "14px", fontSize: "14px", fontWeight: "700", minHeight: "64px", boxSizing: "border-box", display: "flex", alignItems: "center" }}>
            {"Uşaqlar"}
          </a>
          {" "}
          <a href="https://ombudsman.az/az/pages/17" style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "14px", fontSize: "14px", fontWeight: "700", minHeight: "64px", boxSizing: "border-box", display: "flex", alignItems: "center" }}>
            {"Qadınlar"}
          </a>
          {" "}
          <a href="https://ombudsman.az/az/pages/20" style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "14px", fontSize: "14px", fontWeight: "700", minHeight: "64px", boxSizing: "border-box", display: "flex", alignItems: "center" }}>
            {"Əlilliyi olan şəxslər"}
          </a>
          {" "}
          <a href="https://ombudsman.az/az/pages/19" style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "14px", fontSize: "14px", fontWeight: "700", minHeight: "64px", boxSizing: "border-box", display: "flex", alignItems: "center" }}>
            {"Yaşlılar"}
          </a>
          {" "}
          <a href="https://ombudsman.az/az/pages/16" style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "14px", fontSize: "14px", fontWeight: "700", minHeight: "64px", boxSizing: "border-box", display: "flex", alignItems: "center" }}>
            {"Hərbi qulluqçular"}
          </a>
          {" "}
          <a href="https://ombudsman.az/az/pages/21" style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "14px", fontSize: "14px", fontWeight: "700", minHeight: "64px", boxSizing: "border-box", display: "flex", alignItems: "center" }}>
            {"Şəhid ailələri və veteranlar"}
          </a>
          {" "}
          <a href="https://ombudsman.az/az/pages/15" style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "14px", fontSize: "14px", fontWeight: "700", minHeight: "64px", boxSizing: "border-box", display: "flex", alignItems: "center" }}>
            {"Azadlıqdan məhrum edilmiş şəxslər"}
          </a>
          {" "}
          <a href="https://ombudsman.az/az/pages/14" style={{ border: "1px solid #E3E8EE", borderRadius: "12px", padding: "14px", fontSize: "14px", fontWeight: "700", minHeight: "64px", boxSizing: "border-box", display: "flex", alignItems: "center" }}>
            {"Qaçqınlar və miqrantlar"}
          </a>
        </div>
      </section>
      {" "}
      <section style={{ padding: "8px 16px 32px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "0 4px" }}>
          <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>
            {"Xəbərlər"}
          </h2>
          <Link href="/xeberler/" style={{ fontSize: "14px", fontWeight: "600", color: "#005A82" }}>
            {"Hamısı →"}
          </Link>
        </div>
        {" "}
        <Link href="/xeber/" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ height: "200px", borderRadius: "14px", background: "linear-gradient(135deg, #0B2545 0%, #1D4E89 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
          </div>
          {" "}
          <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
            {"04.12.2026"}
          </span>
          {" "}
          <span style={{ fontSize: "19px", fontWeight: "700", lineHeight: "1.35" }}>
            {"Azərbaycan və Albaniya Ombudsmanları əməkdaşlığın genişləndirilməsi məsələlərini müzakirə ediblər"}
          </span>
        </Link>
        {" "}
        <a href="https://ombudsman.az/az/news/2625" style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "14px 0", borderTop: "1px solid #E3E8EE" }}>
          <span style={{ fontSize: "13px", color: "#5A6778" }}>
            {"03.12.2026"}
          </span>
          <span style={{ fontSize: "15px", fontWeight: "600", lineHeight: "1.45" }}>
            {"Milli Preventiv Mexanizm fəaliyyəti çərçivəsində Penitensiar Xidmətin 7 saylı cəzaçəkmə müəssisəsinə başçəkmə keçirilib"}
          </span>
        </a>
        {" "}
        <a href="https://ombudsman.az/az/news/2624" style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "14px 0", borderTop: "1px solid #E3E8EE" }}>
          <span style={{ fontSize: "13px", color: "#5A6778" }}>
            {"02.12.2026"}
          </span>
          <span style={{ fontSize: "15px", fontWeight: "600", lineHeight: "1.45" }}>
            {"Ombudsman Səbinə Əliyeva AOA-nın 30 illiyinə həsr olunmuş Beynəlxalq Sammitdə iştirak edib"}
          </span>
        </a>
        {" "}
        <a href="https://ombudsman.az/az/news/2623" style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "14px 0", borderTop: "1px solid #E3E8EE" }}>
          <span style={{ fontSize: "13px", color: "#5A6778" }}>
            {"01.12.2026"}
          </span>
          <span style={{ fontSize: "15px", fontWeight: "600", lineHeight: "1.45" }}>
            {"Azərbaycan və Honkonq ombudsmanları arasında Anlaşma Memorandumu imzalanıb"}
          </span>
        </a>
      </section>
      {" "}
      <section style={{ background: "#F3F6F9", padding: "32px 16px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <h2 style={{ margin: "0 4px 6px", fontSize: "22px", fontWeight: "700" }}>
          {"Xüsusi mandatlar"}
        </h2>
        {" "}
        <a href="https://ombudsman.az/az/category/news/9" style={{ background: "#0B2545", color: "#FFFFFF", borderRadius: "12px", padding: "18px", display: "flex", flexDirection: "column", gap: "4px" }}>
          <span style={{ fontSize: "12px", fontWeight: "600", color: "#7FD3EA", letterSpacing: "0.1em" }}>
            {"MPM"}
          </span>
          <span style={{ fontSize: "16px", fontWeight: "700" }}>
            {"Milli Preventiv Mexanizm"}
          </span>
        </a>
        {" "}
        <a href="https://ombudsman.az/az/pages/167" style={{ background: "#0B2545", color: "#FFFFFF", borderRadius: "12px", padding: "18px", display: "flex", flexDirection: "column", gap: "4px" }}>
          <span style={{ fontSize: "12px", fontWeight: "600", color: "#7FD3EA", letterSpacing: "0.1em" }}>
            {"MMM"}
          </span>
          <span style={{ fontSize: "16px", fontWeight: "700" }}>
            {"Müstəqil Monitorinq Mexanizmi"}
          </span>
        </a>
        {" "}
        <a href="https://ombudsman.az/az/pages/13" style={{ background: "#0B2545", color: "#FFFFFF", borderRadius: "12px", padding: "18px", display: "flex", flexDirection: "column", gap: "4px" }}>
          <span style={{ fontSize: "12px", fontWeight: "600", color: "#7FD3EA", letterSpacing: "0.1em" }}>
            {"MƏLUMAT"}
          </span>
          <span style={{ fontSize: "16px", fontWeight: "700" }}>
            {"Məlumat əldə etmək hüququ"}
          </span>
        </a>
        {" "}
        <a href="https://ombudsman.az/az/pages/41" style={{ background: "#0B2545", color: "#FFFFFF", borderRadius: "12px", padding: "18px", display: "flex", flexDirection: "column", gap: "4px" }}>
          <span style={{ fontSize: "12px", fontWeight: "600", color: "#7FD3EA", letterSpacing: "0.1em" }}>
            {"BƏRABƏRLİK"}
          </span>
          <span style={{ fontSize: "16px", fontWeight: "700" }}>
            {"Bərabərlik və ayrı-seçkiliyin monitorinqi"}
          </span>
        </a>
      </section>
      {" "}
      <section style={{ padding: "32px 16px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <h2 style={{ margin: "0 4px", fontSize: "22px", fontWeight: "700" }}>
          {"Regional mərkəzlər"}
        </h2>
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          <a href="https://ombudsman.az/az/elaqe" style={{ padding: "12px 16px", border: "1px solid #D5DCE4", borderRadius: "999px", fontSize: "14px", fontWeight: "600" }}>
            {"Bakı"}
          </a>
          {" "}
          <a href="https://ombudsman.az/az/elaqe?region=ganja" style={{ padding: "12px 16px", border: "1px solid #D5DCE4", borderRadius: "999px", fontSize: "14px", fontWeight: "600" }}>
            {"Gəncə"}
          </a>
          {" "}
          <a href="https://ombudsman.az/az/elaqe?region=sheki" style={{ padding: "12px 16px", border: "1px solid #D5DCE4", borderRadius: "999px", fontSize: "14px", fontWeight: "600" }}>
            {"Şəki"}
          </a>
          {" "}
          <a href="https://ombudsman.az/az/elaqe?region=masalli" style={{ padding: "12px 16px", border: "1px solid #D5DCE4", borderRadius: "999px", fontSize: "14px", fontWeight: "600" }}>
            {"Masallı"}
          </a>
          {" "}
          <a href="https://ombudsman.az/az/elaqe?region=guba" style={{ padding: "12px 16px", border: "1px solid #D5DCE4", borderRadius: "999px", fontSize: "14px", fontWeight: "600" }}>
            {"Quba"}
          </a>
          {" "}
          <a href="https://ombudsman.az/az/elaqe?region=karabakh" style={{ padding: "12px 16px", border: "1px solid #D5DCE4", borderRadius: "999px", fontSize: "14px", fontWeight: "600" }}>
            {"Qarabağ"}
          </a>
          {" "}
          <a href="https://ombudsman.az/az/elaqe?region=nakhchivan" style={{ padding: "12px 16px", border: "1px solid #D5DCE4", borderRadius: "999px", fontSize: "14px", fontWeight: "600" }}>
            {"Naxçıvan"}
          </a>
        </div>
      </section>
      {" "}
      <footer style={{ flex: "1", background: "#0B2545", color: "#C9D6E5", padding: "32px 20px", display: "flex", flexDirection: "column", gap: "14px", fontSize: "14px", lineHeight: "1.55" }}>
        <span style={{ fontSize: "16px", fontWeight: "700", color: "#FFFFFF", lineHeight: "1.35" }}>
          {"İnsan Hüquqları üzrə Müvəkkil (Ombudsman)"}
        </span>
        {" "}
        <span>
          {"AZ 1000, Bakı, Üzeyir Hacıbəyli küç. 80, Hökumət evi, II Ala qapı"}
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
          {"(+99412) 493 74 22 · (+99412) 498 23 65"}
        </span>
        {" "}
        <a href="mailto:ombudsman@ombudsman.az" style={{ color: "#FFFFFF" }}>
          {"ombudsman@ombudsman.az"}
        </a>
        {" "}
        <span>
          {"B.e.–Cümə, 09:00–18:00"}
        </span>
        {" "}
        <span style={{ display: "flex", flexWrap: "wrap", gap: "6px 16px", paddingTop: "8px" }}>
          <a href="#" style={{ color: "#C9D6E5" }}>
            {"Facebook"}
          </a>
          <a href="#" style={{ color: "#C9D6E5" }}>
            {"Instagram"}
          </a>
          <a href="#" style={{ color: "#C9D6E5" }}>
            {"YouTube"}
          </a>
          <a href="#" style={{ color: "#C9D6E5" }}>
            {"Telegram"}
          </a>
        </span>
        {" "}
        <span style={{ borderTop: "1px solid #284466", paddingTop: "14px", fontSize: "13px" }}>
          {"© 2002–2026 Ombudsman. Bütün hüquqlar qorunur."}
        </span>
      </footer>
    </div>
  );
}
