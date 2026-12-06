import SmartLink from "./SmartLink";
import { OA, partners, usefulLinks } from "../data/site";
import Social from "./Social";
import { Headset } from "./Icons";

const cols = [
  { title: "Ombudsman", links: [["Bioqrafiya", "/haqqinda/"], ["Mandat", OA + "/pages/41"], ["Hüquqi əsaslar", OA + "/pages/5"], ["Aparat", OA + "/staff"]] },
  { title: "Fəaliyyət", links: [["Milli Preventiv Mexanizm", OA + "/category/news/9"], ["Müstəqil Monitorinq Mexanizmi", OA + "/pages/167"], ["Hüquqi maarifləndirmə", OA + "/pages/22"], ["Beynəlxalq əməkdaşlıq", OA + "/pages/23"]] },
  { title: "Media", links: [["Xəbərlər", "/xeberler/"], ["Hesabatlar", OA + "/pages/165"], ["Sənədlər", OA + "/pages/170"]] },
  { title: "Müraciət və məlumat", links: [["Onlayn müraciət", "/muraciet/"], ["e-Hökumət portalı ilə müraciət", "https://www.e-gov.az"], ["İnformasiya sorğusu", OA + "/pages/13"], ["Regional mərkəzlər", "/elaqe/"]] },
];

export default function SiteFooter() {
  return (
    <footer className="sf">
      <div className="sf-partners">
        <div className="sh-wrap sf-partners-row">
          {partners.map((p) => (
            <a key={p.name} href={p.href} title={p.full} target="_blank" rel="noopener noreferrer">
              <strong>{p.name}</strong>
              <span>{p.full}</span>
            </a>
          ))}
        </div>
      </div>
      <div className="sh-wrap sf-grid">
        {cols.map((c) => (
          <div key={c.title} className="sf-col">
            <h3>{c.title}</h3>
            {c.links.map(([l, h]) => <SmartLink key={l} href={h}>{l}</SmartLink>)}
          </div>
        ))}
        <div className="sf-col sf-contact">
          <h3>Əlaqə</h3>
          <dl>
            <dt>Ünvan</dt><dd>Bakı, Üzeyir Hacıbəyli 80, Hökumət Evi, II Ala qapı</dd>
            <dt>Telefon</dt><dd>(+99412) 493 74 22</dd>
            <dt>E-poçt</dt><dd><a href="mailto:ombudsman@ombudsman.az">ombudsman@ombudsman.az</a></dd>
          </dl>
          <a href="tel:916" className="sf-hot" aria-label="Çağrı mərkəzi 916"><Headset width={22} height={22} /><span>916</span></a>
          <h3 className="sf-follow">Bizi izləyin</h3>
          <Social className="soc soc--footer" size={22} />
        </div>
      </div>
      <div className="sf-useful">
        <div className="sh-wrap sf-useful-row">
          <span className="sf-useful-label">Faydalı keçidlər</span>
          {usefulLinks.map((u) => (
            <a key={u.name} href={u.href} target="_blank" rel="noopener noreferrer">{u.name}</a>
          ))}
        </div>
      </div>
      <div className="sf-copy">© 2002–2026 Azərbaycan Respublikasının İnsan Hüquqları üzrə Müvəkkili (Ombudsman) | Bütün hüquqlar qorunur.</div>
    </footer>
  );
}
