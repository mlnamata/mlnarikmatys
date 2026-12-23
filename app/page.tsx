import About from "@/components/About";
import Awards from "@/components/Awards";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HopeToSee from "@/components/HopeToSee";
import { HomeJsonLd } from "@/components/JsonLd";
import Services from "@/components/Services";
import Stats from "@/components/Stats";

export default function Page() {
  return (
    <>
      <HomeJsonLd />
      <Hero />
      <Stats />
      <HopeToSee />
      <Services />
      <Awards />
      <About />
      <Footer />
    </>
  );
}
