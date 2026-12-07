import Link from "next/link";
import data from "@/data/exhibits.json";

export default function Collection() {
  return (
    <section id="zbirka" className="collection wrap">
      <div className="sec-head" data-reveal>
        <div>
          <p className="kicker mono acc">01 / DIGITALNA ZBIRKA</p>
          <h2 className="h-sec">Šta čuvamo</h2>
          <p className="sub">Tri pogleda na istoriju digitalne kulture.</p>
        </div>
        <Link href="/zbirka" className="btn btn-outline sm">Svi eksponati <span>↗</span></Link>
      </div>
      <div className="cards">
        {data.categories.map((c) => {
          return (
            <Link key={c.id} href={`/zbirka?kategorija=${c.id}`} className="card" data-card>
              <div className="card-art" style={{ background: c.color, color: c.ink }}>
                <span className="grid" style={{ ["--ink" as string]: c.ink }} />
                <span className="mono tag l">{c.code}</span>
                <span className="mono tag r">+</span>
                <span className="spec"><img src={c.art} alt={c.title} className="abs" style={{ inset: c.inset }} /></span>
              </div>
              <div className="card-body">
                <p className="mono" style={{ color: c.color }}>{c.label}</p>
                <div className="card-title">
                  <h3>{c.title}</h3>
                  <span style={{ color: c.color }}>↗</span>
                </div>
                <p className="dim">{c.text}</p>
              </div>
            </Link>
          );
        })}
      </div>
      <p className="mono dim idx"><span>INDEKS ZBIRKE</span><span>01 — 03</span></p>
    </section>
  );
}
