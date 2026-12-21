import { Chevron, Corners, Cross } from "./icons";

/* Shell of the project popup; behaviour.ts fills it with the open project */
export default function ProjectPopup() {
  return (
    <dialog className="pop" aria-labelledby="pop-title" tabIndex={-1}>
      <div className="pop-bg" />
      <div className="pop-in">
        <div className="panel">
          <div className="head swap"><span className="kicker">Project</span><h2 id="pop-title" /></div>
          <div className="sheet">
            <div className="info swap"><p id="pop-text" /><ul className="tags" id="pop-tags" /></div>
            <div className="turn">
              <button className="round soft" type="button" id="prev-project" aria-label="Previous project"><Chevron left /></button>
              <button className="next" type="button" id="next-project"><span>Next project</span><span className="round soft"><Chevron /></span></button>
            </div>
          </div>
        </div>
        <div className="stage" id="stage">
          <button className="arrow left" type="button" aria-label="Previous image"><Chevron left /></button>
          <button className="arrow right" type="button" aria-label="Next image"><Chevron /></button>
        </div>
        <div className="rail"><div className="thumbs" id="thumbs" /></div>
      </div>
      <button className="round close" type="button" aria-label="Close project"><Cross /></button>
      <div className="full" id="full" hidden>
        <button className="round shrink" type="button" aria-label="Exit full screen"><Corners /></button>
      </div>
    </dialog>
  );
}
