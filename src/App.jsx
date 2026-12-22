import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Navbar from "./components/Navbar.jsx";
import CursorSpotlight from "./components/CursorSpotlight.jsx";
import HeroScene from "./components/HeroScene.jsx";
import SignalPipelineScene from "./components/SignalPipelineScene.jsx";
import FlagshipScene from "./components/FlagshipScene.jsx";
import CapabilitiesScene from "./components/CapabilitiesScene.jsx";
import PhilosophyScene from "./components/PhilosophyScene.jsx";
import ExperienceScene from "./components/ExperienceScene.jsx";
import ProjectsEditorialScene from "./components/ProjectsEditorialScene.jsx";
import ResearchAndCertsScene from "./components/ResearchAndCertsScene.jsx";
import FooterScene from "./components/FooterScene.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isLightHeader, setIsLightHeader] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let lenis = null;
    let tickFn = null;

    if (!reducedMotion) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tickFn = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tickFn);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      gsap.to("#scrollProgress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.2,
        },
      });

      ScrollTrigger.create({
        trigger: "#projects",
        start: "top 64px",
        end: "bottom 64px",
        onEnter: () => setIsLightHeader(true),
        onLeave: () => setIsLightHeader(false),
        onEnterBack: () => setIsLightHeader(true),
        onLeaveBack: () => setIsLightHeader(false),
      });
    });

    return () => {
      ctx.revert();
      if (tickFn) gsap.ticker.remove(tickFn);
      if (lenis) lenis.destroy();
    };
  }, []);

  const handleNavigate = (selector) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(selector, { duration: 1.1 });
    } else {
      document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="app-shell">
      <CursorSpotlight />
      <div id="scrollProgress" className="scroll-progress" aria-hidden="true" />
      <Navbar isLight={isLightHeader} onNavigate={handleNavigate} />
      <main>
        <HeroScene onNavigate={handleNavigate} />
        <FlagshipScene />
        <SignalPipelineScene />
        <CapabilitiesScene />
        <PhilosophyScene />
        <ExperienceScene />
        <ProjectsEditorialScene />
        <ResearchAndCertsScene />
        <FooterScene />
      </main>
    </div>
  );
}
