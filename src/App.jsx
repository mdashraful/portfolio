import { useCallback, useEffect, useRef, useState } from "react";
import { NAV } from "./data";
import { useReveal, useScrollProgress, useScrollSpy, useTheme } from "./hooks";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Footer from "./components/Footer";
import { Contact, Credentials, Experience, Expertise, Profile } from "./components/Sections";

const SECTION_IDS = NAV.map(([id]) => id);

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const { scrolled, ratio } = useScrollProgress();
  const active = useScrollSpy(SECTION_IDS);
  const [toast, setToast] = useState("");
  const timer = useRef(null);
  useReveal();

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 2600);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${ratio})` }} />
      </div>

      <Header scrolled={scrolled} active={active} theme={theme} onToggleTheme={toggleTheme} />

      <main id="main" tabIndex={-1}>
        <span id="top" />
        <Hero />
        <Profile />
        <Expertise />
        <Experience />
        <Work />
        <Credentials />
        <Contact onToast={showToast} />
      </main>

      <Footer />
      <div className={`toast${toast ? " is-visible" : ""}`} role="status" aria-live="polite">{toast}</div>
    </>
  );
}
