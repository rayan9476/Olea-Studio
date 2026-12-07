import { Defs } from "@/components/Art";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Studio from "@/components/Studio";
import Process from "@/components/Process";
import Portfolio from "@/components/Portfolio";
import Features from "@/components/Features";
import Journal from "@/components/Journal";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import Reveal from "@/components/Reveal";
import ScrollToTop from "@/components/ScrollToTop";
import Marquee from "@/components/Marquee";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <>
      <Defs />
      <SmoothScroll />
      <Reveal />
      <CustomCursor />
      <Navbar />
      <main id="main-content">
        <Hero /><Marquee /><Portfolio /><Services /><Process /><Studio /><Features /><Journal /><Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
