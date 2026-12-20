const skills: [string, string, string?][] = [
  ["Python", "python/python-original"], ["JavaScript", "javascript/javascript-original"],
  ["TypeScript", "typescript/typescript-original"], ["SQL", "postgresql/postgresql-original"],
  ["RAG", "tensorflow/tensorflow-original", "R"], ["LangChain", "", "LC"],
  ["LangGraph", "", "LG"], ["LangSmith", "", "LS"],
  ["AI Agents", "pytorch/pytorch-original"], ["React.js", "react/react-original"],
  ["Next.js", "nextjs/nextjs-original"], ["Tailwind CSS", "tailwindcss/tailwindcss-original"],
  ["PostgreSQL", "postgresql/postgresql-original"], ["MongoDB", "mongodb/mongodb-original"],
  ["Redis", "redis/redis-original"], ["Docker", "docker/docker-original"], ["GitHub", "github/github-original"],
];

function AiToolMark({ tool }: { tool: string }) {
  if (tool === "LangChain") return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M13 12.5 9 16.5a6 6 0 0 0 8.5 8.5l4-4M27 27.5l4-4a6 6 0 0 0-8.5-8.5l-4 4M14.5 25.5l11-11" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  if (tool === "LangGraph") return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M10 11 28 10 30 28 12 30 10 11ZM10 11l20 17M28 10 12 30" fill="none" stroke="currentColor" strokeWidth="2.5" /><circle cx="10" cy="11" r="3.5" /><circle cx="28" cy="10" r="3.5" /><circle cx="30" cy="28" r="3.5" /><circle cx="12" cy="30" r="3.5" /></svg>;
  return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 29V12m0 17h10m-10-9h10m0 9V12m0 17h8m-8-9h8m0 9V12m0 17h8m-8-9h8m0 9V12" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /><circle cx="7" cy="12" r="2.5" /><circle cx="17" cy="12" r="2.5" /><circle cx="25" cy="12" r="2.5" /><circle cx="33" cy="12" r="2.5" /></svg>;
}

export default function SkillsSection() {
  return (
    <section className="skills-showcase py-120 bg-neutral-50" aria-labelledby="skills-heading">
      <div className="container">
        <div className="skills-heading-row d-flex flex-wrap align-items-end justify-content-between gap-4 mb-45">
          <div>
            <span className="d-block fz-font-label text-uppercase neutral-500 mb-3">My toolkit</span>
            <h2 id="skills-heading" className="reveal-text mb-0">Skills &amp; Technologies</h2>
          </div>
          <p className="skills-intro mb-0 neutral-500">Tools I use to build intelligent products from model workflows to polished interfaces.</p>
        </div>
        <div className="skills-grid">
          {skills.map(([name, icon, mark], index) => (
            <div className="skill-tile at_fade_anim" key={name} data-delay={`${(index % 6) * 0.07}`} data-fade-from="bottom">
                <div className={`skill-mark ${mark ? "skill-mark-custom" : ""}`}>
                  {mark && ["LangChain", "LangGraph", "LangSmith"].includes(name) ? <AiToolMark tool={name} /> : mark ? <span>{mark}</span> : <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}.svg`} alt="" width="34" height="34" loading="lazy" />}
                </div>
                <span className="skill-name">{name}</span>
                <span className="skill-index">{String(index + 1).padStart(2, "0")}</span>
              </div>
          ))}
        </div>
      </div>
      <style>{`
        .skills-showcase { overflow: hidden; }
        .skills-heading-row h2 { font-size: clamp(2.5rem, 5vw, 4.5rem); font-weight: 700; letter-spacing: -.045em; }
        .skills-intro { max-width: 360px; font-size: 1.05rem; line-height: 1.6; }
        .skills-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 14px; }
        .skill-tile { position: relative; min-height: 116px; display: flex; align-items: center; gap: 14px; overflow: hidden; padding: 22px 18px; border: 1px solid rgba(16,16,16,.08); border-radius: 18px; background: #fff; transition: transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s ease, border-color .35s ease; }
        .skill-tile::after { content: ''; position: absolute; inset: auto 0 0; height: 3px; background: var(--theme-primary, #5b5cf0); transform: scaleX(0); transform-origin: left; transition: transform .35s ease; }
        .skill-tile:hover { transform: translateY(-7px); border-color: rgba(91,92,240,.35); box-shadow: 0 18px 38px rgba(25,25,40,.1); }
        .skill-tile:hover::after { transform: scaleX(1); }
        .skill-mark { width: 44px; height: 44px; flex: 0 0 44px; display: grid; place-items: center; border-radius: 13px; background: #f4f5f8; transition: transform .35s ease, background .35s ease; }
        .skill-tile:hover .skill-mark { transform: rotate(-7deg) scale(1.08); background: #eeefff; }
        .skill-mark-custom { color: #fff; background: linear-gradient(135deg,#2563eb,#7c3aed); font-size: 13px; font-weight: 800; letter-spacing: -.04em; }
        .skill-mark-custom span { display: block; }
        .skill-mark-custom svg { display: block; width: 29px; height: 29px; overflow: visible; }
        .skill-mark-custom svg circle { fill: currentColor; stroke: #fff; stroke-width: 1.2; }
        .skill-name { font-weight: 650; font-size: .98rem; line-height: 1.25; }
        .skill-index { position: absolute; right: 13px; top: 10px; color: #a1a1aa; font-size: 10px; letter-spacing: .08em; }
        @media (max-width: 1199px) { .skills-grid { grid-template-columns: repeat(4, minmax(0,1fr)); } }
        @media (max-width: 767px) { .skills-showcase { padding-top: 80px !important; padding-bottom: 80px !important; } .skills-grid { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 10px; } .skill-tile { min-height: 94px; padding: 14px 12px; gap: 10px; border-radius: 14px; } .skill-mark { width: 38px; height: 38px; flex-basis: 38px; } .skill-name { font-size: .88rem; } }
      `}</style>
    </section>
  );
}
