import Hero from "@/components/Hero";
import { HomeJsonLd } from "@/components/JsonLd";
import Capabilities from "@/components/Capabilities";
import HopeToSee from "@/components/HopeToSee";
import Stack from "@/components/Stack";
import Hardware from "@/components/Hardware";
import Mindset from "@/components/Mindset";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <HomeJsonLd />
      <Hero />
      <Capabilities />
      <HopeToSee />
      <Stack />
      <Hardware />
      <Mindset />
      <Footer />
    </>
  );
}
