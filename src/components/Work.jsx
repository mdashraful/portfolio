import { useEffect, useRef, useState } from "react";
import { PROJECTS, PROFILE } from "../data";
import { ArrowRight, Close, External } from "./Icons";
import Tags from "./Tags";

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) {
      typeof d.showModal === "function" ? d.showModal() : d.setAttribute("open", "");
    }
    if (!project && d.open) d.close();
  }, [project]);

  const p = project;
  return (
    <dialog
      className="project-dialog"
      ref={ref}
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      {p && (
        <div className="dialog-inner">
          <button className="dialog-close" type="button" aria-label="Close project details" autoFocus onClick={() => ref.current.close()}>
            <Close />
          </button>
          <p className="dialog-eyebrow">{p.kind}</p>
          <h2 className="dialog-title" id="dialog-title">{p.title}</h2>
          <p className="dialog-sub">{p.detailSub}</p>
          <p className="dialog-overview">{p.overview}</p>

          <div className="dialog-section">
            <h3>What it does</h3>
            <ul className="dialog-list">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="dialog-section">
            <h3>Stack &amp; scope</h3>
            <Tags items={p.tags} />
          </div>

          <div className="dialog-foot">
            <p>Want the full story? <a href={`mailto:${PROFILE.email}?subject=Portfolio%20enquiry`}>Ask me about it</a>.</p>
            {p.url && (
              <a className="btn btn-primary btn-sm dialog-live" href={p.url} target="_blank" rel="noopener noreferrer">
                Visit live site <External />
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Work() {
  const [openId, setOpenId] = useState(null);
  const lastTrigger = useRef(null);
  const project = PROJECTS.find((p) => p.id === openId) || null;

  const close = () => {
    setOpenId(null);
    lastTrigger.current?.focus({ preventScroll: true });
  };

  return (
    <section className="section section-alt" id="work" aria-labelledby="work-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow"><span className="eyebrow-num">04</span> Selected work</p>
          <h2 className="section-title" id="work-title">Business systems<br /><em>built for use.</em></h2>
          <p className="section-intro">
            Platforms and websites built for audits, elections, VAT compliance, training,
            CRM, e-commerce, and design studios — each one designed around how people actually work.
          </p>
        </header>

        <div className="work-grid">
          {PROJECTS.map((p, i) => (
            <article className="project-card reveal" key={p.id}>
              <div className={`project-visual visual-${p.visual}`} aria-hidden="true">
                <span className="project-index">{String(i + 1).padStart(2, "0")}</span>
                <svg className="project-glyph" viewBox="0 0 120 120" dangerouslySetInnerHTML={{ __html: p.glyph.join("") }} />
                <span className="project-kind">{p.kindShort}</span>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p className="project-sub">{p.sub}</p>
                <p>{p.summary}</p>
                <Tags items={p.cardTags} small />
                <div className="project-actions">
                  <button
                    className="project-link"
                    type="button"
                    aria-haspopup="dialog"
                    onClick={(e) => { lastTrigger.current = e.currentTarget; setOpenId(p.id); }}
                  >
                    View details <ArrowRight />
                  </button>
                  {p.url && (
                    <a className="project-site" href={p.url} target="_blank" rel="noopener noreferrer">
                      {p.domain} <External />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="work-note reveal">
          A selection of client and employer projects. Some systems are private, so source
          code isn’t public — I’m happy to walk through the architecture in a conversation.
        </p>
      </div>

      <ProjectDialog project={project} onClose={close} />
    </section>
  );
}
