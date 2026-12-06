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
    label: "Fəaliyyət", href: OA + "/pages/41",
    items: [
      { label: "Uşaq hüquqlarının müdafiəsi", href: OA + "/pages/18" },
      { label: "Qadın hüquqları və gender bərabərliyi", href: OA + "/pages/17" },
      { label: "Əlilliyi olan şəxslərin hüquqları", href: OA + "/pages/20" },
      { label: "Hərbi qulluqçuların hüquqları", href: OA + "/pages/16" },
      { label: "Milli Preventiv Mexanizm", href: OA + "/category/news/9" },
      { label: "Müstəqil Monitorinq Mexanizmi", href: OA + "/pages/167" },
      { label: "İnformasiya əldə etmək hüququ", href: OA + "/pages/13" },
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
