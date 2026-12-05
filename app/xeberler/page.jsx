import Link from "next/link";
import MobileHeader from "../components/MobileHeader";

export const metadata = { title: "Xəbərlər — Ombudsman" };

export default function NewsPage() {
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
              <div style={{ width: "52px", height: "52px", borderRadius: "50%", border: "2px dashed #9AA8B8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "600", color: "#5A6778", flexShrink: "0" }}>
                {"LOQO"}
              </div>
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
              <a href="#">
                {"Fəaliyyət"}
              </a>
              {" "}
              <a href="#">
                {"Sənədlər"}
              </a>
              {" "}
              <Link href="/xeberler/" aria-current="page" style={{ color: "#005A82", fontWeight: "700", borderBottom: "2px solid #005A82", paddingBottom: "4px" }}>
                {"Xəbərlər"}
              </Link>
              {" "}
              <Link href="/elaqe/">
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
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "40px 24px 80px", display: "flex", flexDirection: "column", gap: "32px" }}>
        <nav aria-label="Naviqasiya zənciri" style={{ fontSize: "14px", color: "#5A6778", display: "flex", gap: "8px" }}>
          <Link href="/" style={{ color: "#005A82" }}>
            {"Ana səhifə"}
          </Link>
          <span aria-hidden="true">
            {"/"}
          </span>
          <span>
            {"Xəbərlər"}
          </span>
        </nav>
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "space-between", alignItems: "flex-end" }}>
          <h1 style={{ margin: "0", fontSize: "48px", fontWeight: "800", letterSpacing: "-0.02em", color: "#0B2545" }}>
            {"Xəbərlər"}
          </h1>
          {" "}
          <label style={{ display: "flex", alignItems: "center", gap: "10px", border: "1px solid #C5CFDA", borderRadius: "10px", padding: "0 14px", height: "48px", minWidth: "280px" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5A6778" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden" }}>
              {"Xəbərlərdə axtar"}
            </span>
            <input type="search" placeholder="Xəbərlərdə axtar" style={{ border: "0", outline: "none", fontSize: "15px", fontFamily: "inherit", flex: "1" }} />
          </label>
        </div>
        {" "}
        <div role="group" aria-label="Kateqoriya" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          <button type="button" aria-pressed="true" style={{ padding: "10px 16px", borderRadius: "999px", background: "#0B2545", color: "#FFFFFF", border: "0", fontSize: "14px", fontWeight: "600", fontFamily: "inherit", minHeight: "44px" }}>
            {"Hamısı"}
          </button>
          {" "}
          <button type="button" aria-pressed="false" style={{ padding: "10px 16px", borderRadius: "999px", background: "#FFFFFF", border: "1px solid #D5DCE4", fontSize: "14px", fontWeight: "600", fontFamily: "inherit", color: "#0B2545", minHeight: "44px" }}>
            {"Beynəlxalq əməkdaşlıq"}
          </button>
          {" "}
          <button type="button" aria-pressed="false" style={{ padding: "10px 16px", borderRadius: "999px", background: "#FFFFFF", border: "1px solid #D5DCE4", fontSize: "14px", fontWeight: "600", fontFamily: "inherit", color: "#0B2545", minHeight: "44px" }}>
            {"Milli Preventiv Mexanizm"}
          </button>
          {" "}
          <button type="button" aria-pressed="false" style={{ padding: "10px 16px", borderRadius: "999px", background: "#FFFFFF", border: "1px solid #D5DCE4", fontSize: "14px", fontWeight: "600", fontFamily: "inherit", color: "#0B2545", minHeight: "44px" }}>
            {"Vətəndaş qəbulu"}
          </button>
          {" "}
          <button type="button" aria-pressed="false" style={{ padding: "10px 16px", borderRadius: "999px", background: "#FFFFFF", border: "1px solid #D5DCE4", fontSize: "14px", fontWeight: "600", fontFamily: "inherit", color: "#0B2545", minHeight: "44px" }}>
            {"Tədbirlər"}
          </button>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "32px 24px" }}>
          <Link href="/xeber/" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "#E6ECF2", border: "1px dashed #A9B6C4", display: "flex", alignItems: "center", justifyContent: "center", color: "#5A6778", fontSize: "13px" }}>
              {"[Foto]"}
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"04.12.2026 · Beynəlxalq əməkdaşlıq"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Ombudsman Albaniya Ombudsmanı ilə görüşüb"}
            </span>
          </Link>
          {" "}
          <Link href="/xeber/" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "#E6ECF2", border: "1px dashed #A9B6C4", display: "flex", alignItems: "center", justifyContent: "center", color: "#5A6778", fontSize: "13px" }}>
              {"[Foto]"}
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"04.12.2026 · Tədbirlər"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Şəki Reabilitasiya Mərkəzində Beynəlxalq Əlilliyi olan Şəxslər Günü ilə bağlı tədbir"}
            </span>
          </Link>
          {" "}
          <Link href="/xeber/" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "#E6ECF2", border: "1px dashed #A9B6C4", display: "flex", alignItems: "center", justifyContent: "center", color: "#5A6778", fontSize: "13px" }}>
              {"[Foto]"}
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"04.12.2026 · Görüşlər"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Beynəlxalq Dekolonizasiya Cəbhəsinin nümayəndə heyəti ilə görüş"}
            </span>
          </Link>
          {" "}
          <Link href="/xeber/" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "#E6ECF2", border: "1px dashed #A9B6C4", display: "flex", alignItems: "center", justifyContent: "center", color: "#5A6778", fontSize: "13px" }}>
              {"[Foto]"}
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"03.12.2026 · Milli Preventiv Mexanizm"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Penitensiar Xidmətin 7 saylı cəzaçəkmə müəssisəsinə baxış"}
            </span>
          </Link>
          {" "}
          <Link href="/xeber/" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "#E6ECF2", border: "1px dashed #A9B6C4", display: "flex", alignItems: "center", justifyContent: "center", color: "#5A6778", fontSize: "13px" }}>
              {"[Foto]"}
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"02.12.2026 · Beynəlxalq əməkdaşlıq"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Honq-Konqda Asiya Ombudsman Assosiasiyasının 30 illik sammitində iştirak"}
            </span>
          </Link>
          {" "}
          <Link href="/xeber/" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "#E6ECF2", border: "1px dashed #A9B6C4", display: "flex", alignItems: "center", justifyContent: "center", color: "#5A6778", fontSize: "13px" }}>
              {"[Foto]"}
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"01.12.2026 · Beynəlxalq əməkdaşlıq"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Honq-Konq ombudsmanları ilə Anlaşma Memorandumu imzalanıb"}
            </span>
          </Link>
          {" "}
          <Link href="/xeber/" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "#E6ECF2", border: "1px dashed #A9B6C4", display: "flex", alignItems: "center", justifyContent: "center", color: "#5A6778", fontSize: "13px" }}>
              {"[Foto]"}
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"04.11.2026 · Rəsmi"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Səbinə Əliyeva Azərbaycan Respublikasının Ombudsmanı seçilib"}
            </span>
          </Link>
          {" "}
          <Link href="/xeber/" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "#E6ECF2", border: "1px dashed #A9B6C4", display: "flex", alignItems: "center", justifyContent: "center", color: "#5A6778", fontSize: "13px" }}>
              {"[Foto]"}
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"27.09.2026 · Tədbirlər"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Zəfər parkına ziyarət"}
            </span>
          </Link>
          {" "}
          <Link href="/xeber/" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "#E6ECF2", border: "1px dashed #A9B6C4", display: "flex", alignItems: "center", justifyContent: "center", color: "#5A6778", fontSize: "13px" }}>
              {"[Foto]"}
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"24.09.2026 · Vətəndaş qəbulu"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Lənkəranda vətəndaşların qəbulu keçirilib"}
            </span>
          </Link>
        </div>
        {" "}
        <nav aria-label="Səhifələr" style={{ display: "flex", gap: "8px", justifyContent: "center", paddingTop: "16px" }}>
          <a href="#" aria-label="Əvvəlki səhifə" style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid #D5DCE4", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {"←"}
          </a>
          {" "}
          <a href="#" aria-current="page" style={{ width: "44px", height: "44px", borderRadius: "10px", background: "#0B2545", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600" }}>
            {"1"}
          </a>
          {" "}
          <a href="#" style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid #D5DCE4", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600" }}>
            {"2"}
          </a>
          {" "}
          <a href="#" style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid #D5DCE4", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600" }}>
            {"3"}
          </a>
          {" "}
          <a href="#" aria-label="Növbəti səhifə" style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid #D5DCE4", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {"→"}
          </a>
        </nav>
      </div>
      {" "}
      <footer style={{ background: "#0B2545", color: "#C9D6E5" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "40px 24px", display: "flex", flexWrap: "wrap", gap: "16px 40px", justifyContent: "space-between", fontSize: "14px" }}>
          <span>
            {"AZ 1000, Bakı, Üzeyir Hacıbəyov küç. 80, Hökumət evi"}
          </span>
          {" "}
          <span>
            {"Qaynar xətt: "}
            <strong style={{ color: "#FFFFFF" }}>
              {"916"}
            </strong>
            {" · ombudsman@ombudsman.az"}
          </span>
          {" "}
          <span>
            {"© 2026 Ombudsman Aparatı"}
          </span>
        </div>
      </footer>
    </div>
  );
}
