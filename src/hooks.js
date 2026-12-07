import { useEffect, useState, useCallback } from "react";

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Dark/light theme, persisted, applied to <html data-theme>. */
export function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark"
  );
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#f5f2ea" : "#070b14");
  }, [theme]);
  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === "light" ? "dark" : "light";
      try { localStorage.setItem("theme", next); } catch (_) { /* storage unavailable */ }
      return next;
    });
  }, []);
  return [theme, toggle];
}

/* Header "scrolled" state + progress bar value (0..1). */
export function useScrollProgress() {
  const [state, setState] = useState({ scrolled: false, ratio: 0 });
  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setState({ scrolled: y > 12, ratio: max > 0 ? Math.min(y / max, 1) : 0 });
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return state;
}

/* Fade/slide-in for every element with .reveal, staggered among siblings. */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal"));
    els.forEach((el) => {
      const sibs = Array.from(el.parentElement?.children || []).filter((c) =>
        c.classList?.contains("reveal")
      );
      const i = sibs.indexOf(el);
      if (i > 0) el.style.setProperty("--reveal-delay", `${Math.min(i * 75, 375)}ms`);
    });
    if (reduceMotion() || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* Which section is under the reading line. */
export function useScrollSpy(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

/* Local Dhaka clock for the footer. */
export function useDhakaTime() {
  const [text, setText] = useState("Dhaka");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit", hour12: true,
    });
    const tick = () => setText(`Dhaka · ${fmt.format(new Date()).toUpperCase()}`);
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, []);
  return text;
}
