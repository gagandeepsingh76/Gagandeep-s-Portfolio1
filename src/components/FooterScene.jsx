import { ArrowUpRight, Mail } from "lucide-react";
import { EDUCATION, PROFILE } from "../data/portfolioData.js";

export default function FooterScene() {
  return (
    <footer id="contact" className="footer-section">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h2 className="section-title">
              Let&apos;s build{" "}
              <span className="serif-italic">production</span> AI systems.
            </h2>
            <p className="section-lead" style={{ marginBottom: 28 }}>
              Open to Founding AI Engineer, AI Engineer, Agentic AI Engineer,
              and Applied AI Engineer roles. Based in {PROFILE.location}.
            </p>

            <div className="hero-actions">
              <a className="btn-primary" href={`mailto:${PROFILE.email}`}>
                <Mail size={16} />
                {PROFILE.email}
              </a>
              <a
                className="btn-ghost"
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
                <ArrowUpRight size={15} />
              </a>
              <a
                className="btn-ghost"
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
                <ArrowUpRight size={15} />
              </a>
              <a
                className="btn-ghost"
                href={PROFILE.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
              >
                LeetCode
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div>
            <h3
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.78rem",
                letterSpacing: "0.06em",
                color: "var(--accent-teal)",
                textTransform: "uppercase",
                margin: "0 0 14px",
              }}
            >
              Education
            </h3>
            {EDUCATION.map((edu) => (
              <div key={edu.institution} className="edu-card">
                <h4>{edu.institution}</h4>
                <p>{edu.degree}</p>
                <p className="tabular" style={{ fontSize: "0.8rem", marginTop: 4 }}>
                  {edu.duration}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
