// Shared navigation, news and contact data for the restyled site.
export const OA = "https://ombudsman.az/az";
const N = OA + "/news/";

export const nav = [
  { label: "Ana səhifə", href: "/" },
  {
    label: "Ombudsman", href: "/haqqinda/", key: "haqqinda",
    items: [
      { label: "Bioqrafiya", href: "/haqqinda/" },
      { label: "Müvəkkilin mandatı", href: OA + "/pages/41" },
      { label: "Fəaliyyətin hüquqi əsasları", href: OA + "/pages/5" },
      { label: "Müvəkkilin aparatı", href: OA + "/staff" },
      { label: "Təsisatın yaranma tarixi", href: OA + "/pages/1" },
    ],
  },
  {
    label: "Fəaliyyət", href: OA + "/pages/6",
    items: [
      { label: "Psixi sağlamlıq və insan hüquqları", href: OA + "/pages/140" },
      { label: "Əhali qruplarının hüquqlarının müdafiəsi", href: OA + "/pages/18" },
      { label: "İnformasiya əldə etmək hüququnun təmin edilməsi", href: OA + "/pages/13" },
      { label: "Müstəqil Monitorinq Mexanizmi", href: OA + "/pages/167" },
      { label: "Hüquqi maarifləndirmə", href: OA + "/pages/22" },
      { label: "Beynəlxalq əməkdaşlıq", href: OA + "/pages/23" },
      { label: "Elmi analitik iş", href: OA + "/pages/27" },
      { label: "İctimaiyyətlə və vətəndaş cəmiyyəti institutları ilə əməkdaşlıq", href: OA + "/pages/28" },
      { label: "Biznes və insan hüquqları", href: OA + "/pages/31" },
      { label: "İşgəncə əleyhinə milli preventiv mexanizm", href: OA + "/category/news/9" },
      { label: "İnsan hüquqlarının müdafiəsi", href: OA + "/pages/6" },
      { label: "Bərabərlik və ayrı-seçkilik üzrə monitorinq", href: OA + "/pages/164" },
    ],
  },
  {
    label: "Media", href: "/xeberler/", key: "xeberler",
    items: [
      { label: "Xəbərlər", href: "/xeberler/" },
      { label: "Hesabatlar", href: OA + "/pages/165" },
      { label: "Sənədlər", href: OA + "/pages/170" },
    ],
  },
  {
    label: "Əlaqə", href: "/elaqe/", key: "elaqe",
    items: [
      { label: "Əlaqə məlumatları", href: "/elaqe/" },
      { label: "Regional mərkəzlər", href: "/elaqe/" },
      { label: "Onlayn müraciət", href: "/muraciet/" },
    ],
  },
];

export const news = [
  { title: "Azərbaycan və Albaniya Ombudsmanları əməkdaşlığın genişləndirilməsi məsələlərini müzakirə ediblər", date: "04.12.2026", tag: "Beynəlxalq əməkdaşlıq", href: "/xeber/" },
  { title: "Ombudsman Aparatında Beynəlxalq Dekolonizasiya Cəbhəsinin nümayəndə heyəti ilə görüş keçirilib", date: "04.12.2026", tag: "Görüşlər", href: N + 2627 },
  { title: "Beynəlxalq Əlilliyi olan Şəxslər Günü ilə bağlı tədbir keçirilib", date: "04.12.2026", tag: "Tədbirlər", href: N + 2626 },
  { title: "Milli Preventiv Mexanizm fəaliyyəti çərçivəsində Penitensiar Xidmətin 7 saylı cəzaçəkmə müəssisəsinə başçəkmə keçirilib", date: "03.12.2026", tag: "MPM", href: N + 2625 },
  { title: "Ombudsman Səbinə Əliyeva AOA-nın 30 illiyinə həsr olunmuş Beynəlxalq Sammitdə və İdarə Heyətinin 27-ci iclasında iştirak edib", date: "02.12.2026", tag: "Beynəlxalq əməkdaşlıq", href: N + 2624 },
  { title: "Azərbaycan və Honkonq ombudsmanları arasında Anlaşma Memorandumu imzalanıb", date: "01.12.2026", tag: "Beynəlxalq əməkdaşlıq", href: N + 2623 },
  { title: "Gəncədə 1 Dekabr - Ümumdünya QİÇS-lə Mübarizə Günü münasibətilə maarifləndirici tədbir keçirilib", date: "30.11.2026", tag: "Maarifləndirmə", href: N + 2622 },
  { title: "Ombudsmanın Milli Preventiv Mexanizm fəaliyyəti çərçivəsində regionlarda yerləşən psixiatriya müəssisələrinə başçəkmələr həyata keçirilib", date: "27.11.2026", tag: "MPM", href: N + 2621 },
];

