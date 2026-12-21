import { CASES, FILTERS, PROJECTS, TILE } from "@/lib/content";
import { glue } from "@/lib/glue";
import Behaviour from "./Behaviour";
import Footer from "./Footer";
import { Header, MobileMenu } from "./Header";
import Media from "./Media";
import ProjectPopup from "./ProjectPopup";

export default function Home() {
  return (
    <>
      <Header />
      <main className="wrap">
        <section className="intro">
          <h1>{glue("Hi, I'm Polina, a multidisciplinary designer crafting digital experiences and visual identities.")}</h1>
          <p>{glue("I lead projects from brief to handoff, collaborating closely with developers, product managers, and marketing teams.")}</p>
        </section>

        <section aria-labelledby="works">
          <h2 className="works-title" id="works">Works</h2>
          {CASES.map(c => (
            <a className="case" key={c.slug} href={`#${c.slug}`} data-later="Страница кейса — следующий этап">
              <div className="shots rise">
                {[0, 1].map(i => <div className="shot" key={i}><Media src={c.shots[i]} /><Media src={c.shots[i + 2]} cls="alt" /></div>)}
                {[2, 3].map(i => <div className="shot extra" key={i}><Media src={c.shots[i]} /></div>)}
              </div>
              <div className="case-text">
                <div className="left"><h3>{glue(c.title)}</h3><ul className="tags">{c.tags.map(t => <li key={t}>{t}</li>)}</ul></div>
                <p>{glue(c.text)}</p>
              </div>
            </a>
          ))}
        </section>

        <section className="selected" aria-labelledby="selected">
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
        </section>
      </main>
      <Footer />
      <div className="follow" aria-hidden="true"><span />View Project</div>
      <div className="toast" role="status" />
      <MobileMenu />
      <ProjectPopup />
      <Behaviour />
    </>
  );
}
