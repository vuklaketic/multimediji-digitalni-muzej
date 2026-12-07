import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Ribbon from "@/components/Ribbon";
import Collection from "@/components/Collection";
import Featured from "@/components/Featured";
import Timeline from "@/components/Timeline";
import Invite from "@/components/Invite";
import Footer from "@/components/Footer";
import Animations from "@/components/Animations";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <Ribbon />
        <Collection />
        <Featured />
        <Timeline />
        <Invite />
      </main>
      <Footer />
      <Animations />
    </>
  );
}
