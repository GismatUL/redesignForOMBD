import Link from "next/link";
import MobileHeader from "../components/MobileHeader";

export const metadata = { title: "Xəbər — Ombudsman" };

export default function ArticlePage() {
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
              <Link href="/xeberler/" style={{ color: "#005A82", fontWeight: "700", borderBottom: "2px solid #005A82", paddingBottom: "4px" }}>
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
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "40px 24px 80px", display: "flex", flexWrap: "wrap", gap: "56px" }}>
        <article style={{ flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
          <nav aria-label="Naviqasiya zənciri" style={{ fontSize: "14px", color: "#5A6778", display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <Link href="/" style={{ color: "#005A82" }}>
              {"Ana səhifə"}
            </Link>
            <span aria-hidden="true">
              {"/"}
            </span>
            <Link href="/xeberler/" style={{ color: "#005A82" }}>
              {"Xəbərlər"}
            </Link>
          </nav>
          {" "}
          <span style={{ fontSize: "14px", fontWeight: "600", color: "#005A82" }}>
            {"04.12.2026 · Beynəlxalq əməkdaşlıq"}
          </span>
          {" "}
          <h1 style={{ margin: "0", fontSize: "42px", lineHeight: "1.18", fontWeight: "800", letterSpacing: "-0.02em", color: "#0B2545" }}>
            {"Azərbaycan və Albaniya Ombudsmanları əməkdaşlığın genişləndirilməsi məsələlərini müzakirə ediblər"}
          </h1>
          {" "}
          <div style={{ aspectRatio: "16 / 9", borderRadius: "18px", background: "linear-gradient(135deg, #0B2545 0%, #1D4E89 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
          </div>
          {" "}
          <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#0E1B2C", fontWeight: "500" }}>
            {"Asiya Ombudsmanlar Assosiasiyasının 30 illik yubileyinə həsr olunmuş Beynəlxalq Sammit çərçivəsində Azərbaycan Respublikasının İnsan Hüquqları üzrə Müvəkkili (Ombudsman) Səbinə Əliyeva ilə Albaniya Respublikasının Ombudsmanı, Aralıq dənizi Ombudsmanları Assosiasiyasının prezidenti Endrit Shabani arasında görüş keçirilib."}
          </p>
          {" "}
          <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", color: "#2F3B4A" }}>
            {"Görüşdə iki ölkənin ombudsman təsisatları arasında əməkdaşlığın genişləndirilməsi, insan hüquqlarının müdafiəsi sahəsində təcrübə mübadiləsi və birgə təşəbbüslərin həyata keçirilməsi məsələləri müzakirə olunub. Həmçinin Azərbaycanın Aralıq dənizi Ombudsmanları Assosiasiyasına üzvlük perspektivləri ətrafında fikir mübadiləsi aparılıb."}
          </p>
          {" "}
          <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", color: "#2F3B4A" }}>
            {"Səbinə Əliyeva Azərbaycanda insan hüquq və azadlıqlarının müdafiəsi istiqamətində həyata keçirilən islahatlar, Ombudsman təsisatının fəaliyyəti və mandatı çərçivəsində görülən işlər barədə məlumat verib. Albaniya Respublikasının Ombudsmanı Endrit Shabani ölkəmizdə insan hüquqlarının müdafiəsi sahəsində həyata keçirilən islahatları yüksək qiymətləndirib, iki təsisat arasında əməkdaşlığın inkişafında maraqlı olduğunu bildirib."}
          </p>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center", borderTop: "1px solid #E3E8EE", paddingTop: "22px" }}>
            <span style={{ fontSize: "14px", fontWeight: "600", color: "#4A5565", marginRight: "6px" }}>
              {"Paylaş:"}
            </span>
            {" "}
            <a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fombudsman.az%2Faz%2Fnews%2F2628" style={{ padding: "10px 16px", border: "1px solid #D5DCE4", borderRadius: "10px", fontSize: "14px", fontWeight: "600" }}>
              {"Facebook"}
            </a>
            {" "}
            <a href="https://x.com/intent/post?url=https%3A%2F%2Fombudsman.az%2Faz%2Fnews%2F2628" style={{ padding: "10px 16px", border: "1px solid #D5DCE4", borderRadius: "10px", fontSize: "14px", fontWeight: "600" }}>
              {"X"}
            </a>
            {" "}
            <a href="https://t.me/share/url?url=https%3A%2F%2Fombudsman.az%2Faz%2Fnews%2F2628" style={{ padding: "10px 16px", border: "1px solid #D5DCE4", borderRadius: "10px", fontSize: "14px", fontWeight: "600" }}>
              {"Telegram"}
            </a>
            {" "}
            <a href="https://wa.me/?text=https%3A%2F%2Fombudsman.az%2Faz%2Fnews%2F2628" style={{ padding: "10px 16px", border: "1px solid #D5DCE4", borderRadius: "10px", fontSize: "14px", fontWeight: "600" }}>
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
          <a href="https://ombudsman.az/az/news/2627" style={{ display: "flex", flexDirection: "column", gap: "6px", paddingBottom: "18px", borderBottom: "1px solid #E3E8EE" }}>
            <span style={{ fontSize: "13px", color: "#5A6778" }}>
              {"04.12.2026"}
            </span>
            <span style={{ fontSize: "16px", fontWeight: "600", lineHeight: "1.45" }}>
              {"Ombudsman Aparatında Beynəlxalq Dekolonizasiya Cəbhəsinin nümayəndə heyəti ilə görüş keçirilib"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2626" style={{ display: "flex", flexDirection: "column", gap: "6px", paddingBottom: "18px", borderBottom: "1px solid #E3E8EE" }}>
            <span style={{ fontSize: "13px", color: "#5A6778" }}>
              {"04.12.2026"}
            </span>
            <span style={{ fontSize: "16px", fontWeight: "600", lineHeight: "1.45" }}>
              {"Beynəlxalq Əlilliyi olan Şəxslər Günü ilə bağlı tədbir keçirilib"}
            </span>
          </a>
          {" "}
          <a href="https://ombudsman.az/az/news/2625" style={{ display: "flex", flexDirection: "column", gap: "6px", paddingBottom: "18px", borderBottom: "1px solid #E3E8EE" }}>
            <span style={{ fontSize: "13px", color: "#5A6778" }}>
              {"03.12.2026"}
            </span>
            <span style={{ fontSize: "16px", fontWeight: "600", lineHeight: "1.45" }}>
              {"Milli Preventiv Mexanizm fəaliyyəti çərçivəsində Penitensiar Xidmətin 7 saylı cəzaçəkmə müəssisəsinə başçəkmə keçirilib"}
            </span>
          </a>
          {" "}
          <div style={{ background: "#0B2545", color: "#FFFFFF", borderRadius: "16px", padding: "24px", display: "flex", flexDirection: "column", gap: "12px", marginTop: "8px" }}>
            <span style={{ fontSize: "17px", fontWeight: "700" }}>
              {"Hüququnuz pozulub?"}
            </span>
            {" "}
            <span style={{ fontSize: "14px", color: "#C9D6E5", lineHeight: "1.55" }}>
              {"Onlayn müraciət edin və ya 916 çağrı mərkəzinə zəng edin."}
            </span>
            {" "}
            <Link href="/muraciet/" style={{ background: "#0072A3", color: "#FFFFFF", textAlign: "center", fontWeight: "600", fontSize: "15px", padding: "13px", borderRadius: "10px" }}>
              {"Müraciət et"}
            </Link>
          </div>
        </aside>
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
