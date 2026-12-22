import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function SignalPipelineScene() {
  const sectionRef = useRef(null);
  const [scrubPct, setScrubPct] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Continuous signal waveform bars
      gsap.to(".signal-wave-bar", {
        scaleY: () => gsap.utils.random(0.28, 1.35),
        duration: 0.36,
        stagger: { each: 0.04, repeat: -1, yoyo: true },
        ease: "sine.inOut",
      });

      // Flowing pulse dots along pipeline connectors
      gsap.to(".agent-pulse-dot", {
        x: 64,
        opacity: 0.2,
        duration: 1.05,
        stagger: 0.25,
        repeat: -1,
        ease: "power1.inOut",
      });

      // Kinetic scroll-guide animations (mouse wheel + cascading chevrons)
      gsap.to(".scroll-guide-wheel", {
        y: 8,
        opacity: 0.2,
        duration: 1.05,
        repeat: -1,
        ease: "power2.inOut",
      });

      gsap.to(".scroll-guide-chevron", {
        y: 5,
        opacity: 1,
        duration: 0.65,
        stagger: 0.16,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Pinned scrubbed scroll choreography — keep cards visible from frame 0,
      // animate highlight elevation & progress as user scrolls
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=950",
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            setScrubPct(Math.round(self.progress * 100));
          },
        },
      });

      tl.fromTo(
        ".pipeline-node-card",
        { y: 16, borderColor: "rgba(148, 163, 184, 0.2)" },
        {
          y: 0,
          borderColor: "rgba(45, 212, 191, 0.55)",
          stagger: 0.22,
          duration: 0.6,
          ease: "power2.out",
        },
        0
      )
        .fromTo(
          ".pipeline-log-line",
          { x: -12, opacity: 0.35 },
          { x: 0, opacity: 1, stagger: 0.18, duration: 0.5 },
          0.25
        )
        .to(
          ".scroll-guide-pill",
          { opacity: 0.35, duration: 0.3 },
          0.75
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="pipeline" ref={sectionRef} className="pipeline-scene">
      <div className="container">
        <div className="pipeline-header">
          <h2 className="section-title">
            Mirai Alpha · <span className="serif-italic">Signal Scout</span>{" "}
            Pipeline
          </h2>
          <p className="section-lead">
            Scroll-scrubbed architecture of the Go-To-Market (GTM) intelligence
            workflow: continuous market signal discovery, hybrid agent
            orchestration, and PostgreSQL + Redis caching.
          </p>
        </div>

        <div className="pipeline-flow-track">
          <article className="pipeline-node-card">
            <div className="panel-chrome">
              <span className="dots">
                <i />
                <i />
                <i />
              </span>
              <span className="panel-label">01 · SIGNAL SCOUT</span>
            </div>
            <h3>Market &amp; Demand Discovery</h3>
            <p className="node-sub">
              Ingests Google Search trends, cloud demand indicators, and
              licensed external data providers in real time.
            </p>
            <div className="signal-wave-row" aria-hidden="true">
              {Array.from({ length: 14 }).map((_, i) => (
                <span key={i} className="signal-wave-bar" />
              ))}
            </div>
          </article>

          <div className="pipeline-connector" aria-hidden="true">
            <span className="connector-line" />
            <span className="agent-pulse-dot" />
          </div>

          <article className="pipeline-node-card">
            <div className="panel-chrome">
              <span className="dots">
                <i />
                <i />
                <i />
              </span>
              <span className="panel-label">02 · HYBRID AGENT</span>
            </div>
            <h3>Topic &amp; Trend Synthesis</h3>
            <p className="node-sub">
              Routes raw signals through custom LLM intelligence pipelines for
              topic clustering and signal-based decisioning.
            </p>
            <div className="ast-chips">
              <span>scout_agent()</span>
              <span>rank_demand()</span>
            </div>
          </article>

          <div className="pipeline-connector" aria-hidden="true">
            <span className="connector-line" />
            <span className="agent-pulse-dot" />
          </div>

          <article className="pipeline-node-card">
            <div className="panel-chrome">
              <span className="dots">
                <i />
                <i />
                <i />
              </span>
              <span className="panel-label">03 · POSTGRES + REDIS</span>
            </div>
            <h3>Context &amp; Cache Layer</h3>
            <div className="pipeline-logs">
              <div className="pipeline-log-line ok">
                ✓ PostgreSQL structured trend store synced
              </div>
              <div className="pipeline-log-line ok">
                ✓ Redis hot-context cache hit · 12ms
              </div>
              <div className="pipeline-log-line">
                GTM Demand Signal Index: ACTIVE
              </div>
            </div>
          </article>
        </div>

        <div className="scroll-guide-wrap">
          <div className="scroll-guide-pill" aria-label="Scroll down to advance">
            <span className="scroll-guide-mouse" aria-hidden="true">
              <span className="scroll-guide-wheel" />
            </span>
            <span className="scroll-guide-text">
              SCROLL TO STEP PIPELINE
            </span>
            <span className="scroll-guide-pct tabular">{scrubPct}%</span>
            <span className="scroll-guide-chevrons" aria-hidden="true">
              <ChevronDown size={14} className="scroll-guide-chevron" />
              <ChevronDown size={14} className="scroll-guide-chevron" />
            </span>
          </div>
          <div className="scroll-guide-bar" aria-hidden="true">
            <div
              className="scroll-guide-bar-fill"
              style={{ width: `${scrubPct}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
