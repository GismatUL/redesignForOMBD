import Link from "next/link";
import MobileHeader from "../components/MobileHeader";

export const metadata = { title: "Ombudsman haqqında" };

export default function AboutPage() {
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
              <Link href="/haqqinda/" aria-current="page" style={{ color: "#005A82", fontWeight: "700", borderBottom: "2px solid #005A82", paddingBottom: "4px" }}>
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
      <section style={{ background: "#F3F6F9" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "40px 24px 56px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <nav aria-label="Naviqasiya zənciri" style={{ fontSize: "14px", color: "#5A6778", display: "flex", gap: "8px" }}>
            <Link href="/" style={{ color: "#005A82" }}>
              {"Ana səhifə"}
            </Link>
            <span aria-hidden="true">
              {"/"}
            </span>
            <span>
              {"Ombudsman"}
            </span>
          </nav>
          {" "}
          <h1 style={{ margin: "0", fontSize: "48px", fontWeight: "800", letterSpacing: "-0.02em", color: "#0B2545" }}>
            {"Ombudsman haqqında"}
          </h1>
          {" "}
          <p style={{ margin: "0", fontSize: "18px", color: "#4A5565", lineHeight: "1.6", maxWidth: "760px" }}>
            {"İnsan Hüquqları üzrə Müvəkkil dövlət orqanları, bələdiyyələr və vəzifəli şəxslər tərəfindən pozulmuş insan hüquq və azadlıqlarının bərpası üçün fəaliyyət göstərir."}
          </p>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", paddingTop: "12px" }}>
            <a href="#bio" style={{ padding: "10px 16px", borderRadius: "999px", background: "#0B2545", color: "#FFFFFF", fontSize: "14px", fontWeight: "600" }}>
              {"Bioqrafiya"}
            </a>
            {" "}
            <a href="#mandat" style={{ padding: "10px 16px", borderRadius: "999px", background: "#FFFFFF", border: "1px solid #D5DCE4", fontSize: "14px", fontWeight: "600" }}>
              {"Mandat"}
            </a>
            {" "}
            <a href="#huquqi" style={{ padding: "10px 16px", borderRadius: "999px", background: "#FFFFFF", border: "1px solid #D5DCE4", fontSize: "14px", fontWeight: "600" }}>
              {"Hüquqi əsas"}
            </a>
            {" "}
            <a href="#aparat" style={{ padding: "10px 16px", borderRadius: "999px", background: "#FFFFFF", border: "1px solid #D5DCE4", fontSize: "14px", fontWeight: "600" }}>
              {"Aparatın strukturu"}
            </a>
            {" "}
            <a href="https://ombudsman.az/az/pages/1" style={{ padding: "10px 16px", borderRadius: "999px", background: "#FFFFFF", border: "1px solid #D5DCE4", fontSize: "14px", fontWeight: "600" }}>
              {"Yaranma tarixi"}
            </a>
          </div>
        </div>
      </section>
      {" "}
      <section id="bio">
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "72px 24px", display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "flex-start" }}>
          <div style={{ flex: "1 1 320px", maxWidth: "420px", aspectRatio: "4 / 5", borderRadius: "18px", background: "linear-gradient(135deg, #0B2545 0%, #1D4E89 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/logo.png"} alt="" aria-hidden="true" style={{ width: "34%", maxWidth: "220px", opacity: "0.22" }} />
          </div>
          {" "}
          <div style={{ flex: "999 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
            <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#005A82" }}>
              {"İnsan Hüquqları üzrə Müvəkkil"}
            </span>
            {" "}
            <h2 style={{ margin: "0", fontSize: "40px", fontWeight: "800", color: "#0B2545" }}>
              {"Səbinə Əliyeva"}
            </h2>
            {" "}
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.7", color: "#4A5565" }}>
              {"29 noyabr 2019-cu ildə Milli Məclis tərəfindən Azərbaycan Respublikasının İnsan Hüquqları üzrə Müvəkkili (Ombudsman) seçilmiş, 3 noyabr 2026-cı ildə Prezident İlham Əliyevin təqdim etdiyi üç namizəd sırasından mütləq səs çoxluğu ilə yenidən bu vəzifəyə seçilmişdir. Asiya Ombudsmanlar Assosiasiyasının vitse-prezidenti, İƏT Ombudsmanlar Assosiasiyasının İdarə Heyətinin üzvüdür."}
            </p>
            {" "}
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.7", color: "#4A5565" }}>
              {"1980-ci ildə Bakıda anadan olub. Bakı Dövlət Universitetinin Hüquq fakültəsini bakalavr və magistr (Dövlət hüququ) pillələrində fərqlənmə diplomu ilə bitirib, Prezident yanında Dövlət İdarəçilik Akademiyasında Beynəlxalq münasibətlər ixtisası üzrə təhsil alıb. 2000-ci ildən Konstitusiya Məhkəməsində çalışıb, 2015-ci ildən Aparat rəhbərinin müavini olub. “Dövlət qulluğunda fərqlənmə” medalı və digər dövlət təltiflərinə layiq görülüb."}
            </p>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "8px" }}>
              <a href="https://ombudsman.az/az/biography" style={{ padding: "13px 22px", borderRadius: "10px", border: "1px solid #C5CFDA", fontWeight: "600", fontSize: "15px" }}>
                {"Tam bioqrafiya"}
              </a>
              {" "}
              <Link href="/muraciet/" style={{ padding: "13px 22px", borderRadius: "10px", background: "#0072A3", color: "#FFFFFF", fontWeight: "600", fontSize: "15px" }}>
                {"Qəbula yazıl"}
              </Link>
            </div>
          </div>
        </div>
      </section>
      {" "}
      <section id="mandat" style={{ background: "#0B2545", color: "#FFFFFF" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "72px 24px", display: "flex", flexDirection: "column", gap: "32px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <h2 style={{ margin: "0", fontSize: "34px", fontWeight: "700" }}>
              {"Mandat"}
            </h2>
            {" "}
            <p style={{ margin: "0", fontSize: "17px", color: "#C9D6E5", maxWidth: "680px", lineHeight: "1.6" }}>
              {"Ombudsman müstəqildir və yalnız Konstitusiyaya və qanunlara tabedir."}
            </p>
          </div>
          {" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
            <div style={{ border: "1px solid #284466", borderRadius: "14px", padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontSize: "18px", fontWeight: "700" }}>
                {"Şikayətlərə baxılması"}
              </span>
              <span style={{ fontSize: "15px", color: "#C9D6E5", lineHeight: "1.55" }}>
                {"Hüquq pozuntuları ilə bağlı müraciətlərin araşdırılması"}
              </span>
            </div>
            {" "}
            <div style={{ border: "1px solid #284466", borderRadius: "14px", padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontSize: "18px", fontWeight: "700" }}>
                {"Preventiv baxışlar"}
              </span>
              <span style={{ fontSize: "15px", color: "#C9D6E5", lineHeight: "1.55" }}>
                {"Azadlıqdan məhrumetmə yerlərinə əvvəlcədən xəbərdarlıqsız baxışlar"}
              </span>
            </div>
            {" "}
            <div style={{ border: "1px solid #284466", borderRadius: "14px", padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontSize: "18px", fontWeight: "700" }}>
                {"Məruzələr"}
              </span>
              <span style={{ fontSize: "15px", color: "#C9D6E5", lineHeight: "1.55" }}>
                {"İllik və tematik məruzələrin hazırlanması"}
              </span>
            </div>
            {" "}
            <div style={{ border: "1px solid #284466", borderRadius: "14px", padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontSize: "18px", fontWeight: "700" }}>
                {"Hüquqi maarifləndirmə"}
              </span>
              <span style={{ fontSize: "15px", color: "#C9D6E5", lineHeight: "1.55" }}>
                {"Əhalinin hüquqi biliklərinin artırılması"}
              </span>
            </div>
          </div>
        </div>
      </section>
      {" "}
      <section id="huquqi">
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "72px 24px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
          <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
            <h2 style={{ margin: "0", fontSize: "34px", fontWeight: "700" }}>
              {"Hüquqi əsas"}
            </h2>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #E3E8EE" }}>
              <a href="https://ombudsman.az/az/pages/5" style={{ display: "flex", gap: "16px", alignItems: "center", padding: "18px 4px", borderBottom: "1px solid #E3E8EE" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                  <path d="M14 3v6h6" />
                </svg>
                <span style={{ fontSize: "16px", fontWeight: "600", flex: "1" }}>
                  {"Azərbaycan Respublikasının Konstitusiyası"}
                </span>
              </a>
              {" "}
              <a href="https://ombudsman.az/az/pages/5" style={{ display: "flex", gap: "16px", alignItems: "center", padding: "18px 4px", borderBottom: "1px solid #E3E8EE" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                  <path d="M14 3v6h6" />
                </svg>
                <span style={{ fontSize: "16px", fontWeight: "600", flex: "1" }}>
                  {"“İnsan hüquqları üzrə müvəkkil (Ombudsman) haqqında” Konstitusiya Qanunu"}
                </span>
              </a>
              {" "}
              <a href="https://ombudsman.az/az/pages/5" style={{ display: "flex", gap: "16px", alignItems: "center", padding: "18px 4px", borderBottom: "1px solid #E3E8EE" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                  <path d="M14 3v6h6" />
                </svg>
                <span style={{ fontSize: "16px", fontWeight: "600", flex: "1" }}>
                  {"Beynəlxalq müqavilələr"}
                </span>
              </a>
            </div>
          </div>
          {" "}
          <div id="aparat" style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
            <h2 style={{ margin: "0", fontSize: "34px", fontWeight: "700" }}>
              {"Aparatın strukturu"}
            </h2>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ background: "#0B2545", color: "#FFFFFF", borderRadius: "12px", padding: "18px 20px", fontWeight: "700" }}>
                {"İnsan Hüquqları üzrə Müvəkkil"}
              </div>
              {" "}
              <div style={{ marginLeft: "24px", borderLeft: "2px solid #D5DCE4", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ background: "#F3F6F9", borderRadius: "12px", padding: "16px 20px", fontWeight: "600" }}>
                  {"Aparat"}
                </div>
                {" "}
                <div style={{ background: "#F3F6F9", borderRadius: "12px", padding: "16px 20px", fontWeight: "600" }}>
                  {"Regional mərkəzlər (6)"}
                </div>
                {" "}
                <div style={{ background: "#F3F6F9", borderRadius: "12px", padding: "16px 20px", fontWeight: "600" }}>
                  {"Vətəndaşların Qəbul Mərkəzi"}
                </div>
              </div>
              {" "}
              <a href="https://ombudsman.az/az/staff" style={{ fontWeight: "600", fontSize: "15px", color: "#005A82", paddingTop: "8px" }}>
                {"Aparatın əməkdaşları →"}
              </a>
            </div>
          </div>
        </div>
      </section>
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
