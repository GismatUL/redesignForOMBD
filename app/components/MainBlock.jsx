import SmartLink from "./SmartLink";
import SectionTitle from "./SectionTitle";
import { OA, mainNews, mapAreas } from "../data/site";
import { Calendar, Arrow } from "./Icons";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const img = (f) => BASE + "/banners/" + f;

function Banner({ href, src, alt }) {
  return (
    <a href={href} className="mb-side-item mb-banner">
      <img src={src} alt={alt} loading="lazy" />
    </a>
  );
}

export default function MainBlock() {
  return (
    <section className="wrap sec mb">
      <SectionTitle>Xəbərlər</SectionTitle>
      <div className="mb-grid">
        <div className="mb-news">
          {mainNews.map((n) => (
            <SmartLink key={n.title} href={n.href} className="mb-item">
              <h3>{n.title}</h3>
              <p>{n.lead}</p>
              <span className="mb-date"><Calendar width={15} height={15} /> {n.date}</span>
            </SmartLink>
          ))}
          <SmartLink href="/xeberler/" className="mb-all">Bütün xəbərlər <Arrow width={18} height={18} /></SmartLink>
        </div>

        <aside className="mb-side" aria-label="Faydalı məlumat">
          <figure className="mb-side-item mb-quote">
            <span className="mb-quote-flag" aria-hidden="true"><i /><i /><i /></span>
            <figcaption>Heydər Əliyev</figcaption>
            <blockquote>Dinindən, dilindən, irqindən asılı olmayaraq, Azərbaycanın bütün vətəndaşları eyni hüquqlara malikdirlər və bu hüquqlar qorunmalıdır!</blockquote>
          </figure>

          <Banner href={OA + "/pages/113"} src={img("call-center.jpg")} alt="Çağrı mərkəzi 916" />

          <div className="mb-side-item mb-map">
            <img src={img("regions-map.jpg")} alt="Müvəkkilin aparatı və regional mərkəzləri: Şəki, Quba, Gəncə, Bakı, Qarabağ, Masallı, Naxçıvan" loading="lazy" />
            {mapAreas.map((a) => (
              <a key={a.region} href={`${OA}/elaqe?region=${a.region}`} className="mb-pin" aria-label={`${a.name} regional mərkəzi`} title={a.name}
                style={{ left: a.left + "%", top: a.top + "%", width: a.width + "%", height: a.height + "%" }} />
            ))}
          </div>

          <Banner href={OA + "/pages/114"} src={img("war-crimes.jpg")} alt="Ombudsmanın müharibə və postmüharibə dövründə Ermənistan tərəfindən törədilmiş insan hüquqları pozuntularının araşdırılması ilə bağlı fəaliyyəti" />
          <Banner href={OA + "/pages/115"} src={img("action-program.jpg")} alt="Azərbaycan Respublikasında insan hüquq və azadlıqlarının müdafiəsinin səmərəliliyini artırmaq sahəsində Milli fəaliyyət proqramı" />
          <Banner href={OA + "/pages/174"} src={img("children.jpg")} alt="Ombudsmanın uşaq hüquqlarının müdafiəsi sahəsində fəaliyyəti" />
        </aside>
      </div>
    </section>
  );
}
