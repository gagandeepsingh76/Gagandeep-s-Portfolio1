import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { ArrowDownRight, ArrowUpRight, Terminal } from "lucide-react";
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
      rig.position.set(1.15, 0.1, 0);
      scene.add(rig);

      const coreMesh = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.32, 2),
        new THREE.MeshBasicMaterial({
          color: 0x2dd4bf,
          wireframe: true,
          transparent: true,
          opacity: 0.22,
        })
      );
      rig.add(coreMesh);

      const innerCore = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.72, 1),
        new THREE.MeshBasicMaterial({
          color: 0xa3e635,
          wireframe: true,
          transparent: true,
          opacity: 0.24,
        })
      );
      rig.add(innerCore);

      const orbitMesh = new THREE.Mesh(
        new THREE.TorusGeometry(1.85, 0.009, 8, 110),
        new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.42,
        })
      );
      orbitMesh.rotation.x = Math.PI * 0.35;
      orbitMesh.rotation.y = 0.25;
      rig.add(orbitMesh);

      const orbitMesh2 = new THREE.Mesh(
        new THREE.TorusGeometry(2.15, 0.006, 8, 110),
        new THREE.MeshBasicMaterial({
          color: 0x2dd4bf,
          transparent: true,
          opacity: 0.25,
        })
      );
      orbitMesh2.rotation.x = -Math.PI * 0.28;
      orbitMesh2.rotation.y = -0.4;
      rig.add(orbitMesh2);

      const starCount = 240;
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
          size: 0.034,
          transparent: true,
          opacity: 0.6,
        })
      );
      scene.add(stars);

      onPointerMove = (e) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 0.45;
        targetY = (e.clientY / window.innerHeight - 0.5) * 0.35;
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
          coreMesh.rotation.y += 0.0026;
          coreMesh.rotation.x += 0.0012;
          innerCore.rotation.y -= 0.0038;
          orbitMesh.rotation.z += 0.003;
          orbitMesh2.rotation.z -= 0.0022;
          stars.rotation.y -= 0.0006;

          rig.rotation.y += (targetX - rig.rotation.y) * 0.04;
          rig.rotation.x += (targetY - rig.rotation.x) * 0.04;
        }
        renderer.render(scene, camera);
        rafId = requestAnimationFrame(renderLoop);
      };
      rafId = requestAnimationFrame(renderLoop);
    } catch {
      // WebGL fallback handled by radial background
    }

    const ctx = gsap.context(() => {
      if (reduced) return;

      gsap.from(".hero-word", {
        yPercent: 115,
        opacity: 0,
        duration: 0.85,
        stagger: 0.06,
        ease: "power4.out",
      });

      gsap.from(".hero-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        delay: 0.15,
        ease: "power3.out",
      });

      gsap.from(".hero-console", {
        y: 34,
        scale: 0.96,
        opacity: 0,
        duration: 0.9,
        delay: 0.25,
        ease: "power3.out",
      });

      gsap.from(".console-row", {
        x: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        delay: 0.45,
        ease: "power2.out",
      });

      gsap.to(".hero-console", {
        y: -44,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".marquee-track", {
        xPercent: -50,
        repeat: -1,
        duration: 24,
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
      <div
        ref={canvasHostRef}
        className="hero-webgl-bg"
        aria-hidden="true"
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="hero-grid">
          <div>
            <div className="role-strip hero-stagger">
              <span className="role-chip">
                <span className="pulse-dot" aria-hidden="true" />
                {PROFILE.currentRole}
              </span>
              <span className="role-chip">{PROFILE.researchRole}</span>
            </div>

            <h1 className="hero-display">
              <span className="word-mask">
                <span className="hero-word">{PROFILE.name},</span>
              </span>
              <br />
              <span className="word-mask">
                <span className="hero-word">building </span>
              </span>
              <span className="word-mask">
                <span className="hero-word serif-accent">deterministic</span>
              </span>
              <span className="word-mask">
                <span className="hero-word"> AI systems.</span>
              </span>
            </h1>

            <p className="hero-summary hero-stagger">{PROFILE.summary}</p>

            <div className="hero-actions hero-stagger">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onNavigate("#pipeline")}
              >
                Explore Live Architecture
                <ArrowDownRight size={17} />
              </button>
              <a
                className="btn-ghost"
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Profile
                <ArrowUpRight size={16} />
              </a>
              <a
                className="btn-ghost"
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <aside className="hero-console" aria-label="Engineer Telemetry">
            <div className="console-header">
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <Terminal size={14} />
                PROFILE.TELEMETRY
              </span>
              <span className="tabular">BENGALURU / KANPUR</span>
            </div>

            <div className="console-row">
              <span className="console-label">CURRENT ROLE</span>
              <span className="console-value accent">
                AI Engineer Intern · Mirai Alpha
              </span>
            </div>
            <div className="console-row">
              <span className="console-label">PATENTS</span>
              <span className="console-value tabular">
                3 Published Indian Patents
              </span>
            </div>
            <div className="console-row">
              <span className="console-label">PUBLICATION</span>
              <span className="console-value">
                Springer Nature LNEE (EACE &apos;25)
              </span>
            </div>
            <div className="console-row">
              <span className="console-label">PRIOR INTERNS</span>
              <span className="console-value">
                IIT Kharagpur · IITK · SmartBridge · IBM
              </span>
            </div>
            <div className="console-row">
              <span className="console-label">EDUCATION</span>
              <span className="console-value tabular">
                B.Tech IT · PSIT (8.2 / 10)
              </span>
            </div>
            <div className="console-row">
              <span className="console-label">ORCHESTRATE</span>
              <span className="console-value tabular">
                HackerRank Rank #198 / 4,094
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
