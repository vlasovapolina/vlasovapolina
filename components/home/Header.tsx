/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Cross, Pin } from "./icons";

export const Avatar = () => <span className="ava"><img src="/images/avatar-photo.png" alt="" /><img src="/images/avatar-illustration.png" alt="" /></span>;

export function Header() {
  return (
    <header className="top">
      <div className="wrap top-row">
        <Link className="me" href="/" scroll={false} data-home><Avatar /><span className="me-text"><b>Polina Vlasova</b> <i>UI/UX &amp; Graphic Designer</i></span></Link>
        <nav className="nav" aria-label="Main">
          <Link className="pill on" href="/" scroll={false} data-home>Home</Link>
          <a className="pill" href="#about" data-later="Страница About — следующий этап">About</a>
          <button className="pill dark" type="button" data-later="Дропдаун Contact me — следующий этап">Contact me <svg width="5" height="3" viewBox="0 0 5 3" aria-hidden="true"><path d="M0 0h5L2.5 3z" fill="currentColor" /></svg></button>
          <span className="status"><span />Open to work</span>
        </nav>
        <button className="burger" type="button" aria-haspopup="dialog"><svg width="12" height="9" viewBox="0 0 12 9" aria-hidden="true"><path d="M0 .5h12M0 4.5h12M0 8.5h12" stroke="currentColor" /></svg>Menu</button>
      </div>
    </header>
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