export const social = [
  { name: "Facebook", href: "https://www.facebook.com/ombudsmanazerbaijan" },
  { name: "Instagram", href: "https://www.instagram.com/ombudsman_azerbaijan/" },
  { name: "X", href: "https://twitter.com/ombudsman_az" },
  { name: "YouTube", href: "https://www.youtube.com/@ombudsmanazerbaijan" },
  { name: "Telegram", href: "https://t.me/ombudsmanazerbaijan" },
  { name: "WhatsApp", href: "https://whatsapp.com/channel/0029VaDWT7H3wtb9lrLPwy0m" },
];

// Official campaign banners (downloaded from ombudsman.az at build time by scripts/fetch-assets.mjs)
export const banners = [
  { img: "/banners/war-crimes.jpg", title: "Müharibə və postmüharibə dövründə törədilmiş hüquq pozuntularının araşdırılması", href: OA + "/pages/114" },
  { img: "/banners/action-program.jpg", title: "İnsan hüquqlarının müdafiəsi sahəsində Milli fəaliyyət proqramı", href: OA + "/pages/115" },
  { img: "/banners/children.jpg", title: "Uşaq hüquqlarının müdafiəsi sahəsində fəaliyyət", href: OA + "/pages/174" },
  { img: "/banners/call-center.jpg", title: "Çağrı mərkəzi — 916", href: OA + "/pages/113" },
];

export const partners = [
  { name: "OHCHR", full: "BMT-nin İnsan Hüquqları üzrə Ali Komissarlığı", href: "https://www.ohchr.org/en/ohchr_homepage" },
  { name: "GANHRI", full: "Milli İnsan Hüquqları Təsisatlarının Qlobal Alyansı", href: "https://ganhri.org/" },
  { name: "ENNHRI", full: "Milli İnsan Hüquqları Təsisatlarının Avropa Şəbəkəsi", href: "https://ennhri.org/" },
  { name: "IOI", full: "Beynəlxalq Ombudsman İnstitutu", href: "https://www.theioi.org/" },
  { name: "AOA", full: "Asiya Ombudsmanlar Assosiasiyası", href: "http://203.99.61.173/demos/wordpress/" },
  { name: "İƏT OA", full: "İƏT Ombudsmanlar Assosiasiyası", href: "http://www.oicoa.org/" },
];

export const usefulLinks = [
  { name: "Azərbaycan Respublikasının Prezidenti", href: "https://president.az/" },
  { name: "Heydər Əliyev Fondu", href: "https://heydar-aliyev-foundation.org/az" },
  { name: "Azərbaycanın Birinci vitse-prezidenti", href: "https://mehriban-aliyeva.az/" },
  { name: "Milli Məclis", href: "https://www.meclis.gov.az/index.php?lang=az" },
  { name: "Azərbaycan haqqında", href: "https://azerbaijan.az/" },
  { name: "Virtual Qarabağ", href: "https://www.virtualkarabakh.az/" },
  { name: "Xocalıya ədalət", href: "https://justiceforkhojaly.org/az/index" },
  { name: "COP29", href: "https://cop29.az/az/home" },
];

