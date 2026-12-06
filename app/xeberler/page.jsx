import Link from "next/link";
import MobileHeader from "../components/MobileHeader";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata = { title: "Xəbərlər — Ombudsman" };

export default function NewsPage() {
  return (
    <div style={{ fontFamily: "'Nunito Sans', 'Segoe UI', system-ui, sans-serif", color: "#2F3A4F", background: "#F8FAFC", minWidth: "0" }}>
      <div className="m-only">
        <MobileHeader />
      </div>
      {" "}
      {" "}
      <div className="d-only">
        <SiteHeader active="xeberler" />
      </div>
      {" "}
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "40px 24px 80px", display: "flex", flexDirection: "column", gap: "32px" }}>
        <nav aria-label="Naviqasiya zənciri" style={{ fontSize: "14px", color: "#7A7F8C", display: "flex", gap: "8px" }}>
          <Link href="/" style={{ color: "#5A6E9E" }}>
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
          <h1 style={{ margin: "0", fontSize: "48px", fontWeight: "800", letterSpacing: "-0.02em", color: "#4B5D8A" }}>
            {"Xəbərlər"}
          </h1>
          {" "}
          <label style={{ display: "flex", alignItems: "center", gap: "10px", border: "1px solid #D2D9E8", borderRadius: "10px", padding: "0 14px", height: "48px", minWidth: "280px" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7A7F8C" strokeWidth="2" strokeLinecap="round">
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
          <button type="button" aria-pressed="true" style={{ padding: "10px 16px", borderRadius: "999px", background: "#4B5D8A", color: "#FFFFFF", border: "0", fontSize: "14px", fontWeight: "600", fontFamily: "inherit", minHeight: "44px" }}>
            {"Hamısı"}
          </button>
          {" "}
          <button type="button" aria-pressed="false" style={{ padding: "10px 16px", borderRadius: "999px", background: "#FFFFFF", border: "1px solid #DCE1EC", fontSize: "14px", fontWeight: "600", fontFamily: "inherit", color: "#4B5D8A", minHeight: "44px" }}>
            {"Beynəlxalq əməkdaşlıq"}
          </button>
          {" "}
          <button type="button" aria-pressed="false" style={{ padding: "10px 16px", borderRadius: "999px", background: "#FFFFFF", border: "1px solid #DCE1EC", fontSize: "14px", fontWeight: "600", fontFamily: "inherit", color: "#4B5D8A", minHeight: "44px" }}>
            {"Milli Preventiv Mexanizm"}
          </button>
          {" "}
          <button type="button" aria-pressed="false" style={{ padding: "10px 16px", borderRadius: "999px", background: "#FFFFFF", border: "1px solid #DCE1EC", fontSize: "14px", fontWeight: "600", fontFamily: "inherit", color: "#4B5D8A", minHeight: "44px" }}>
            {"Vətəndaş qəbulu"}
          </button>
          {" "}
          <button type="button" aria-pressed="false" style={{ padding: "10px 16px", borderRadius: "999px", background: "#FFFFFF", border: "1px solid #DCE1EC", fontSize: "14px", fontWeight: "600", fontFamily: "inherit", color: "#4B5D8A", minHeight: "44px" }}>
            {"Tədbirlər"}
          </button>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "32px 24px" }}>
          <Link href="/xeber/" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #4B5D8A 0%, #8C9DC6 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6E9E" }}>
              {"04.12.2026 · Beynəlxalq əməkdaşlıq"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Azərbaycan və Albaniya Ombudsmanları əməkdaşlığın genişləndirilməsi məsələlərini müzakirə ediblər"}
            </span>
          </Link>
          {" "}
          <a href="https://ombudsman.az/az/news/2627" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #4B5D8A 0%, #8C9DC6 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6E9E" }}>
              {"04.12.2026 · Beynəlxalq əməkdaşlıq"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Ombudsman Aparatında Beynəlxalq Dekolonizasiya Cəbhəsinin nümayəndə heyəti ilə görüş keçirilib"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2626" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #4B5D8A 0%, #8C9DC6 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6E9E" }}>
              {"04.12.2026 · Əlilliyi olan şəxslər"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Beynəlxalq Əlilliyi olan Şəxslər Günü ilə bağlı tədbir keçirilib"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2625" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #4B5D8A 0%, #8C9DC6 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6E9E" }}>
              {"03.12.2026 · Milli Preventiv Mexanizm"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Milli Preventiv Mexanizm fəaliyyəti çərçivəsində Penitensiar Xidmətin 7 saylı cəzaçəkmə müəssisəsinə başçəkmə keçirilib"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2624" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #4B5D8A 0%, #8C9DC6 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6E9E" }}>
              {"02.12.2026 · Beynəlxalq əməkdaşlıq"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Ombudsman Səbinə Əliyeva AOA-nın 30 illiyinə həsr olunmuş Beynəlxalq Sammitdə və İdarə Heyətinin 27-ci iclasında iştirak edib"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2623" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #4B5D8A 0%, #8C9DC6 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6E9E" }}>
              {"01.12.2026 · Beynəlxalq əməkdaşlıq"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Azərbaycan və Honkonq ombudsmanları arasında Anlaşma Memorandumu imzalanıb"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2622" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #4B5D8A 0%, #8C9DC6 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6E9E" }}>
              {"30.11.2026 · Hüquqi maarifləndirmə"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Gəncədə 1 Dekabr - Ümumdünya QİÇS-lə Mübarizə Günü münasibətilə maarifləndirici tədbir keçirilib"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2621" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #4B5D8A 0%, #8C9DC6 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6E9E" }}>
              {"27.11.2026 · Milli Preventiv Mexanizm"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Ombudsmanın Milli Preventiv Mexanizm fəaliyyəti çərçivəsində regionlarda yerləşən psixiatriya müəssisələrinə başçəkmələr həyata keçirilib"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2620" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "linear-gradient(135deg, #4B5D8A 0%, #8C9DC6 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6E9E" }}>
              {"26.11.2026 · Hüquqların müdafiəsi"}
            </span>
            <span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.4" }}>
              {"Ombudsmanın təklifləri də nəzərə alınmaqla şəkərli diabet xəstəliyinə tutulmuş şəxslərin tibbi təminatı təkmilləşdirilib"}
            </span>
          </a>
        </div>
        {" "}
        <nav aria-label="Səhifələr" style={{ display: "flex", gap: "8px", justifyContent: "center", paddingTop: "16px" }}>
          <a href="#" aria-label="Əvvəlki səhifə" style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid #DCE1EC", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {"←"}
          </a>
          {" "}
          <a href="#" aria-current="page" style={{ width: "44px", height: "44px", borderRadius: "10px", background: "#4B5D8A", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600" }}>
            {"1"}
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news?page=2" style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid #DCE1EC", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600" }}>
            {"2"}
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news?page=3" style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid #DCE1EC", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600" }}>
            {"3"}
          </a>
          {" "}
          <a href="#" aria-label="Növbəti səhifə" style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid #DCE1EC", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {"→"}
          </a>
        </nav>
      </div>
      {" "}
      <SiteFooter />
    </div>
  );
}
