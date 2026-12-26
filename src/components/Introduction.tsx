import { email, github, linkedin, resume } from "../profile";
import ThemeSwitch from "./ThemeSwitch";

export default function Introduction() {
  return (
    <header>
      <div className="identity">
        <div className="portrait">
          <img
            src={`${import.meta.env.BASE_URL}leo.jpg`}
            alt="Leo Zhang by the coast"
            width="84"
            height="84"
          />
        </div>
        <div>
          <h1>Leo Zhang</h1>
          <p>San Francisco Bay Area</p>
        </div>
        <ThemeSwitch />
      </div>
      <p className="intro">
        I’m a software engineer at <strong>PlayStation</strong>. I studied math and computer
        science at UC&nbsp;San&nbsp;Diego, then spent nearly three years at Discover in Chicago.
      </p>
      <nav aria-label="Contact and profiles">
        <a href={`mailto:${email}`}>Email</a>
        <a href={github}>GitHub</a>
        <a href={linkedin}>LinkedIn</a>
        <a href={resume} target="_blank" rel="noreferrer" aria-label="Résumé (PDF, opens in a new tab)">
          Résumé
        </a>
      </nav>
      <div className="bay" aria-hidden="true" />
    </header>
  );
}
