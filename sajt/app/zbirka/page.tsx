import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ZbirkaGrid from "@/components/ZbirkaGrid";

export const metadata: Metadata = {
  title: "Zbirka — RETROTEKA",
  description: "Pregled svih eksponata digitalnog muzeja RETROTEKA sa filterom po kategorijama.",
};

export default function ZbirkaPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className="subpage wrap">
        <div className="sec-head">
          <div>
            <p className="kicker mono acc">01 / DIGITALNA ZBIRKA</p>
            <h1 className="h-sec">Svi eksponati</h1>
            <p className="sub">Računari, video-igre i uređaji iz stalne postavke muzeja.</p>
          </div>
        </div>
        <ZbirkaGrid />
      </main>
      <Footer />
    </>
  );
}
