import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import About from "@/components/About";
import HopeToSee from "@/components/HopeToSee";
import TechStack from "@/components/TechStack";
import Hardware from "@/components/Hardware";
import Mindset from "@/components/Mindset";
import Footer from "@/components/Footer";
import Marquee from "@/components/ui/Marquee";
import { TICKER, TICKER_ALT } from "@/lib/content";

export default function Page() {
  return (
    <>
      <Hero />
      <Marquee items={TICKER} />
      <Capabilities />
      <About />
      <HopeToSee />
      <TechStack />
      <Hardware />
      <Marquee items={TICKER_ALT} tone="ghost" reverse />
      <Mindset />
      <Footer />
    </>
  );
}
