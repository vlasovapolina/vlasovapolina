import { Avatar } from "./Header";
import { Pin } from "./icons";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-main">
          <div className="foot-me"><Avatar /><p><b>Polina Vlasova</b><br /><i>UI/UX &amp; Graphic designer</i></p></div>
          <ul className="foot-contact">
            <li><i>Contact me</i></li>
            <li><a href="mailto:vlasovaapolina@gmail.com">vlasovaapolina@gmail.com</a></li>
            <li><a href="#telegram" data-later="Ссылку на Telegram добавим позже">Telegram</a></li>
          </ul>
          <ul className="foot-links">
            <li><a href="#cv" data-later="Файл CV добавим позже">Open CV</a></li>
            <li><a href="#instagram" data-later="Ссылку на Instagram добавим позже">Instagram</a></li>
            <li><a href="#linkedin" data-later="Ссылку на LinkedIn добавим позже">LinkedIn</a></li>
          </ul>
        </div>
        <div className="foot-end"><span>©2026<em />vlasovapolina.com</span><span className="city"><Pin />Warsaw, Poland</span></div>
      </div>
    </footer>
  );
}
