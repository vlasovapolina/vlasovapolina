/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Cross, Pin } from "./icons";

export const Avatar = () => <span className="ava"><img src="/images/avatar-photo-2026.png" alt="" /><img src="/images/avatar-illustration.png" alt="" /></span>;

const Arrow = () => (
  <svg width="9" height="8" viewBox="0 0 9 8" aria-hidden="true"><path d="M0 4h7.500M4.500 1l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
);

export function Header() {
  return (
    <header className="top">
      <div className="wrap top-row">
        <Link className="me" href="/" scroll={false} data-home><Avatar /><span className="me-text"><b>Polina Vlasova</b> <i>UI/UX &amp; Graphic Designer</i></span></Link>
        <div className="top-right">
          <nav className="nav" aria-label="Main">
            <Link className="pill on" href="/" scroll={false} data-home aria-current="page">Home</Link>
            <a className="pill" href="#about" data-later="Страница About — следующий этап">About</a>
          </nav>
          {/* one button: the label and the arrow both open the panel */}
          <button className="contact-btn" type="button" aria-haspopup="dialog" aria-controls="contact"><span>Contact me</span><span className="arrow-pill"><Arrow /></span></button>
        </div>
        <button className="burger" type="button" aria-haspopup="dialog"><svg width="12" height="9" viewBox="0 0 12 9" aria-hidden="true"><path d="M0 .5h12M0 4.5h12M0 8.5h12" stroke="currentColor" /></svg>Menu</button>
      </div>
    </header>
  );
}

/* Side panel with contacts, opened by "Contact me" */
export function ContactPanel() {
  return (
    <dialog className="contact" id="contact" aria-label="Contact">
      <div className="contact-shade" data-dismiss />
      <aside className="contact-panel">
        <div className="contact-top c-in">
          <span>Contact me</span>
          <button className="round x" type="button" data-dismiss aria-label="Close contacts"><Cross size={12} /></button>
        </div>
        <p className="contact-lead c-in">Got something in mind?</p>
        <p className="contact-lead c-in">You don&apos;t need<br />all the answers yet.<br />Let&apos;s talk.</p>
        <ul className="contact-list c-in">
          <li><i>Contact me</i></li>
          <li><a href="mailto:vlasovaapolina@gmail.com">vlasovaapolina@gmail.com</a></li>
          <li><a href="#telegram" data-later="Ссылку на Telegram добавим позже">Telegram</a></li>
        </ul>
        <ul className="contact-list contact-social c-in">
          <li><i>Social</i></li>
          <li><a href="#instagram" data-later="Ссылку на Instagram добавим позже">Instagram</a></li>
          <li><a href="#linkedin" data-later="Ссылку на LinkedIn добавим позже">LinkedIn</a></li>
        </ul>
      </aside>
    </dialog>
  );
}

export function MobileMenu() {
  return (
    <dialog className="menu" aria-label="Menu">
      <div className="menu-top">
        <Link className="me" href="/" scroll={false} data-home><span className="ava alt"><img src="/images/avatar-illustration.png" alt="" /></span><span className="me-text"><b>Polina Vlasova</b> <i>UI/UX &amp; Graphic Designer</i></span></Link>
        <button className="round" type="button" data-close aria-label="Close menu"><Cross size={14} /></button>
      </div>
      <div className="menu-body">
        <ul className="big">
          <li><a href="#works" data-goto="works">Works</a></li>
          <li><a href="#about" data-later="Страница About — следующий этап">About</a></li>
        </ul>
        <ul>
          <li><i>Contact me</i></li>
          <li><a href="mailto:vlasovaapolina@gmail.com">vlasovaapolina@gmail.com</a></li>
          <li><a href="#telegram" data-later="Ссылку на Telegram добавим позже">Telegram</a></li>
          <li><a href="#linkedin" data-later="Ссылку на LinkedIn добавим позже">LinkedIn</a></li>
        </ul>
        <ul>
          <li><a href="#cv" data-later="Файл CV добавим позже">Open CV</a></li>
          <li><a href="#instagram" data-later="Ссылку на Instagram добавим позже">Instagram</a></li>
        </ul>
      </div>
      <p className="city"><Pin />Warsaw, Poland</p>
    </dialog>
  );
}
