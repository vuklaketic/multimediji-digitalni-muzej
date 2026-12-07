import Link from "next/link";
import data from "@/data/exhibits.json";

export default function Timeline() {
  const t = data.timeline;
  return (
    <section id="linija" className="timeline">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <div>
            <p className="kicker mono" style={{ color: "#535c52" }}>{t.kicker}</p>
            <h2 className="h-sec dark">{t.title}</h2>
          </div>
          <Link href="/hronologija" className="btn btn-outline-dark sm">{t.cta} <span>↗</span></Link>
        </div>
        <div className="miles">
          {t.items.map((m) => (
            <article key={m.year} className="mile" data-mile>
              <i className="rule" /><i className="px" style={{ background: m.color }} />
              <p className="year">{m.year}</p>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </article>
          ))}
        </div>
        <p className="mono foot"><span>{t.footLeft}</span><span>{t.footRight}</span></p>
      </div>
    </section>
  );
}
