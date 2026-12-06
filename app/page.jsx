import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import MobileHeader from "./components/MobileHeader";
import HeroSlider from "./components/HeroSlider";
import NewsRail from "./components/NewsRail";
import SectionTitle from "./components/SectionTitle";
import Ornament from "./components/Ornament";
import SmartLink from "./components/SmartLink";
import { OA } from "./data/site";
import MainBlock from "./components/MainBlock";
import { Monitor, File, Info, Headset, Arrow } from "./components/Icons";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Exact items, names and links from ombudsman.az (home page buttons and the "Müvəkkilin fəaliyyəti" menu)
const ways = [
  { icon: Monitor, title: "E-gov üzərindən müraciət", href: "https://www.e-gov.az/az/services/read/3541", host: "e-gov.az" },
  { icon: File, title: "Birbaşa müraciət", href: "/muraciet/", host: "Onlayn forma" },
  { icon: Info, title: "İnformasiya sorğusu", href: OA + "/information-request", host: "ombudsman.az" },
  { icon: Headset, title: "Çağrı mərkəzi: 916", href: OA + "/pages/113", host: "916" },
];

// "Əhali qruplarının hüquqlarının müdafiəsi" submenu, in the site's order
const groups = [
  ["Uşaq hüquqlarının müdafiəsi", 18],
  ["Qadın hüquqlarının müdafiəsi və gender bərabərliyinin təmin edilməsi", 17],
  ["Hərbi qulluqçuların hüquqlarının müdafiəsi", 16],
  ["Həbs yerlərində saxlanılan şəxslərin və məhkumların hüquqlarının müdafiəsi", 15],
  ["Qaçqınların, məcburi köçkünlərin və miqrantların hüquqlarının müdafiəsi", 14],
  ["Ahılların hüquqlarının müdafiəsi", 19],
  ["Əlilliyi olan şəxslərin hüquqlarının müdafiəsi", 20],
  ["Şəhid ailələri və müharibə veteranlarının hüquqlarının müdafiəsi", 21],
];

// mandate sections with their real sub-pages
const mandates = [
  { title: "İşgəncə əleyhinə milli preventiv mexanizm", href: OA + "/category/news/9", links: [["Haqqında", 7], ["Milli Preventiv Qrupun tərkibi", 8], ["Sənədlər", 9], ["Hesabatlar", 12], ["Təklif və tövsiyələr", 157]] },
  { title: "Müstəqil Monitorinq Mexanizmi", href: OA + "/pages/167", links: [["Haqqında", 167], ["Müstəqil Monitorinq Qrupun tərkibi", 143], ["Sənədlər", 170], ["Hesabatlar", 165]] },
  { title: "İnformasiya əldə etmək hüququnun təmin edilməsi", href: OA + "/pages/13", links: [] },
  { title: "Bərabərlik və ayrı-seçkilik üzrə monitorinq", href: OA + "/pages/164", links: [] },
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

        <MainBlock />

        <section className="wrap sec">
          <SectionTitle>Müraciət yolları</SectionTitle>
          <div className="tiles">
            {ways.map(({ icon: Icon, title, href, host }) => (
              <SmartLink key={title} href={href} className="tile" target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
                <Ornament className="tile-orn" color="#FFFFFF" opacity={0.4} />
                <span className="tile-icon"><Icon width={26} height={26} /></span>
                <span className="tile-title">{title}</span>
                <span className="tile-go">{host} <Arrow width={16} height={16} /></span>
              </SmartLink>
            ))}
          </div>
        </section>

        <section className="band">
          <div className="wrap sec">
            <SectionTitle>Kimin hüquqlarını müdafiə edirik</SectionTitle>
            <div className="cards">
              {groups.map(([t, p]) => (
                <a key={t} href={`${OA}/pages/${p}`} className="card">
                  <span className="card-title">{t}</span>
                  <span className="card-go">Ətraflı <Arrow width={18} height={18} /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap sec">
          <SectionTitle>Xüsusi mandatlar</SectionTitle>
          <div className="tiles tiles--deep">
            {mandates.map((m) => (
              <div key={m.title} className="tile tile--mandate">
                <Ornament className="tile-orn" color="#FFFFFF" opacity={0.4} />
                <a href={m.href} className="tile-title tile-title--link">{m.title}</a>
                {m.links.length > 0 ? (
                  <ul className="tile-links">
                    {m.links.map(([l, id]) => (
                      <li key={l}><a href={`${OA}/pages/${id}`}>{l}</a></li>
                    ))}
                  </ul>
                ) : (
                  <a href={m.href} className="tile-go">Ətraflı <Arrow width={16} height={16} /></a>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="band">
          <div className="wrap sec split">
            <div>
              <SectionTitle>Regional mərkəzlər</SectionTitle>
              <p className="lead">Paytaxta gəlmədən, yaşadığınız bölgədəki mərkəzdə qəbula yazıla bilərsiniz.</p>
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
