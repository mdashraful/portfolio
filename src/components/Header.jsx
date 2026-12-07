import { useEffect, useState } from "react";
import { NAV, PROFILE } from "../data";
import { Download, Sun, Moon } from "./Icons";

export default function Header({ scrolled, active, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 901px)");
    const onMq = (e) => e.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const isLight = theme === "light";

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`} id="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Md. Ashraful Islam — home">
            <span className="brand-mark" aria-hidden="true">A</span>
            <span className="brand-text">
              <span className="brand-name">Ashraful Islam</span>
              <span className="brand-role">IT &amp; Operations</span>
            </span>
          </a>

          <nav className={`nav${open ? " is-open" : ""}`} id="primary-nav" aria-label="Primary">
            <ul className="nav-list">
              {NAV.map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={active === id ? "is-active" : ""}
                    aria-current={active === id ? "true" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="nav-foot">
              <a className="btn btn-primary" href={PROFILE.cv} download>
                <Download /><span>Download CV</span>
              </a>
              <a className="nav-foot-mail" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <div className="nav-foot-socials">
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </div>
            </div>
          </nav>

          <div className="header-actions">
            <button
              className="theme-toggle"
              type="button"
              aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
              aria-pressed={isLight}
              onClick={onToggleTheme}
            >
              <Sun /><Moon />
            </button>
            <a className="btn btn-primary btn-sm header-cv" href={PROFILE.cv} download>
              <span>Download CV</span><Download />
            </a>
            <button
              className="menu-toggle"
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="primary-nav"
              onClick={() => setOpen((o) => !o)}
            >
              <span /><span />
            </button>
          </div>
        </div>
      </header>
      <div className={`nav-scrim${open ? " is-open" : ""}`} aria-hidden="true" onClick={() => setOpen(false)} />
    </>
  );
}
