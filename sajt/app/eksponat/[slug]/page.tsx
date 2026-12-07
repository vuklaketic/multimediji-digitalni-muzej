import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import AudioPlayer from "@/components/AudioPlayer";
import data from "@/data/exhibits.json";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return data.exhibits.map((exhibit) => ({
    slug: exhibit.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const exhibit = data.exhibits.find((e) => e.slug === slug);
  if (!exhibit) {
    return { title: "Eksponat nije pronađen — RETROTEKA" };
  }
  return {
    title: `${exhibit.naziv} (${exhibit.godina}) — RETROTEKA`,
    description: exhibit.opis,
  };
}

export default async function ExhibitPage({ params }: PageProps) {
  const { slug } = await params;
  const index = data.exhibits.findIndex((e) => e.slug === slug);
  if (index === -1) {
    notFound();
  }

  const exhibit = data.exhibits[index];
  const category = data.categories.find((c) => c.id === exhibit.kategorija);
  const prev = index > 0 ? data.exhibits[index - 1] : null;
  const next = index < data.exhibits.length - 1 ? data.exhibits[index + 1] : null;

  return (
    <>
      <Nav />
      <main id="main-content" className="exhibit-page wrap">
        <div className="exhibit-crumb">
          <Link href="/" className="mono dim">
            ← POČETNA
          </Link>
          <span className="mono dim">/</span>
          <Link href="/zbirka" className="mono dim">
            ZBIRKA
          </Link>
          <span className="mono dim">/</span>
          <span className="mono acc">{exhibit.naziv.toUpperCase()}</span>
        </div>

        <article className="exhibit-grid">
          <div className="exhibit-visual">
            <div
              className="exhibit-frame"
              style={{
                borderColor: category ? category.color : "var(--line)",
              }}
            >
              <span className="grid" aria-hidden="true" />
              <div className="exhibit-frame-tags mono">
                <span style={{ color: category ? category.color : "var(--lime)" }}>
                  {category ? category.code : "RT / EX"}
                </span>
                <span className="dim">{exhibit.godina}</span>
              </div>
              <div className="exhibit-image-wrap">
                <Image
                  src={exhibit.slika}
                  alt={`${exhibit.naziv} (${exhibit.godina})`}
                  width={560}
                  height={400}
                  loading="lazy"
                  className="exhibit-image"
                />
              </div>
            </div>
            <p className="mono caption">
              <span className="dim">FIG. {String(index + 1).padStart(2, "0")} / {exhibit.naziv.toUpperCase()}</span>
              <span className="acc">{exhibit.godina}</span>
            </p>
          </div>

          <div className="exhibit-info">
            <p className="mono" style={{ color: category ? category.color : "var(--lime)" }}>
              {category ? category.label : exhibit.kategorija.toUpperCase()} · {exhibit.godina}
            </p>
            <h1 className="exhibit-title">{exhibit.naziv}</h1>
            <p className="exhibit-desc">{exhibit.opis}</p>

            <div className="exhibit-media">
              <AudioPlayer src={exhibit.audio} title={exhibit.naziv} />

              <div className="media-card" role="region" aria-label={`Video prilog: ${exhibit.naziv}`}>
                <div className="media-head">
                  <span className="mono acc">VIDEO PRILOG</span>
                  <span className="mono dim">{exhibit.video ? "MP4" : "U PRIPREMI"}</span>
                </div>
                {exhibit.video ? (
                  <video
                    className="exhibit-video"
                    controls
                    preload="metadata"
                    aria-label={`Video prikaz eksponata ${exhibit.naziv}`}
                  >
                    <source src={exhibit.video} />
                    Vaš pregledač ne podržava video element.
                  </video>
                ) : (
                  <p className="dim">Video prilog za ovaj eksponat čeka materijal od video tima.</p>
                )}
              </div>
            </div>
          </div>
        </article>

        <nav className="exhibit-pager" aria-label="Navigacija između eksponata">
          <div>
            {prev && (
              <Link href={`/eksponat/${prev.slug}`} className="btn btn-line sm">
                <span>←</span> {prev.naziv}
              </Link>
            )}
          </div>
          <div>
            {next && (
              <Link href={`/eksponat/${next.slug}`} className="btn btn-line sm">
                {next.naziv} <span>→</span>
              </Link>
            )}
          </div>
        </nav>
      </main>
      <Footer />
    </>
  );
}
