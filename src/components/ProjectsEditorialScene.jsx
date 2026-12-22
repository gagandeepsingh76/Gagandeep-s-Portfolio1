import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Code2 } from "lucide-react";
import { PROJECTS } from "../data/portfolioData.js";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  { id: "all", label: "All Systems" },
  { id: "ai-agents", label: "AI & Agents" },
  { id: "ml-vision", label: "ML & Vision" },
  { id: "fullstack", label: "Full-Stack & Cloud" },
];

export default function ProjectsEditorialScene() {
  const sectionRef = useRef(null);
  const [filter, setFilter] = useState("all");

  const visible =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-card",
        { y: 20, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.45,
          stagger: 0.035,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".projects-grid",
            start: "top 88%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [filter]);

  return (
    <section id="projects" ref={sectionRef} className="editorial-zone">
      <div className="container">
        <div className="editorial-header">
          <div>
            <h2 className="section-title" style={{ color: "var(--ink-dark)" }}>
              Complete Systems{" "}
              <span className="serif-italic" style={{ color: "#0f766e" }}>
                Archive
              </span>
            </h2>
            <p className="section-lead">
              Deployed AI applications, multimodal vision pipelines, and
              production web platforms built across internships, hackathons, and
              independent R&amp;D.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter projects">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={filter === cat.id}
                className={`filter-btn ${filter === cat.id ? "is-active" : ""}`}
                onClick={() => setFilter(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visible.map((project) => (
            <article key={project.title} className="project-card">
              <div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-row">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="light-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="link-row">
                {project.liveUrl && (
                  <a
                    className="light-link"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live
                    <ArrowUpRight size={13} />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    className="light-link"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Code2 size={13} />
                    GitHub
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
