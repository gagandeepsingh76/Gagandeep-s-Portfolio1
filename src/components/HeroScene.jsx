import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { ArrowDownRight, ArrowUpRight, Download, Mail, Terminal } from "lucide-react";
import { MARQUEE_SYSTEMS, PROFILE } from "../data/portfolioData.js";

gsap.registerPlugin(ScrollTrigger);

export default function HeroScene({ onNavigate }) {
  const heroRef = useRef(null);
  const canvasHostRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    const host = canvasHostRef.current;
    if (!el || !host) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer;
    let rafId = 0;
    let onResize;
    let onPointerMove;
    let targetX = 0;
    let targetY = 0;

    try {
      const width = host.clientWidth || 600;
      const height = host.clientHeight || 600;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0, 4.6);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(width, height);
      host.appendChild(renderer.domElement);

      const rig = new THREE.Group();
      rig.position.set(1.2, 0.1, 0);
      scene.add(rig);

      const coreMesh = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.3, 2),
        new THREE.MeshBasicMaterial({
          color: 0x2dd4bf,
          wireframe: true,
          transparent: true,
          opacity: 0.14,
        })
      );
      rig.add(coreMesh);

      const orbitMesh = new THREE.Mesh(
        new THREE.TorusGeometry(1.85, 0.007, 8, 110),
        new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.28,
        })
      );
      orbitMesh.rotation.x = Math.PI * 0.35;
      orbitMesh.rotation.y = 0.25;
      rig.add(orbitMesh);

      const starCount = 160;
      const starPos = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount * 3; i++) {
        starPos[i] = (Math.random() - 0.5) * 12;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
      const stars = new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({
          color: 0x5eead4,
          size: 0.028,
          transparent: true,
          opacity: 0.4,
        })
      );
      scene.add(stars);

      onPointerMove = (e) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 0.32;
        targetY = (e.clientY / window.innerHeight - 0.5) * 0.25;
      };
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      onResize = () => {
        if (!host || !renderer) return;
        const w = host.clientWidth || 600;
        const h = host.clientHeight || 600;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize);

      const renderLoop = () => {
        if (!reduced) {
          coreMesh.rotation.y += 0.002;
          coreMesh.rotation.x += 0.0008;
          orbitMesh.rotation.z += 0.0022;
          stars.rotation.y -= 0.0004;

          rig.rotation.y += (targetX - rig.rotation.y) * 0.035;
          rig.rotation.x += (targetY - rig.rotation.x) * 0.035;
        }
        renderer.render(scene, camera);
        rafId = requestAnimationFrame(renderLoop);
      };
      rafId = requestAnimationFrame(renderLoop);
    } catch {
      // Fallback to CSS radial background
    }

    const ctx = gsap.context(() => {
      if (reduced) return;

      gsap.from(".hero-word", {
        yPercent: 110,
        opacity: 0,
        duration: 0.8,
        stagger: 0.06,
        ease: "power4.out",
      });

      gsap.from(".hero-stagger", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        delay: 0.12,
        ease: "power3.out",
      });

      gsap.from(".hero-console", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.to(".marquee-track", {
        xPercent: -50,
        repeat: -1,
        duration: 26,
        ease: "none",
      });
    }, el);

    return () => {
      ctx.revert();
      if (rafId) cancelAnimationFrame(rafId);
      if (onResize) window.removeEventListener("resize", onResize);
      if (onPointerMove) window.removeEventListener("pointermove", onPointerMove);
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode === host) {
          host.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <section id="hero" ref={heroRef} className="hero-scene">
      <div ref={canvasHostRef} className="hero-webgl-bg" aria-hidden="true" />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="hero-grid">
          <div>
            <div className="role-strip hero-stagger">
              <span className="role-chip">
                <span className="pulse-dot" aria-hidden="true" />
                {PROFILE.positioning}
              </span>
            </div>

            <h1 className="hero-display">
              <span className="word-mask">
                <span className="hero-word">{PROFILE.heroHeadlinePrefix}</span>
              </span>{" "}
              <span className="word-mask">
                <span className="hero-word serif-accent">
                  {PROFILE.heroHeadlineAccent}
                </span>
              </span>{" "}
              <span className="word-mask">
                <span className="hero-word">{PROFILE.heroHeadlineSuffix.trim()}</span>
              </span>
            </h1>

            <p className="hero-summary hero-stagger">{PROFILE.summary}</p>

            <div className="hero-actions hero-stagger">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onNavigate("#flagship")}
              >
                Explore My Work
                <ArrowDownRight size={17} />
              </button>
              <a
                className="btn-ghost"
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                View GitHub
                <ArrowUpRight size={16} />
              </a>
              <a
                className="btn-ghost"
                href={PROFILE.socials.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={15} />
                Download Resume
              </a>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => onNavigate("#contact")}
              >
                <Mail size={15} />
                Let&apos;s Connect
              </button>
            </div>
          </div>

          <aside className="hero-console" aria-label="Engineer Telemetry">
            <div className="console-header">
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <Terminal size={14} />
                ENGINEERING.SNAPSHOT
              </span>
              <span className="tabular">OPEN TO ROLES</span>
            </div>

            <div className="console-row">
              <span className="console-label">CURRENT</span>
              <span className="console-value accent">
                AI Engineer Intern · Mirai Alpha
              </span>
            </div>
            <div className="console-row">
              <span className="console-label">EXPERIENCE</span>
              <span className="console-value">
                IIT Kanpur · IIT Kharagpur · IBM
              </span>
            </div>
            <div className="console-row">
              <span className="console-label">IP &amp; RESEARCH</span>
              <span className="console-value tabular">
                3 Indian Patents · Springer LNEE
              </span>
            </div>
            <div className="console-row">
              <span className="console-label">ALGORITHMS</span>
              <span className="console-value tabular">
                650+ DSA · 4★ HackerRank
              </span>
            </div>
            <div className="console-row">
              <span className="console-label">AGENTIC</span>
              <span className="console-value tabular">
                Orchestrate Rank #198 / 4,094
              </span>
            </div>
            <div className="console-row">
              <span className="console-label">DEGREE</span>
              <span className="console-value tabular">
                B.Tech IT · PSIT (8.2 / 10)
              </span>
            </div>
          </aside>
        </div>
      </div>

      <div
        className="marquee-wrap"
        aria-hidden="true"
        style={{ position: "relative", zIndex: 2 }}
      >
        <div className="marquee-track">
          {[...MARQUEE_SYSTEMS, ...MARQUEE_SYSTEMS].map((item, idx) => (
            <span className="marquee-item" key={idx}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