// "main-block" of the ombudsman.az home page: news feed + sidebar (same items, same order)
export const mainNews = [
  { href: "/xeber/", date: "04.12.2026", title: "Azərbaycan və Albaniya Ombudsmanları əməkdaşlığın genişləndirilməsi məsələlərini müzakirə ediblər", lead: "Asiya Ombudsmanlar Assosiasiyasının 30 illik yubileyinə həsr olunmuş Beynəlxalq Sammit çərçivəsində Azərbaycan Respublikasının İnsan Hüquqları üzrə Müvəkkili (Ombudsman) Səbinə Əliyeva ilə Albaniya Respublikasının Ombudsmanı, Aralıq dənizi Ombudsmanları Assosiasiyasının prezidenti Endrit Shabani arasında görüş keçirilib." },
  { href: N + 2627, date: "04.12.2026", title: "Ombudsman Aparatında Beynəlxalq Dekolonizasiya Cəbhəsinin nümayəndə heyəti ilə görüş keçirilib", lead: "Azərbaycan Respublikasının İnsan Hüquqları üzrə Müvəkkilinin (Ombudsmanın) Aparatında Beynəlxalq Dekolonizasiya Cəbhəsinin nümayəndə heyəti ilə görüş keçirilib." },
  { href: N + 2626, date: "04.12.2026", title: "Beynəlxalq Əlilliyi olan Şəxslər Günü ilə bağlı tədbir keçirilib", lead: "Azərbaycan Respublikasının İnsan Hüquqları Üzrə Müvəkkilinin (Ombudsmanın) Şimal-Qərb Regional Mərkəzi tərəfindən Azərbaycan Respublikası Əmək və Əhalinin Sosial Müdafiəsi Nazirliyinin tabeliyində Sosial Xidmətlər Agentliyinin Şəki Reabilitasiya Mərkəzində 3 Dekabr – Beynəlxalq Əlilliyi olan Şəxslər Günü ilə əlaqədar tədbir keçirilib." },
  { href: N + 2625, date: "03.12.2026", title: "Milli Preventiv Mexanizm fəaliyyəti çərçivəsində Penitensiar Xidmətin 7 saylı cəzaçəkmə müəssisəsinə başçəkmə keçirilib", lead: "Azərbaycan Respublikasının İnsan Hüquqları üzrə Müvəkkilinin (Ombudsmanın) Milli Preventiv Mexanizm fəaliyyəti çərçivəsində Milli Preventiv Qrupun (MPQ) üzvləri tərəfindən Ədliyyə Nazirliyinin Penitensiar Xidmətinin 7 saylı Cəzaçəkmə Müəssisəsinə başçəkmə həyata keçirilib." },
  { href: N + 2624, date: "02.12.2026", title: "Ombudsman Səbinə Əliyeva AOA-nın 30 illiyinə həsr olunmuş Beynəlxalq Sammitdə və İdarə Heyətinin 27-ci iclasında iştirak edib", lead: "Azərbaycan Respublikasının İnsan Hüquqları üzrə Müvəkkili (Ombudsman), Asiya Ombudsmanlar Assosiasiyasının (AOA) vitse-prezidenti Səbinə Əliyeva Çin Xalq Respublikasının Honkonq xüsusi inzibati ərazisində Assosiasiyanın yaradılmasının 30 illiyinə həsr olunmuş Beynəlxalq Sammitdə iştirak edib." },
  { href: N + 2623, date: "01.12.2026", title: "Azərbaycan və Honkonq ombudsmanları arasında Anlaşma Memorandumu imzalanıb", lead: "Azərbaycan Respublikasının İnsan Hüquqları üzrə Müvəkkili (Ombudsman), Asiya Ombudsmanlar Assosiasiyasının (AOA) vitse-prezidenti Səbinə Əliyeva AOA-nın 30-cu ildönümünə həsr edilmiş beynəlxalq sammitdə və təşkilatın İdarə Heyətinin 27-ci toplantısında iştirak etmək məqsədilə Çin Xalq Respublikasının Honkonq xüsusi inzibati ərazisində səfərdədir." },
];

// clickable areas of the regional map (ombudsman.az <map id="workmap">, coords on a 284px image → %)
const px = (x1, y1, x2, y2) => ({ left: (x1 / 284) * 100, top: (y1 / 284) * 100, width: ((x2 - x1) / 284) * 100, height: ((y2 - y1) / 284) * 100 });
export const mapAreas = [
  { name: "Şəki", region: "sheki", ...px(86, 25, 126, 41) },
  { name: "Quba", region: "guba", ...px(167, 49, 211, 64) },
  { name: "Bakı", region: "baku", ...px(210, 92, 260, 112) },
  { name: "Masallı", region: "masalli", ...px(175, 145, 230, 162) },
  { name: "Qarabağ", region: "karabakh", ...px(103, 122, 170, 140) },
  { name: "Gəncə", region: "ganja", ...px(57, 83, 111, 98) },
  { name: "Naxçıvan", region: "nakhchivan", ...px(41, 160, 109, 176) },
];
