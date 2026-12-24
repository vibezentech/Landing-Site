import { About } from "@/components/About";
import { Approach } from "@/components/Approach";
import { ChristmasPromo } from "@/components/ChristmasPromo";
import { CursorTrail } from "@/components/CursorTrail";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/hero/Hero";
import { Nav } from "@/components/Nav";
import { Questions } from "@/components/Questions";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { SmoothScroll } from "@/lib/smooth-scroll";

export default function App() {
  return (
    <SmoothScroll>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-[8px] bg-white px-5 py-3 font-semibold text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Services />
        <About />
        <Approach />
        <Testimonials />
        <Questions />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
      <ChristmasPromo />
      <CursorTrail />
    </SmoothScroll>
  );
}
