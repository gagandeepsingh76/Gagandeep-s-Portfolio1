import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AI_CAPABILITIES } from "../data/portfolioData.js";

gsap.registerPlugin(ScrollTrigger);

export default function CapabilitiesScene() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".cap-card", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".cap-grid",
          start: "top 85%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="capabilities" ref={sectionRef} className="section-pad">
      <div className="container">
        <div className="cap-header-row">
          <div>
            <h2 className="section-title">
              AI Engineering &amp;{" "}
              <span className="serif-italic">Infrastructure</span>
            </h2>
            <p className="section-lead">
              Production and project capabilities across agentic orchestration,
              retrieval engineering, backend infrastructure, and applied machine
              learning.
            </p>
          </div>

          <div className="proficiency-legend" aria-label="Proficiency levels">
            <span className="legend-item">
              <i className="lvl-dot lvl-production" /> Production
            </span>
            <span className="legend-item">
              <i className="lvl-dot lvl-project" /> Project
            </span>
            <span className="legend-item">
              <i className="lvl-dot lvl-familiar" /> Familiar
            </span>
          </div>
        </div>

        <div className="cap-grid">
          {AI_CAPABILITIES.map((cat) => (
            <article key={cat.category} className="cap-card">
              <h3>{cat.category}</h3>
              <p className="cap-summary">{cat.summary}</p>
              <div className="cap-skill-list">
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="cap-skill-row">
                    <span>{skill.name}</span>
                    <span
                      className={`lvl-badge lvl-${skill.level.toLowerCase()}`}
                    >
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
