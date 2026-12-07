import Link from "next/link";
import data from "@/data/exhibits.json";

export default function Nav() {
  return (
    <>
      <a href="#main-content" className="skip-link">Preskoči na sadržaj</a>
      <header id="top" className="nav wrap">
        <Link href="/" className="brand" aria-label="RETROTEKA">
          <PixelR />
          <span>{data.museum.name}</span>
        </Link>
        <nav className="menu" aria-label="Glavna navigacija">
          {data.nav.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
        </nav>
        <div className="lang mono" aria-label="Jezik">
          <span className="acc">SR</span>
          <span className="dim">/ EN</span>
        </div>
      </header>
      <nav className="mobile-menu wrap" aria-label="Mobilna navigacija">
        {data.nav.map((n) => (
          <Link key={n.href} href={n.href} className="mono">{n.label}</Link>
        ))}
      </nav>
    </>
  );
}

const PIX: [number, number][] = [[0,0],[5,0],[10,0],[0,5],[15,5],[0,10],[5,10],[10,10],[0,15],[10,15],[0,20],[15,20]];
export function PixelR() {
  return (
    <svg width="22" height="24" viewBox="0 0 22 24" aria-hidden="true">
      {PIX.map(([x, y]) => (<rect key={`${x}-${y}`} x={x} y={y} width="4" height="4" fill="var(--lime)" />))}
    </svg>
  );
}
