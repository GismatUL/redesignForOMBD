import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import MobileHeader from "./components/MobileHeader";
import HeroSlider from "./components/HeroSlider";
import NewsRail from "./components/NewsRail";
import SectionTitle from "./components/SectionTitle";
import Ornament from "./components/Ornament";
import SmartLink from "./components/SmartLink";
import { OA, banners } from "./data/site";
import { Monitor, File, Info, Headset, Arrow } from "./components/Icons";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

const ways = [
  { icon: Monitor, title: "e-Hökumət portalı ilə", text: "ASAN İmza və ya SİMA ilə giriş", href: "https://www.e-gov.az" },
  { icon: File, title: "Birbaşa müraciət", text: "Sayt üzərindən şikayət formu", href: "/muraciet/" },
  { icon: Info, title: "İnformasiya sorğusu", text: "Məlumat əldə etmək hüququ", href: OA + "/pages/13" },
  { icon: Headset, title: "Çağrı mərkəzi — 916", text: "Şifahi müraciət və məsləhət", href: "tel:916" },
];

const groups = [
  ["Uşaqlar", "Uşaq hüquqları və uşaqlarla bağlı müraciətlər", 18],
  ["Qadınlar", "Gender bərabərliyi və qadın hüquqları", 17],
  ["Əlilliyi olan şəxslər", "Əlçatanlıq və bərabər imkanlar", 20],
  ["Yaşlılar", "Yaşlı vətəndaşların sosial hüquqları", 19],
  ["Hərbi qulluqçular", "Hərbçilərin hüquqlarının müdafiəsi", 16],
  ["Şəhid ailələri və veteranlar", "Sosial müdafiə və dəstək", 21],
  ["Azadlıqdan məhrum edilmiş şəxslər", "Saxlanılma yerlərində hüquqların təmini", 15],
  ["Qaçqınlar və miqrantlar", "Məcburi köçkünlər, qaçqınlar, miqrantlar", 14],
];

const mandates = [
  ["MPM", "Milli Preventiv Mexanizm", "İşgəncə və digər qəddar rəftarın qarşısının alınması", OA + "/category/news/9"],
  ["MMM", "Müstəqil Monitorinq Mexanizmi", "Əlilliyi olan şəxslərin hüquqları üzrə monitorinq", OA + "/pages/167"],
  ["MƏLUMAT", "Məlumat əldə etmək hüququ", "İnformasiya sahiblərinin fəaliyyətinə nəzarət", OA + "/pages/13"],
  ["BƏRABƏRLİK", "Bərabərlik və ayrı-seçkiliyin monitorinqi", "Ayrı-seçkiliyə qarşı müdafiə", OA + "/pages/41"],
];

const regions = [
  ["Bakı", "Mərkəzi aparat", ""], ["Gəncə", "Qərb regional mərkəzi", "?region=ganja"], ["Şəki", "Şimal-Qərb regional mərkəzi", "?region=sheki"],
  ["Masallı", "Cənub regional mərkəzi", "?region=masalli"], ["Quba", "Şimal regional mərkəzi", "?region=guba"],
  ["Qarabağ", "Qarabağ regional mərkəzi", "?region=karabakh"], ["Naxçıvan", "Naxçıvan regional mərkəzi", "?region=nakhchivan"],
];

const docs = [["İllik məruzələr", "pages/165"], ["Tematik məruzələr", "pages/165"], ["Bəyanatlar", "pages/165"], ["Faktaraşdırıcı missiyaların hesabatları", "pages/165"], ["Nəşrlər və elektron kitabxana", "pages/170"]];

export default function HomePage() {
  return (
    <div className="site">
      <div className="d-only"><SiteHeader active="home" /></div>
      <div className="m-only"><MobileHeader /></div>

      <main>
        <section className="wrap hero">
          <HeroSlider />
          <NewsRail />
        </section>

        <section className="wrap sec sec--tight">
          <SectionTitle>Fəaliyyət istiqamətləri</SectionTitle>
          <div className="banners">
            {banners.map((b) => (
              <a key={b.img} href={b.href} className="banner">
                <span className="banner-img"><img src={BASE + b.img} alt={b.title} loading="lazy" /></span>
                <span className="banner-title">{b.title}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="wrap sec">
          <SectionTitle>Müraciət yolları</SectionTitle>
          <div className="tiles">
            {ways.map(({ icon: Icon, title, text, href }) => (
              <SmartLink key={title} href={href} className="tile">
                <Ornament className="tile-orn" color="#FFFFFF" opacity={0.4} />
                <span className="tile-icon"><Icon width={26} height={26} /></span>
                <span className="tile-title">{title}</span>
                <span className="tile-text">{text}</span>
              </SmartLink>
            ))}
          </div>
        </section>

        <section className="band">
          <div className="wrap sec">
            <SectionTitle>Kimin hüquqlarını müdafiə edirik</SectionTitle>
            <div className="cards">
              {groups.map(([t, d, p]) => (
                <a key={t} href={`${OA}/pages/${p}`} className="card">
                  <span className="card-title">{t}</span>
                  <span className="card-text">{d}</span>
                  <span className="card-go"><Arrow width={18} height={18} /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap sec">
          <SectionTitle>Xüsusi mandatlar</SectionTitle>
          <div className="tiles tiles--deep">
            {mandates.map(([k, t, d, h]) => (
              <a key={k} href={h} className="tile">
                <Ornament className="tile-orn" color="#FFFFFF" opacity={0.4} />
                <span className="tile-kicker">{k}</span>
                <span className="tile-title">{t}</span>
                <span className="tile-text">{d}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="band">
          <div className="wrap sec split">
            <div>
              <SectionTitle>Regional mərkəzlər</SectionTitle>
              <p className="lead">Paytaxta gəlmədən, yaşadığınız bölgədəki mərkəzdə qəbula yazıla bilərsiniz.</p>
              <a href={OA + "/elaqe"} className="map"><img src={BASE + "/banners/regions-map.jpg"} alt="Müvəkkilin aparatı və regional mərkəzlərinin xəritəsi: Bakı, Gəncə, Şəki, Quba, Masallı, Qarabağ, Naxçıvan" loading="lazy" /></a>
              <div className="regions">
                {regions.map(([c, d, q]) => (
                  <a key={c} href={`${OA}/elaqe${q}`} className="region"><strong>{c}</strong><span>{d}</span></a>
                ))}
              </div>
            </div>
            <div>
              <SectionTitle>Sənədlər</SectionTitle>
              <p className="lead">Məruzələr, bəyanatlar və nəşrlər bir yerdə.</p>
              <div className="docs">
                {docs.map(([t, p]) => (
                  <a key={t} href={`${OA}/${p}`} className="doc"><File width={20} height={20} /><span>{t}</span><Arrow width={18} height={18} /></a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
