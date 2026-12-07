import data from "@/data/exhibits.json";

export default function Hero() {
  const h = data.hero;
  return (
    <section id="top" className="hero wrap">
      <div className="hero-copy">
        <p className="index mono acc"><i className="sig" />{h.index}</p>
        <h1 className="h-hero" data-hero-line>
          <span>{h.line1}</span>
          <span className="acc">{h.line2}</span>
        </h1>
        <p className="lead" data-hero-line>{h.text}</p>
        <div className="actions" data-hero-line>
          <a href="#zbirka" className="btn btn-lime">Istraži zbirku <span>↗</span></a>
          <a href="#linija" className="btn btn-line">Vremenska linija <span>↓</span></a>
        </div>
      </div>
      <figure className="hero-art">
        <div className="crt" data-hero-art>
          <img src="/art/hero-frame.svg" alt="" className="fill" />
          <img src="/art/hero-base.svg" alt="" className="abs" style={{ inset: "52.14% 15.87% 23.57% 17.79%" }} />
          <img src="/art/hero-case.svg" alt="" className="abs" style={{ inset: "10% 21.63% 35.71% 27.24%" }} />
          <img src="/art/hero-screen.svg" alt="Retro računar sa CRT monitorom" className="abs" style={{ inset: "19.05% 37.82% 48.81% 30.13%" }} />
          <img src="/art/hero-keyboard.svg" alt="" className="abs" style={{ inset: "70.48% 23.72% 10% 8.97%" }} />
        </div>
        <figcaption className="mono caption">
          <span className="dim">{h.caption}</span>
          <span className="acc">{h.counter}</span>
        </figcaption>
      </figure>
    </section>
  );
}
