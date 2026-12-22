import Link from "next/link";
import data from "@/data/exhibits.json";

const FOOTER_HREFS: Record<string, string> = {
  Zbirka: "/zbirka",
  Izložbe: "/#izlozba",
  "O projektu": "/#top",
  "Doprinesi zbirci": "/#doprinos",
};

export default function Footer() {
  const f = data.footer;
  return (
    <footer className="footer wrap">
      <div className="foot-top">
        <div>
          <p className="foot-brand">{data.museum.name}</p>
          <p className="dim">{data.museum.tagline}</p>
        </div>
        {f.columns.filter((c) => !c.links.some((l) => l === "Srpski" || l === "English")).map((c) => (
          <div key={c.title} className="foot-col">
            <p className="mono acc">{c.title}</p>
            {c.links.map((l) => (
              <Link key={l} href={FOOTER_HREFS[l] ?? "/"}>{l}</Link>
            ))}
          </div>
        ))}
      </div>
      <div className="foot-bot mono">
        <span className="dim">{f.credit}</span>
        <a href="#top" className="acc">{f.top}</a>
      </div>
    </footer>
  );
}
