import { useRef, useState } from "react";
import { CERTS, EDUCATION, EXPERIENCE, EXPERTISE, FACTS, PRINCIPLES, PROFILE } from "../data";
import { Copy, ExpertiseIcon, Mail } from "./Icons";
import Tags from "./Tags";

const Head = ({ num, label, id, title, intro }) => (
  <header className="section-head reveal">
    <p className="eyebrow"><span className="eyebrow-num">{num}</span> {label}</p>
    <h2 className="section-title" id={id}>{title}</h2>
    {intro && <p className="section-intro">{intro}</p>}
  </header>
);

export function Profile() {
  return (
    <section className="section" id="profile" aria-labelledby="profile-title">
      <div className="container">
        <Head num="01" label="Profile" id="profile-title"
          title={<>Reliable by design,<br /><em>detail by habit.</em></>} />
        <div className="profile-grid">
          <div className="profile-lead reveal">
            <p className="lead">
              I work where technology meets everyday operations — business applications,
              structured records, reporting, and the support that keeps teams unblocked.
            </p>
            <p>
              Over the last four years I’ve built and maintained web platforms in Laravel,
              Django, WordPress, and Next.js, handled data in MySQL and PostgreSQL, and turned
              operational requirements into workflows people can actually follow. I care about
              accuracy, clear documentation, and finishing what I start.
            </p>
            <p>
              Before software, I trained people in computer fundamentals and digital literacy —
              experience that still shapes how I explain systems, support users, and write
              instructions that don’t need a second read.
            </p>
            <div className="signature">
              <span className="signature-name">Ashraful</span>
              <span className="signature-meta">Dhaka, Bangladesh</span>
            </div>
          </div>

          <div className="profile-side">
            <dl className="fact-list reveal">
              {FACTS.map(([k, v]) => (
                <div className="fact" key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
              <div className="fact">
                <dt>Availability</dt>
                <dd><span className="now-dot" aria-hidden="true" /> Open to new opportunities</dd>
              </div>
            </dl>
            <ol className="principles reveal">
              {PRINCIPLES.map(([h, p], i) => (
                <li key={h}>
                  <span className="principle-num">{String(i + 1).padStart(2, "0")}</span>
                  <div><h3>{h}</h3><p>{p}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Expertise() {
  return (
    <section className="section section-alt" id="expertise" aria-labelledby="expertise-title">
      <div className="container">
        <Head num="02" label="Expertise" id="expertise-title"
          title={<>The ground I cover —<br /><em>end to end.</em></>}
          intro="Not a list of buzzwords: the five areas I’m relied on for, from building the application to keeping its records and users in order." />
        <div className="expertise-grid">
          {EXPERTISE.map((e) => (
            <article key={e.title} className={`expertise-card${e.wide ? " expertise-card-wide" : ""} reveal`}>
              <div className="expertise-top">
                <span className="expertise-icon" aria-hidden="true"><ExpertiseIcon name={e.icon} /></span>
                <h3>{e.title}</h3>
              </div>
              <p>{e.text}</p>
              <Tags items={e.tags} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <Head num="03" label="Experience" id="experience-title"
          title={<>Where I’ve <em>done the work.</em></>} />
        <ol className="timeline">
          {EXPERIENCE.map((x) => (
            <li className="timeline-item reveal" key={x.role + x.date}>
              <div className="timeline-meta">
                <span className="timeline-date">{x.date}</span>
                {x.current && <span className="timeline-badge">Current</span>}
              </div>
              <div className="timeline-content">
                <h3 className="role">{x.role}</h3>
                <p className="company">{x.company} <span className="company-loc">· Dhaka</span></p>
                <ul className="bullet-list">
                  {x.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <Tags items={x.tags} small />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Credentials() {
  return (
    <section className="section" id="credentials" aria-labelledby="credentials-title">
      <div className="container">
        <Head num="05" label="Credentials" id="credentials-title"
          title={<>Formal training,<br /><em>practical application.</em></>} />
        <div className="credentials-grid">
          <div className="credentials-col">
            <h3 className="subhead reveal">Education</h3>
            <ol className="edu-list">
              {EDUCATION.map(([deg, school, year, result]) => (
                <li className="edu-item reveal" key={deg}>
                  <div className="edu-main"><h4>{deg}</h4><p>{school}</p></div>
                  <div className="edu-meta"><span className="edu-year">{year}</span><span className="edu-result">{result}</span></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="credentials-col">
            <h3 className="subhead reveal">Training &amp; certifications</h3>
            <ol className="cert-list">
              {CERTS.map(([year, name, org]) => (
                <li className="cert-item reveal" key={name}>
                  <span className="cert-year">{year}</span>
                  <div><h4>{name}</h4><p>{org}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact({ onToast }) {
  const copy = async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(PROFILE.email); ok = true; } catch (_) {
      try {
        const a = document.createElement("textarea");
        a.value = PROFILE.email; a.style.position = "fixed"; a.style.opacity = "0";
        document.body.appendChild(a); a.select();
        ok = document.execCommand("copy"); document.body.removeChild(a);
      } catch (_) { ok = false; }
    }
    onToast(ok ? "Email copied — talk soon." : "Copy failed — the email is in the button.");
  };

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-panel reveal">
          <div className="contact-main">
            <p className="eyebrow"><span className="eyebrow-num">06</span> Contact</p>
            <h2 className="contact-title" id="contact-title">Let’s build something<br /><em>that holds up.</em></h2>
            <p className="contact-lede">
              I’m open to executive, IT operations, and software roles in Dhaka or remote.
              If you’re hiring — or you just want to talk systems — email is the fastest way to reach me.
            </p>
            <div className="contact-actions">
              <a className="btn btn-primary btn-lg" href={`mailto:${PROFILE.email}`}><Mail /><span>{PROFILE.email}</span></a>
              <button className="btn btn-ghost btn-lg" type="button" onClick={copy}><Copy /><span>Copy email</span></button>
            </div>
          </div>
          <div className="contact-side">
            <div className="contact-block">
              <span className="contact-label">Phone</span>
              {PROFILE.phones.map((p) => <a key={p.href} href={p.href}>{p.label}</a>)}
            </div>
            <div className="contact-block">
              <span className="contact-label">Location</span>
              <p>Mohammadpur, Dhaka 1207<br />Bangladesh</p>
            </div>
            <div className="contact-block">
              <span className="contact-label">Elsewhere</span>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub <span className="ext">↗</span></a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span className="ext">↗</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
