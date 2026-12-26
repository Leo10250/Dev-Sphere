import { github, linkedin, resume } from "../profile";
import { Arrow, Brand } from "./Marks";
import Email from "./Email";
import ThemeSwitch from "./ThemeSwitch";

export default function Introduction() {
  return (
    <header>
      <div className="portrait">
        <img src={`${import.meta.env.BASE_URL}leo.jpg`} alt="Leo Zhang by the coast" width="600" height="600" />
      </div>
      <h1>Leo Zhang</h1>
      <p className="role">
        Software Engineer at <strong><Brand name="playstation" />PlayStation</strong>
      </p>
      <p className="location">San Francisco Bay Area</p>
      <div className="connect" id="contact">
        <Email />
        <div className="actions">
          <nav aria-label="Profiles and résumé">
            <a href={resume} className="resume" target="_blank" rel="noreferrer"
              aria-label="Résumé (PDF, opens in a new tab)">
              Résumé <Arrow />
            </a>
            <a href={github} aria-label="GitHub" title="GitHub"><Brand name="github" /></a>
            <a href={linkedin} aria-label="LinkedIn" title="LinkedIn"><Brand name="linkedin" /></a>
          </nav>
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
}
