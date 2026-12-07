"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import data from "@/data/exhibits.json";

export default function ZbirkaGrid() {
  const [active, setActive] = useState<string>("sve");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const kat = params.get("kategorija");
    if (kat && data.categories.some((c) => c.id === kat)) {
      setActive(kat);
    }
  }, []);

  const filtered =
    active === "sve"
      ? data.exhibits
      : data.exhibits.filter((e) => e.kategorija === active);

  return (
    <>
      <div className="filter-bar" role="tablist" aria-label="Filter po kategoriji">
        <button
          type="button"
          role="tab"
          aria-selected={active === "sve"}
          className={`filter-btn mono ${active === "sve" ? "is-active" : ""}`}
          onClick={() => setActive("sve")}
        >
          SVE ({data.exhibits.length})
        </button>
        {data.categories.map((cat) => {
          const count = data.exhibits.filter((e) => e.kategorija === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active === cat.id}
              className={`filter-btn mono ${active === cat.id ? "is-active" : ""}`}
              onClick={() => setActive(cat.id)}
            >
              {cat.label} ({count})
            </button>
          );
        })}
      </div>

      <div className="zbirka-grid">
        {filtered.map((exhibit) => {
          const cat = data.categories.find((c) => c.id === exhibit.kategorija);
          return (
            <Link key={exhibit.slug} href={`/eksponat/${exhibit.slug}`} className="card">
              <div
                className="card-art"
                style={{
                  background: cat ? cat.color : "var(--card)",
                  color: cat ? cat.ink : "var(--ink)",
                }}
              >
                <span className="grid" style={{ ["--ink" as string]: cat ? cat.ink : "#f4f0e8" }} />
                <span className="mono tag l">{cat ? cat.code : "RT"}</span>
                <span className="mono tag r">{exhibit.godina}</span>
                <span className="zbirka-thumb">
                  <Image
                    src={exhibit.slika}
                    alt={`${exhibit.naziv} (${exhibit.godina})`}
                    width={220}
                    height={150}
                    loading="lazy"
                    className="zbirka-img"
                  />
                </span>
              </div>
              <div className="card-body">
                <p className="mono" style={{ color: cat ? cat.color : "var(--lime)" }}>
                  {cat ? cat.label : exhibit.kategorija.toUpperCase()} · {exhibit.godina}
                </p>
                <div className="card-title">
                  <h3>{exhibit.naziv}</h3>
                  <span style={{ color: cat ? cat.color : "var(--lime)" }}>↗</span>
                </div>
                <p className="dim">{exhibit.opis}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
