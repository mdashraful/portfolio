import { useDhakaTime } from "../hooks";

export default function Footer() {
  const time = useDhakaTime();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">A</span>
          <div>
            <p className="footer-name">Md. Ashraful Islam</p>
            <p className="footer-role">IT &amp; Operations Executive · Dhaka</p>
          </div>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <a href="#profile">Profile</a>
          <a href="#expertise">Expertise</a>
          <a href="#experience">Experience</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="footer-meta">
          <p className="footer-time"><span className="now-dot" aria-hidden="true" /><span>{time}</span></p>
          <p className="footer-copy">© {new Date().getFullYear()} Md. Ashraful Islam. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
