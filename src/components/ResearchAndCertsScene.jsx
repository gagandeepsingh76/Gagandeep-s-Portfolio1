import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Award, BookOpen, FileCheck2, MessageSquare } from "lucide-react";
import {
  CERTIFICATIONS,
  LINKEDIN_POSTS,
  PATENTS,
  PUBLICATIONS,
} from "../data/portfolioData.js";

gsap.registerPlugin(ScrollTrigger);

export default function ResearchAndCertsScene() {
  const sectionRef = useRef(null);
  const [showAllCerts, setShowAllCerts] = useState(false);

  const visibleCerts = showAllCerts
    ? CERTIFICATIONS
    : CERTIFICATIONS.slice(0, 6);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".patent-card", {
        y: 28,
        opacity: 0,
        scale: 0.97,
        duration: 0.65,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".patents-grid",
          start: "top 86%",
          once: true,
        },
      });

      gsap.from(".posts-grid .cert-card", {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".posts-grid",
          start: "top 88%",
          once: true,
        },
      });

      gsap.from(".certs-grid .cert-card", {
        y: 22,
        opacity: 0,
        scale: 0.97,
        duration: 0.5,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".certs-grid",
          start: "top 88%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef}>
      <section id="research" className="section-pad">
        <div className="container">
          <h2 className="section-title">
            Published <span className="serif-italic">Patents</span> &amp;
            Research
          </h2>
          <p className="section-lead">
            Three published Indian patent applications spanning hybrid
            metaheuristic optimization, entropy-driven genomic transformers, and
            embedded driver safety—alongside peer-reviewed Springer Nature
            research.
          </p>

          <div className="patents-grid">
            {PATENTS.map((patent) => (
              <article key={patent.number} className="research-card patent-card">
                <div>
                  <div className="research-type tabular">
                    INDIAN PATENT · {patent.number}
                  </div>
                  <h3>{patent.title}</h3>
                  <div
                    className="cert-meta tabular"
                    style={{ marginBottom: 12, color: "var(--accent-sky)" }}
                  >
                    {patent.status}
                  </div>
                  <p>{patent.summary}</p>
                </div>

                <div>
                  <div className="tag-row" style={{ marginBottom: 14 }}>
                    {patent.tags.map((tag) => (
                      <span key={tag} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    className="inline-link"
                    href={patent.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FileCheck2 size={14} />
                    Show Patent Document
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            ))}

            {PUBLICATIONS.map((pub) => (
              <article key={pub.title} className="research-card patent-card">
                <div>
                  <div className="research-type">{pub.venue}</div>
                  <h3>{pub.title}</h3>
                  <div
                    className="cert-meta tabular"
                    style={{ marginBottom: 12, color: "var(--accent-sky)" }}
                  >
                    {pub.date}
                  </div>
                  <p>{pub.summary}</p>
                </div>

                <div>
                  <div className="tag-row" style={{ marginBottom: 14 }}>
                    {pub.tags.map((tag) => (
                      <span key={tag} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    className="inline-link"
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BookOpen size={14} />
                    Read on Springer Nature
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 64 }}>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.6rem",
                margin: "0 0 18px",
              }}
            >
              Recent LinkedIn <span className="serif-italic">Dispatches</span>
            </h3>
            <div className="posts-grid">
              {LINKEDIN_POSTS.map((post) => (
                <article key={post.url} className="cert-card">
                  <div>
                    <div className="cert-issuer tabular">{post.date}</div>
                    <h3>{post.title}</h3>
                    <p
                      style={{
                        fontSize: "0.88rem",
                        color: "var(--ink-muted)",
                        margin: "8px 0 0",
                      }}
                    >
                      {post.summary}
                    </p>
                  </div>
                  <a
                    className="inline-link"
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ alignSelf: "flex-start" }}
                  >
                    <MessageSquare size={14} />
                    View Post on LinkedIn
                    <ArrowUpRight size={14} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="certifications"
        className="section-pad"
        style={{ paddingTop: 24 }}
      >
        <div className="container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 16,
            }}
          >
            <div>
              <h2 className="section-title">
                Verified <span className="serif-italic">Certifications</span>
              </h2>
              <p className="section-lead">
                {CERTIFICATIONS.length} verified industry and academic
                credentials across Amazon, Columbia University, Oracle Cloud,
                C-DAC / IIT Roorkee, Wipro, micro1, IBM, and Udemy.
              </p>
            </div>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => setShowAllCerts((prev) => !prev)}
            >
              {showAllCerts
                ? "Show Top 6"
                : `Show All ${CERTIFICATIONS.length} Credentials`}
            </button>
          </div>

          <div className="certs-grid">
            {visibleCerts.map((cert) => (
              <article key={cert.title} className="cert-card">
                <div>
                  <div className="cert-issuer">{cert.issuer}</div>
                  <h3>{cert.title}</h3>
                  <div className="cert-meta tabular">
                    {cert.date}
                    {cert.credentialId ? ` · ID ${cert.credentialId}` : ""}
                  </div>
                </div>

                <div>
                  <div className="tag-row" style={{ marginBottom: 14 }}>
                    {cert.skills.map((s) => (
                      <span key={s} className="tech-tag">
                        {s}
                      </span>
                    ))}
                  </div>
                  <a
                    className="inline-link"
                    href={cert.driveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Award size={14} />
                    Verify Credential
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
