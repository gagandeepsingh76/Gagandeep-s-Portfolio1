import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Code2 } from "lucide-react";
import { FLAGSHIP_SYSTEMS } from "../data/portfolioData.js";

gsap.registerPlugin(ScrollTrigger);

export default function FlagshipScene() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".flagship-card").forEach((card) => {
        gsap.from(card, {
          y: 44,
          opacity: 0,
          scale: 0.97,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 84%",
            once: true,
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const handleCardMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
  };

  return (
    <section id="flagship" ref={sectionRef} className="section-pad">
      <div className="container">
        <h2 className="section-title">
          Flagship <span className="serif-italic">Systems</span>
        </h2>
        <p className="section-lead">
          Production-grade agentic workflows, clinical data normalization, and
          jurisdiction-scoped retrieval architectures engineered for verifiable
          accuracy.
        </p>

        <div className="flagship-list">
          {FLAGSHIP_SYSTEMS.map((sys) => (
            <article
              key={sys.id}
              className="flagship-card spotlight-card"
              onMouseMove={handleCardMove}
            >
              <div className="flagship-index tabular">{sys.index}</div>

              <div>
                <div className="flagship-domain">{sys.domain}</div>
                <h3 className="flagship-title">{sys.title}</h3>
                <p className="flagship-subtitle">{sys.subtitle}</p>
                <p className="flagship-desc">{sys.description}</p>
                <div className="tag-row">
                  {sys.stack.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="arch-box">
                <h4>System Architecture</h4>
                <ul className="arch-list">
                  {sys.architecture.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
                <div className="link-row">
                  {sys.liveUrl && (
                    <a
                      className="inline-link"
                      href={sys.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live System
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  {sys.githubUrl && (
                    <a
                      className="inline-link"
                      href={sys.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Code2 size={14} />
                      Source
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
