import data from "@/data/exhibits.json";

export default function Featured() {
  const f = data.featured;
  return (
    <section id="izlozba" className="featured wrap">
      <div className="feat" data-reveal>
        <div className="feat-copy">
          <p className="mono" style={{ color: "#d7c5ff" }}>{f.kicker}</p>
          <h2 className="h-feat">{f.title[0]}<br />{f.title[1]}</h2>
          <p className="feat-text">{f.text}</p>
          <a href="/eksponat/galaksija" className="btn btn-outline sm">{f.cta} <span>↗</span></a>
        </div>
        <div className="feat-display">
          <div className="feat-art" data-explode>
            <img src="/art/gal-frame.svg" alt="" className="fill" />
            <img src="/art/gal-shell.svg" alt="" className="abs" data-layer="3" style={{ inset: "55.31% 18.82% 14.8% 18.96%" }} />
            <img src="/art/gal-lines.svg" alt="" className="abs" style={{ inset: "14.53% 18.26% 17.04% 18.4%" }} />
            <img src="/art/gal-board.svg" alt="" className="abs" data-layer="2" style={{ inset: "34.64% 19.66% 37.43% 19.8%" }} />
            <img src="/art/gal-case.svg" alt="Galaksija — rastavljen prikaz" className="abs" data-layer="1" style={{ inset: "12.57% 18.82% 56.98% 18.96%" }} />
          </div>
          <p className="mono fig"><span>{f.figLeft}</span><span>{f.figRight}</span></p>
        </div>
      </div>
    </section>
  );
}
