import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import data from "@/data/exhibits.json";

export const metadata: Metadata = {
  title: "Hronologija — RETROTEKA",
  description: "Vremenska linija računarske kulture i eksponata od 1977. do 1993. godine.",
};

export default function HronologijaPage() {
  const sorted = [...data.exhibits].sort(
    (a, b) => Number(a.godina) - Number(b.godina)
  );

  return (
    <>
      <Nav />
      <main id="main-content" className="subpage wrap">
        <div className="sec-head">
          <div>
            <p className="kicker mono acc">{data.timeline.kicker}</p>
            <h1 className="h-sec">{data.timeline.title}</h1>
            <p className="sub">Hronološki pregled eksponata od prvih kućnih računara do PC multimedije.</p>
          </div>
          <Link href="/zbirka" className="btn btn-outline sm">
            Svi eksponati <span>↗</span>
          </Link>
        </div>

        <ol className="chrono-list">
          {sorted.map((exhibit) => {
            const cat = data.categories.find((c) => c.id === exhibit.kategorija);
            return (
              <li key={exhibit.slug} className="chrono-item">
                <div className="chrono-year mono" style={{ color: cat ? cat.color : "var(--lime)" }}>
                  <span className="chrono-dot" style={{ background: cat ? cat.color : "var(--lime)" }} aria-hidden="true" />
                  {exhibit.godina}
                </div>
                <Link href={`/eksponat/${exhibit.slug}`} className="chrono-card">
                  <div className="chrono-thumb" style={{ background: cat ? cat.color : "var(--card)" }}>
                    <Image
                      src={exhibit.slika}
                      alt={`${exhibit.naziv} (${exhibit.godina})`}
                      width={120}
                      height={90}
                      loading="lazy"
                      className="chrono-img"
                    />
                  </div>
                  <div className="chrono-body">
                    <p className="mono" style={{ color: cat ? cat.color : "var(--lime)" }}>
                      {cat ? cat.label : exhibit.kategorija.toUpperCase()}
                    </p>
                    <h2>{exhibit.naziv}</h2>
                    <p className="dim">{exhibit.opis}</p>
                  </div>
                  <span className="chrono-arrow" style={{ color: cat ? cat.color : "var(--lime)" }} aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </main>
      <Footer />
    </>
  );
}
