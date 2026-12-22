import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PROFILE } from "../data/portfolioData.js";

const NAV_ITEMS = [
  { label: "Featured Systems", target: "#flagship" },
  { label: "AI Capabilities", target: "#capabilities" },
  { label: "Engineering Philosophy", target: "#philosophy" },
  { label: "Experience", target: "#experience" },
  { label: "Projects Archive", target: "#projects" },
  { label: "Patents & Research", target: "#research" },
  { label: "Contact", target: "#contact" },
];

export default function Navbar({ isLight, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const goTo = (target) => {
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className={`site-header ${isLight ? "is-light" : ""}`}>
      <div className="header-group">
        <button
          type="button"
          className="nav-pill nav-pill-brand"
          onClick={() => goTo("#hero")}
        >
          GS
        </button>
        <button
          type="button"
          className="nav-pill"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={15} /> : <Menu size={15} />}
          <span>Index</span>
        </button>

        {menuOpen && (
          <nav className="nav-dropdown" aria-label="Section navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => goTo(item.target)}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={14} />
              </button>
            ))}
          </nav>
        )}
      </div>

      <div className="header-group">
        <a
          className="nav-pill nav-hide-mobile"
          href={PROFILE.socials.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          className="nav-pill nav-hide-mobile"
          href={PROFILE.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          className="nav-pill nav-pill-cta"
          href={PROFILE.socials.resume}
          target="_blank"
          rel="noopener noreferrer"
        >
          Resume
          <ArrowUpRight size={14} />
        </a>
      </div>
    </header>
  );
}
