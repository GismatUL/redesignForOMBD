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
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #0B2545 0%, #1D4E89 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"04.12.2026 · Beynəlxalq əməkdaşlıq"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Azərbaycan və Albaniya Ombudsmanları əməkdaşlığın genişləndirilməsi məsələlərini müzakirə ediblər"}
            </span>
          </Link>
          {" "}
          <a href="https://ombudsman.az/az/news/2627" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #0B2545 0%, #1D4E89 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"04.12.2026 · Beynəlxalq əməkdaşlıq"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Ombudsman Aparatında Beynəlxalq Dekolonizasiya Cəbhəsinin nümayəndə heyəti ilə görüş keçirilib"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2626" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #0B2545 0%, #1D4E89 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"04.12.2026 · Əlilliyi olan şəxslər"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Beynəlxalq Əlilliyi olan Şəxslər Günü ilə bağlı tədbir keçirilib"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2625" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #0B2545 0%, #1D4E89 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"03.12.2026 · Milli Preventiv Mexanizm"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Milli Preventiv Mexanizm fəaliyyəti çərçivəsində Penitensiar Xidmətin 7 saylı cəzaçəkmə müəssisəsinə başçəkmə keçirilib"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2624" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #0B2545 0%, #1D4E89 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"02.12.2026 · Beynəlxalq əməkdaşlıq"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Ombudsman Səbinə Əliyeva AOA-nın 30 illiyinə həsr olunmuş Beynəlxalq Sammitdə və İdarə Heyətinin 27-ci iclasında iştirak edib"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2623" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #0B2545 0%, #1D4E89 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"01.12.2026 · Beynəlxalq əməkdaşlıq"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Azərbaycan və Honkonq ombudsmanları arasında Anlaşma Memorandumu imzalanıb"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2622" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #0B2545 0%, #1D4E89 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"30.11.2026 · Hüquqi maarifləndirmə"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Gəncədə 1 Dekabr - Ümumdünya QİÇS-lə Mübarizə Günü münasibətilə maarifləndirici tədbir keçirilib"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2621" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #0B2545 0%, #1D4E89 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"27.11.2026 · Milli Preventiv Mexanizm"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Ombudsmanın Milli Preventiv Mexanizm fəaliyyəti çərçivəsində regionlarda yerləşən psixiatriya müəssisələrinə başçəkmələr həyata keçirilib"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2620" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #0B2545 0%, #1D4E89 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#005A82" }}>
              {"26.11.2026 · Hüquqların müdafiəsi"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Ombudsmanın təklifləri də nəzərə alınmaqla şəkərli diabet xəstəliyinə tutulmuş şəxslərin tibbi təminatı təkmilləşdirilib"}
            </span>
          </a>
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
          <a href="https://ombudsman.az/az/news?page=2" style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid #D5DCE4", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600" }}>
            {"2"}
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news?page=3" style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid #D5DCE4", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600" }}>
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
            {"AZ 1000, Bakı, Üzeyir Hacıbəyli küç. 80, Hökumət evi"}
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
            {"© 2002–2026 Ombudsman. Bütün hüquqlar qorunur."}
          </span>
        </div>
      </footer>
    </div>
  );
}
