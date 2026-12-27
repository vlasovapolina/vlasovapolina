import { CASES, FILTERS, PROJECTS, TILE } from "@/lib/content";
import { glue } from "@/lib/glue";
import Behaviour from "./Behaviour";
import Footer from "./Footer";
import { ContactPanel, Header, MobileMenu } from "./Header";
import Media from "./Media";
import ProjectPopup from "./ProjectPopup";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="intro wrap">
          <h1>{glue("Hi, I'm Polina, a multidisciplinary designer crafting digital experiences and visual identities.")}</h1>
          <p>{glue("I lead projects from brief to handoff, collaborating closely with developers, product managers, and marketing teams.")}</p>
        </section>

        <section className="cases wrap" aria-label="Works">
          {CASES.map(c => (
            <a className="case" key={c.slug} href={`#${c.slug}`} data-later="Страница кейса — следующий этап">
              <div className="shots rise">
                {[0, 1].map(i => (
                  <div className="shot" key={i} style={{ flexGrow: c.wide[i] }}>
                    <Media src={c.shots[i]} /><Media src={c.hover[i]} cls="alt" />
                  </div>
                ))}
              </div>
              <div className="case-text">
                <div className="case-about">
                  <h3>{glue(c.title)}</h3>
                  <p>{glue(c.text)}</p>
                  <span className="year">/{c.year}</span>
                </div>
                <ul className="tags">{c.tags.map(t => <li key={t}>{t}</li>)}</ul>
              </div>
            </a>
          ))}
        </section>

        <section className="selected" aria-labelledby="selected"><div className="wrap">
          <div className="sel-head">
            <h2 id="selected">Selected works</h2>
            <div className="tabs" role="group" aria-label="Filter by type">
              <span className="tab-ink" aria-hidden="true" />
              {FILTERS.map(f => <button key={f} type="button" data-filter={f} aria-pressed={f === "All"}>{f}</button>)}
            </div>
          </div>
          <div className="grid" id="grid">
            {PROJECTS.map(p => (
              <div className="tile" key={p.slug} data-slug={p.slug}>
                <div className="rise" style={{ height: "100%" }}>
                  <button type="button" aria-label={`Open ${p.title}`} style={{ aspectRatio: TILE[p.tile] }}><Media src={p.shots[0].src} label={p.title} /></button>
                </div>
              </div>
            ))}
          </div>
        </div></section>
      </main>
      <Footer />
      <div className="follow" aria-hidden="true"><span />View Project</div>
      <div className="toast" role="status" />
      <MobileMenu />
      <ProjectPopup />
      <ContactPanel />
      <Behaviour />
    </>
  );
}
