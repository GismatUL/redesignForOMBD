import Link from "next/link";
import MobileHeader from "../components/MobileHeader";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata = { title: "Xəbər — Ombudsman" };

export default function ArticlePage() {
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
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "40px 24px 80px", display: "flex", flexWrap: "wrap", gap: "56px" }}>
        <article style={{ flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
          <nav aria-label="Naviqasiya zənciri" style={{ fontSize: "14px", color: "#7A7F8C", display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <Link href="/" style={{ color: "#5A6E9E" }}>
              {"Ana səhifə"}
            </Link>
            <span aria-hidden="true">
              {"/"}
            </span>
            <Link href="/xeberler/" style={{ color: "#5A6E9E" }}>
              {"Xəbərlər"}
            </Link>
          </nav>
          {" "}
          <span style={{ fontSize: "14px", fontWeight: "600", color: "#5A6E9E" }}>
            {"04.12.2026 · Beynəlxalq əməkdaşlıq"}
          </span>
          {" "}
          <h1 style={{ margin: "0", fontSize: "42px", lineHeight: "1.18", fontWeight: "800", letterSpacing: "-0.02em", color: "#4B5D8A" }}>
            {"Azərbaycan və Albaniya Ombudsmanları əməkdaşlığın genişləndirilməsi məsələlərini müzakirə ediblər"}
          </h1>
          {" "}
          <div style={{ aspectRatio: "16 / 9", borderRadius: "18px", background: "linear-gradient(135deg, #4B5D8A 0%, #8C9DC6 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
          </div>
          {" "}
          <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#2F3A4F", fontWeight: "500" }}>
            {"Asiya Ombudsmanlar Assosiasiyasının 30 illik yubileyinə həsr olunmuş Beynəlxalq Sammit çərçivəsində Azərbaycan Respublikasının İnsan Hüquqları üzrə Müvəkkili (Ombudsman) Səbinə Əliyeva ilə Albaniya Respublikasının Ombudsmanı, Aralıq dənizi Ombudsmanları Assosiasiyasının prezidenti Endrit Shabani arasında görüş keçirilib."}
          </p>
          {" "}
          <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", color: "#4A5163" }}>
            {"Görüşdə iki ölkənin ombudsman təsisatları arasında əməkdaşlığın genişləndirilməsi, insan hüquqlarının müdafiəsi sahəsində təcrübə mübadiləsi və birgə təşəbbüslərin həyata keçirilməsi məsələləri müzakirə olunub. Həmçinin Azərbaycanın Aralıq dənizi Ombudsmanları Assosiasiyasına üzvlük perspektivləri ətrafında fikir mübadiləsi aparılıb."}
          </p>
          {" "}
          <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", color: "#4A5163" }}>
            {"Səbinə Əliyeva Azərbaycanda insan hüquq və azadlıqlarının müdafiəsi istiqamətində həyata keçirilən islahatlar, Ombudsman təsisatının fəaliyyəti və mandatı çərçivəsində görülən işlər barədə məlumat verib. Albaniya Respublikasının Ombudsmanı Endrit Shabani ölkəmizdə insan hüquqlarının müdafiəsi sahəsində həyata keçirilən islahatları yüksək qiymətləndirib, iki təsisat arasında əməkdaşlığın inkişafında maraqlı olduğunu bildirib."}
          </p>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center", borderTop: "1px solid #E6EAF2", paddingTop: "22px" }}>
            <span style={{ fontSize: "14px", fontWeight: "600", color: "#6B6B6B", marginRight: "6px" }}>
              {"Paylaş:"}
            </span>
            {" "}
            <a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fombudsman.az%2Faz%2Fnews%2F2628" style={{ padding: "10px 16px", border: "1px solid #DCE1EC", borderRadius: "10px", fontSize: "14px", fontWeight: "600" }}>
              {"Facebook"}
            </a>
            {" "}
            <a href="https://x.com/intent/post?url=https%3A%2F%2Fombudsman.az%2Faz%2Fnews%2F2628" style={{ padding: "10px 16px", border: "1px solid #DCE1EC", borderRadius: "10px", fontSize: "14px", fontWeight: "600" }}>
              {"X"}
            </a>
            {" "}
            <a href="https://t.me/share/url?url=https%3A%2F%2Fombudsman.az%2Faz%2Fnews%2F2628" style={{ padding: "10px 16px", border: "1px solid #DCE1EC", borderRadius: "10px", fontSize: "14px", fontWeight: "600" }}>
              {"Telegram"}
            </a>
            {" "}
            <a href="https://wa.me/?text=https%3A%2F%2Fombudsman.az%2Faz%2Fnews%2F2628" style={{ padding: "10px 16px", border: "1px solid #DCE1EC", borderRadius: "10px", fontSize: "14px", fontWeight: "600" }}>
              {"WhatsApp"}
            </a>
          </div>
        </article>
        {" "}
        <aside style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px", paddingTop: "84px" }}>
          <h2 style={{ margin: "0", fontSize: "20px", fontWeight: "700" }}>
            {"Digər xəbərlər"}
          </h2>
          {" "}
          <a href="https://ombudsman.az/az/news/2627" style={{ display: "flex", flexDirection: "column", gap: "6px", paddingBottom: "18px", borderBottom: "1px solid #E6EAF2" }}>
            <span style={{ fontSize: "13px", color: "#7A7F8C" }}>
              {"04.12.2026"}
            </span>
            <span style={{ fontSize: "16px", fontWeight: "600", lineHeight: "1.45" }}>
              {"Ombudsman Aparatında Beynəlxalq Dekolonizasiya Cəbhəsinin nümayəndə heyəti ilə görüş keçirilib"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2626" style={{ display: "flex", flexDirection: "column", gap: "6px", paddingBottom: "18px", borderBottom: "1px solid #E6EAF2" }}>
            <span style={{ fontSize: "13px", color: "#7A7F8C" }}>
              {"04.12.2026"}
            </span>
            <span style={{ fontSize: "16px", fontWeight: "600", lineHeight: "1.45" }}>
              {"Beynəlxalq Əlilliyi olan Şəxslər Günü ilə bağlı tədbir keçirilib"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2625" style={{ display: "flex", flexDirection: "column", gap: "6px", paddingBottom: "18px", borderBottom: "1px solid #E6EAF2" }}>
            <span style={{ fontSize: "13px", color: "#7A7F8C" }}>
              {"03.12.2026"}
            </span>
            <span style={{ fontSize: "16px", fontWeight: "600", lineHeight: "1.45" }}>
              {"Milli Preventiv Mexanizm fəaliyyəti çərçivəsində Penitensiar Xidmətin 7 saylı cəzaçəkmə müəssisəsinə başçəkmə keçirilib"}
            </span>
          </a>
          {" "}
          <div style={{ background: "#4B5D8A", color: "#FFFFFF", borderRadius: "16px", padding: "24px", display: "flex", flexDirection: "column", gap: "12px", marginTop: "8px" }}>
            <span style={{ fontSize: "17px", fontWeight: "700" }}>
              {"Hüququnuz pozulub?"}
            </span>
            {" "}
            <span style={{ fontSize: "14px", color: "#E3E8F4", lineHeight: "1.55" }}>
              {"Onlayn müraciət edin və ya 916 çağrı mərkəzinə zəng edin."}
            </span>
            {" "}
            <Link href="/muraciet/" style={{ background: "#6D80AC", color: "#FFFFFF", textAlign: "center", fontWeight: "600", fontSize: "15px", padding: "13px", borderRadius: "10px" }}>
              {"Müraciət et"}
            </Link>
          </div>
        </aside>
      </div>
      {" "}
      <SiteFooter />
    </div>
  );
}
