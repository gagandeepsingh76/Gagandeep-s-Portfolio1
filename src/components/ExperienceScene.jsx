import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCES } from "../data/portfolioData.js";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceScene() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".timeline-spine-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-list",
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray(".timeline-item").forEach((item) => {
        gsap.from(item, {
          x: -24,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="section-pad">
      <div className="container">
        <h2 className="section-title">
          Experience &amp; <span className="serif-italic">Leadership</span>
        </h2>
        <p className="section-lead">
          From building AI investment intelligence infrastructure at Mirai Alpha
          to internships at IIT Kharagpur, IIT Kanpur, SmartBridge Indonesia,
          and IBM.
        </p>

        <div className="timeline-list">
          <div className="timeline-spine-fill" aria-hidden="true" />
          {EXPERIENCES.map((exp, idx) => (
            <article
              key={idx}
              className={`timeline-item ${exp.current ? "is-current" : ""}`}
            >
              <div className="timeline-head">
                <div>
                  <h3 className="timeline-company">{exp.company}</h3>
                  <div className="timeline-role">{exp.role}</div>
                </div>
                <div className="timeline-meta tabular">
                  {exp.duration} · {exp.location}
                </div>
              </div>

              <ul className="timeline-bullets">
                {exp.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
