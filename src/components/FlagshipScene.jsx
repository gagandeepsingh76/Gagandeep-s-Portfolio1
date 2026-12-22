import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Code2, Cpu, Database, GitBranch } from "lucide-react";
import { FEATURED_PROJECTS } from "../data/portfolioData.js";

gsap.registerPlugin(ScrollTrigger);

export default function FlagshipScene() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".case-study-card").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 18, opacity: 0.92 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 95%",
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const handleCardMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section id="flagship" ref={sectionRef} className="section-pad">
      <div className="container">
        <h2 className="section-title">
          Featured <span className="serif-italic">Engineering</span> Case
          Studies
        </h2>
        <p className="section-lead">
          Four core systems selected for architectural depth across autonomous
          repository intelligence, grounded RAG retrieval, financial/demand
          signal pipelines, and full-stack product delivery.
        </p>

        <div className="flagship-list">
          {FEATURED_PROJECTS.map((proj) => (
            <article
              key={proj.id}
              className="case-study-card spotlight-card"
              onMouseMove={handleCardMove}
            >
              <div className="case-header">
                <div className="case-title-group">
                  <span className="flagship-index tabular">{proj.index}</span>
                  <div>
                    <div className="flagship-domain">{proj.domain}</div>
                    <h3 className="flagship-title">{proj.title}</h3>
                    <p className="flagship-subtitle" style={{ marginBottom: 0 }}>
                      {proj.subtitle}
                    </p>
                  </div>
                </div>

                <div className="link-row">
                  {proj.liveUrl && (
                    <a
                      className="inline-link"
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  {proj.githubUrl && (
                    <a
                      className="inline-link"
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Code2 size={14} />
                      Repository
                    </a>
                  )}
                </div>
              </div>

              <div className="arch-diagram-bar">
                <GitBranch size={15} style={{ color: "var(--accent-teal)", flexShrink: 0 }} />
                <code>{proj.architectureDiagram}</code>
              </div>

              <div className="case-grid">
                <div className="case-block">
                  <h4>Problem Statement</h4>
                  <p>{proj.problem}</p>
                  <h4 style={{ marginTop: 16 }}>What I Built</h4>
                  <p>{proj.built}</p>
                </div>

                <div className="case-block">
                  <h4>Key Engineering Decisions</h4>
                  <ul className="arch-list" style={{ marginBottom: 0 }}>
                    {proj.decisions.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>

                <div className="case-block">
                  <h4>
                    <Cpu size={13} style={{ marginRight: 6, verticalAlign: "-2px" }} />
                    AI / LLM Integration
                  </h4>
                  <p>{proj.llmIntegration}</p>
                  <h4 style={{ marginTop: 14 }}>
                    <Database size={13} style={{ marginRight: 6, verticalAlign: "-2px" }} />
                    Backend &amp; Deployment
                  </h4>
                  <p>
                    {proj.backendDb} <strong>Deployment:</strong> {proj.deployment}
                  </p>
                </div>
              </div>

              <div className="tag-row" style={{ marginTop: 18 }}>
                {proj.stack.map((t) => (
                  <span key={t} className="tech-tag">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
