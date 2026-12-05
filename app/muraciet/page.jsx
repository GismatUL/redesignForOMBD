import Link from "next/link";
import MobileApply from "../components/MobileApply";

export const metadata = { title: "Onlayn müraciət — Ombudsman" };

export default function ApplyPage() {
  return (
    <>
      <div className="d-only">
        <div style={{ fontFamily: "Inter, system-ui, sans-serif", color: "#0E1B2C", background: "#F3F6F9", minWidth: "0" }}>
          <header style={{ borderBottom: "1px solid #E3E8EE", background: "#FFFFFF" }}>
            <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "18px 24px", display: "flex", flexWrap: "wrap", gap: "16px 32px", alignItems: "center", justifyContent: "space-between" }}>
              <Link href="/" style={{ display: "flex", gap: "14px", alignItems: "center", minWidth: "0" }}>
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
              </Link>
              {" "}
              <div style={{ display: "flex", gap: "16px", alignItems: "center", fontSize: "14px", color: "#4A5565" }}>
                <span>
                  {"Kömək lazımdır? Zəng edin: "}
                  <strong style={{ color: "#0B2545" }}>
                    {"916"}
                  </strong>
                </span>
              </div>
            </div>
          </header>
          {" "}
          <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "40px 24px 80px", display: "flex", flexDirection: "column", gap: "28px" }}>
            <nav aria-label="Naviqasiya zənciri" style={{ fontSize: "14px", color: "#5A6778", display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <Link href="/" style={{ color: "#005A82" }}>
                {"Ana səhifə"}
              </Link>
              <span aria-hidden="true">
                {"/"}
              </span>
              <span>
                {"Onlayn müraciət"}
              </span>
            </nav>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <h1 style={{ margin: "0", fontSize: "40px", fontWeight: "800", letterSpacing: "-0.02em", color: "#0B2545" }}>
                {"Ombudsmana müraciət"}
              </h1>
              {" "}
              <p style={{ margin: "0", fontSize: "17px", color: "#4A5565", lineHeight: "1.6", maxWidth: "720px" }}>
                {"Şikayətinizi aşağıdakı forma ilə göndərin. Müraciətiniz qeydə alınacaq və nəticə barədə sizə məlumat veriləcək."}
              </p>
            </div>
            {" "}
            <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <li style={{ flex: "1 1 200px", display: "flex", gap: "12px", alignItems: "center", background: "#FFFFFF", border: "2px solid #0072A3", borderRadius: "12px", padding: "14px 16px" }}>
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#0072A3", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px" }}>
                  {"1"}
                </span>
                <span style={{ fontWeight: "600", fontSize: "15px" }}>
                  {"Şəxsi məlumatlar"}
                </span>
              </li>
              <li style={{ flex: "1 1 200px", display: "flex", gap: "12px", alignItems: "center", background: "#FFFFFF", border: "1px solid #E3E8EE", borderRadius: "12px", padding: "14px 16px" }}>
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#E6ECF2", color: "#4A5565", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px" }}>
                  {"2"}
                </span>
                <span style={{ fontWeight: "600", fontSize: "15px", color: "#4A5565" }}>
                  {"Şikayətin məzmunu"}
                </span>
              </li>
              <li style={{ flex: "1 1 200px", display: "flex", gap: "12px", alignItems: "center", background: "#FFFFFF", border: "1px solid #E3E8EE", borderRadius: "12px", padding: "14px 16px" }}>
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#E6ECF2", color: "#4A5565", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px" }}>
                  {"3"}
                </span>
                <span style={{ fontWeight: "600", fontSize: "15px", color: "#4A5565" }}>
                  {"Təsdiq və göndər"}
                </span>
              </li>
            </ol>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "flex-start" }}>
              <form style={{ flex: "999 1 560px", minWidth: "0", background: "#FFFFFF", border: "1px solid #E3E8EE", borderRadius: "18px", padding: "32px", display: "flex", flexDirection: "column", gap: "22px", boxSizing: "border-box" }}>
                <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>
                  {"Şəxsi məlumatlar"}
                </h2>
                {" "}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px" }}>
                  <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
                    {"Ad *"}
                    <input type="text" placeholder="Adınız" style={{ height: "48px", border: "1px solid #C5CFDA", borderRadius: "10px", padding: "0 14px", fontSize: "15px", fontFamily: "inherit" }} />
                  </label>
                  {" "}
                  <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
                    {"Soyad *"}
                    <input type="text" placeholder="Soyadınız" style={{ height: "48px", border: "1px solid #C5CFDA", borderRadius: "10px", padding: "0 14px", fontSize: "15px", fontFamily: "inherit" }} />
                  </label>
                  {" "}
                  <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
                    {"Ata adı"}
                    <input type="text" placeholder="Ata adınız" style={{ height: "48px", border: "1px solid #C5CFDA", borderRadius: "10px", padding: "0 14px", fontSize: "15px", fontFamily: "inherit" }} />
                  </label>
                </div>
                {" "}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px" }}>
                  <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
                    {"Mobil telefon *"}
                    <input type="tel" placeholder="+994 __ ___ __ __" style={{ height: "48px", border: "1px solid #C5CFDA", borderRadius: "10px", padding: "0 14px", fontSize: "15px", fontFamily: "inherit" }} />
                  </label>
                  {" "}
                  <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
                    {"E-poçt"}
                    <input type="email" placeholder="ad@numune.az" style={{ height: "48px", border: "1px solid #C5CFDA", borderRadius: "10px", padding: "0 14px", fontSize: "15px", fontFamily: "inherit" }} />
                  </label>
                </div>
                {" "}
                <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
                  {"Yaşayış ünvanı *"}
                  <input type="text" placeholder="Şəhər/rayon, küçə, ev" style={{ height: "48px", border: "1px solid #C5CFDA", borderRadius: "10px", padding: "0 14px", fontSize: "15px", fontFamily: "inherit" }} />
                </label>
                {" "}
                <div style={{ height: "1px", background: "#E3E8EE" }} />
                {" "}
                <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>
                  {"Şikayətin məzmunu"}
                </h2>
                {" "}
                <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
                  {"Kimin barəsində şikayət edirsiniz? *"}
                  <select style={{ height: "48px", border: "1px solid #C5CFDA", borderRadius: "10px", padding: "0 14px", fontSize: "15px", fontFamily: "inherit", background: "#FFFFFF" }}>
                    <option>
                      {"Dövlət orqanı / vəzifəli şəxs seçin"}
                    </option>
                    <option>
                      {"Dövlət orqanı"}
                    </option>
                    <option>
                      {"Bələdiyyə orqanı"}
                    </option>
                    <option>
                      {"Vəzifəli şəxs"}
                    </option>
                    <option>
                      {"Digər"}
                    </option>
                  </select>
                </label>
                {" "}
                <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600" }}>
                  {"Müraciətin mətni *"}
                  <textarea rows={7} placeholder="Hadisəni, tarixi və hansı hüququnuzun pozulduğunu qısaca təsvir edin" style={{ border: "1px solid #C5CFDA", borderRadius: "10px", padding: "12px 14px", fontSize: "15px", fontFamily: "inherit", resize: "vertical" }} />
                </label>
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "14px", fontWeight: "600" }}>
                    {"Sənədlər (istəyə görə)"}
                  </span>
                  {" "}
                  <label style={{ border: "1.5px dashed #A9B6C4", borderRadius: "12px", padding: "22px", display: "flex", gap: "14px", alignItems: "center", cursor: "pointer", background: "#F8FAFC" }}>
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#005A82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
                    </svg>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                      <span style={{ fontSize: "15px", fontWeight: "600", color: "#0B2545" }}>
                        {"Fayl əlavə edin"}
                      </span>
                      <span style={{ fontSize: "13px", color: "#5A6778" }}>
                        {"PDF, JPG və ya PNG"}
                      </span>
                    </span>
                    <input type="file" style={{ position: "absolute", width: "1px", height: "1px", opacity: "0" }} />
                  </label>
                </div>
                {" "}
                <label style={{ display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "14px", color: "#4A5565", lineHeight: "1.5" }}>
                  <input type="checkbox" style={{ width: "20px", height: "20px", margin: "0", flexShrink: "0" }} />
                  {"Təqdim etdiyim məlumatların doğru olduğunu təsdiq edirəm və şəxsi məlumatlarımın müraciətə baxılması məqsədilə emalına razıyam."}
                </label>
                {" "}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "flex-end" }}>
                  <button type="button" style={{ height: "50px", padding: "0 24px", borderRadius: "10px", border: "1px solid #C5CFDA", background: "#FFFFFF", fontSize: "15px", fontWeight: "600", fontFamily: "inherit", color: "#0B2545", cursor: "pointer" }}>
                    {"Qaralama kimi saxla"}
                  </button>
                  {" "}
                  <button type="submit" style={{ height: "50px", padding: "0 28px", borderRadius: "10px", border: "0", background: "#0072A3", fontSize: "15px", fontWeight: "600", fontFamily: "inherit", color: "#FFFFFF", cursor: "pointer" }}>
                    {"Müraciəti göndər"}
                  </button>
                </div>
              </form>
              {" "}
              <aside style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ background: "#0B2545", color: "#FFFFFF", borderRadius: "18px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <h2 style={{ margin: "0", fontSize: "18px", fontWeight: "700" }}>
                    {"Başqa yolla müraciət"}
                  </h2>
                  {" "}
                  <a href="https://www.e-gov.az" style={{ color: "#FFFFFF", display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #284466", fontSize: "15px" }}>
                    {"e-Hökumət portalı"}
                    <span aria-hidden="true">
                      {"→"}
                    </span>
                  </a>
                  {" "}
                  <span style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #284466", fontSize: "15px" }}>
                    {"Çağrı mərkəzi"}
                    <strong>
                      {"916"}
                    </strong>
                  </span>
                  {" "}
                  <span style={{ padding: "12px 0 0", fontSize: "14px", color: "#C9D6E5", lineHeight: "1.55" }}>
                    {"Şəxsən: Bakı, Üzeyir Hacıbəyli küç. 80, Hökumət evi, II Ala qapı. B.e.–Cümə, 09:00–18:00"}
                  </span>
                </div>
                {" "}
                <div style={{ background: "#FFFFFF", border: "1px solid #E3E8EE", borderRadius: "18px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <h2 style={{ margin: "0", fontSize: "18px", fontWeight: "700" }}>
                    {"Müraciət etməzdən əvvəl"}
                  </h2>
                  {" "}
                  <ul style={{ margin: "0", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px", color: "#4A5565", lineHeight: "1.55" }}>
                    <li>
                      {"Hansı orqan və ya vəzifəli şəxsin hüququnuzu pozduğunu göstərin."}
                    </li>
                    <li>
                      {"Əlinizdə olan sənədlərin surətlərini əlavə edin."}
                    </li>
                    <li>
                      {"Şikayət hüququn pozulduğu gündən və ya bundan xəbər tutduğunuz gündən bir il müddətində verilir; anonim şikayətlərə və məhkəmədə baxılan işlərə baxılmır."}
                    </li>
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
      <div className="m-only">
        <MobileApply />
      </div>
    </>
  );
}
