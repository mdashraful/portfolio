import { useEffect, useRef } from "react";
import { MARQUEE, PROFILE } from "../data";
import { ArrowRight, Download, Pin } from "./Icons";

function usePortraitTilt(ref) {
  useEffect(() => {
    const el = ref.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || !fine || calm) return;
    const MAX = 5;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(1000px) rotateX(${-py * MAX * 2}deg) rotateY(${px * MAX * 2}deg)`;
    };
    const leave = () => { el.style.transform = ""; };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [ref]);
}

export default function Hero() {
  const frame = useRef(null);
  usePortraitTilt(frame);
  const count = PROFILE.projectsDelivered;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="status-pill reveal">
            <span className="status-dot" aria-hidden="true" />
            Open to executive &amp; engineering roles
          </p>

          <h1 className="hero-title" id="hero-title">
            <span className="line reveal">Systems that</span>
            <span className="line reveal">hold up.</span>
            <span className="line line-accent reveal">Operations that <em>keep moving.</em></span>
          </h1>

          <p className="hero-lede reveal">
            I’m <strong>Md. Ashraful Islam</strong>, an IT &amp; operations professional in Dhaka.
            Four years building web platforms in Laravel, Django, WordPress, and Next.js —
            plus the databases, records, and support that keep day-to-day work steady.
          </p>

          <div className="hero-cta reveal">
            <a className="btn btn-primary" href="#work"><span>See selected work</span><ArrowRight /></a>
            <a className="btn btn-ghost" href={PROFILE.cv} download><Download /><span>Download CV</span></a>
          </div>

          <ul className="hero-links reveal" aria-label="Quick contact">
            <li><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
            <li aria-hidden="true" className="dot">·</li>
            <li><a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li aria-hidden="true" className="dot">·</li>
            <li><a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </div>

        <div className="hero-portrait reveal">
          <div className="portrait-frame" ref={frame}>
            <div className="portrait-media">
              <picture>
                <source srcSet="assets/photo.webp" type="image/webp" />
                <img src="assets/photo.jpg" alt="Portrait of Md. Ashraful Islam" width="648" height="794" fetchpriority="high" />
              </picture>
            </div>
            <div className="portrait-plate">
              <span className="plate-name">Md. Ashraful Islam</span>
              <span className="plate-role">Laravel Developer · Webase Solutions</span>
              <span className="plate-loc"><Pin />Mohammadpur, Dhaka</span>
            </div>
          </div>
          <div className="portrait-chip chip-top" aria-hidden="true">
            <span className="chip-num">4+</span><span className="chip-label">years in tech</span>
          </div>
          <div className="portrait-chip chip-bottom" aria-hidden="true">
            <span className="chip-num">{count}</span><span className="chip-label">projects delivered</span>
          </div>
        </div>
      </div>

      <div className="container">
        <dl className="stat-strip reveal">
          <div className="stat"><dt>Experience</dt><dd><span className="stat-num">4+</span><span className="stat-unit">years</span></dd></div>
          <div className="stat"><dt>Projects delivered</dt><dd><span className="stat-num">{count}</span><span className="stat-unit">client projects</span></dd></div>
          <div className="stat"><dt>Certifications</dt><dd><span className="stat-num">4</span><span className="stat-unit">earned</span></dd></div>
          <div className="stat"><dt>Based in</dt><dd><span className="stat-num stat-num-sm">Dhaka</span><span className="stat-unit">Bangladesh</span></dd></div>
        </dl>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i} style={{ display: "contents" }}>
              <span>{t}</span><span className="sep">✳</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
