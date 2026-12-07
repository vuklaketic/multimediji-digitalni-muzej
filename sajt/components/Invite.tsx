import Link from "next/link";
import data from "@/data/exhibits.json";

export default function Invite() {
  const i = data.invite;
  return (
    <section id="doprinos" className="invite wrap">
      <div className="invite-box" data-reveal>
        <div className="invite-copy">
          <p className="mono">{i.kicker}</p>
          <h2>{i.title}</h2>
          <p>{i.text}</p>
        </div>
        <span className="motif" aria-hidden="true">
          {Array.from({ length: 15 }).map((_, k) => (<i key={k} />))}
        </span>
        <Link href="/predlozi" className="btn btn-dark">{i.cta} <span>↗</span></Link>
      </div>
    </section>
  );
}
