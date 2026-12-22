import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CREDIBILITY_HIGHLIGHTS,
  ENGINEERING_PHILOSOPHY,
} from "../data/portfolioData.js";

gsap.registerPlugin(ScrollTrigger);

export default function PhilosophyScene() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".philosophy-item", {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".philosophy-grid",
          start: "top 86%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={sectionRef} className="section-pad">
      <div className="container">
        <h2 className="section-title">
          Beyond AI Demos.{" "}
          <span className="serif-italic">Building Real Systems.</span>
        </h2>
        <p className="section-lead">
          Engineering principles I apply when taking LLM and agentic prototypes
          into reliable, observable, cost-conscious software products.
        </p>

        <div className="philosophy-grid">
          {ENGINEERING_PHILOSOPHY.map((item, idx) => (
            <article key={item.title} className="philosophy-item">
              <div className="philosophy-num tabular">
                {String(idx + 1).padStart(2, "0")}
              </div>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>

        <div className="credibility-strip">
          {CREDIBILITY_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="credibility-cell">
              <span className="cred-label">{item.label}</span>
              <span className="cred-value tabular">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
