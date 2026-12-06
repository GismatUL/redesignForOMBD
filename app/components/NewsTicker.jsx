import Link from "next/link";
import { ticker } from "../data/slides";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

function Items({ hidden }) {
  return (
    <ul className="tk-list" aria-hidden={hidden || undefined}>
      {ticker.map((t) => {
        const inner = (
          <>
            <img src={BASE + "/logo.png"} alt="" className="tk-dot" />
            {t.title}
          </>
        );
        return (
          <li key={t.title}>
            {t.href.startsWith("/") ? (
              <Link href={t.href} tabIndex={hidden ? -1 : undefined}>{inner}</Link>
            ) : (
              <a href={t.href} tabIndex={hidden ? -1 : undefined}>{inner}</a>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function NewsTicker() {
  return (
    <div className="tk" role="region" aria-label="Son xəbərlər">
      <div className="tk-inner">
        <span className="tk-label">
          <span className="tk-pulse" aria-hidden="true" />
          Son xəbərlər
        </span>
        <div className="tk-viewport">
          <div className="tk-rail">
            <Items />
            <Items hidden />
          </div>
        </div>
      </div>
    </div>
  );
}
