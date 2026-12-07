import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SuggestForm from "@/components/SuggestForm";
import data from "@/data/exhibits.json";

export const metadata: Metadata = {
  title: "Predloži eksponat — RETROTEKA",
  description: "Podeli priču, fotografiju ili predlog za novi eksponat u digitalnom muzeju RETROTEKA.",
};

export default function PredloziPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className="subpage wrap">
        <div className="sec-head">
          <div>
            <p className="kicker mono acc">{data.invite.kicker}</p>
            <h1 className="h-sec">{data.invite.title}</h1>
            <p className="sub">{data.invite.text}</p>
          </div>
        </div>
        <SuggestForm />
      </main>
      <Footer />
    </>
  );
}
