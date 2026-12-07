import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main-content" className="subpage wrap not-found">
        <p className="mono acc">GREŠKA 404 / SIGNAL IZGUBLJEN</p>
        <h1 className="h-sec">Stranica nije pronađena</h1>
        <p className="sub">
          Traženi eksponat ili stranica ne postoji u trenutnoj postavci muzeja.
        </p>
        <div className="actions" style={{ marginTop: 24 }}>
          <Link href="/" className="btn btn-lime sm">
            Početna strana <span>↗</span>
          </Link>
          <Link href="/zbirka" className="btn btn-outline sm">
            Otvori zbirku <span>↗</span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
