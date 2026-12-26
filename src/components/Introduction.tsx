import { useLanguage } from "../locale";
import { github, linkedin, resume } from "../profile";
import { Arrow, Brand } from "./Marks";
import Email from "./Email";
import LanguageSwitch from "./LanguageSwitch";
import ThemeSwitch from "./ThemeSwitch";

export default function Introduction() {
  const { locale, text } = useLanguage();
  const company = <strong><Brand name="playstation" />PlayStation</strong>;

  return (
    <header>
      <div className="portrait">
        <img src={`${import.meta.env.BASE_URL}leo.jpg`} alt={text.portrait} width="600" height="600" />
      </div>
      <h1>Leo Zhang</h1>
      <p className="role">
        {locale === "en" ? <>{text.role} at {company}</> : <>{company} {text.role}</>}
      </p>
      <p className="location">{text.location}</p>
      <div className="connect" id="contact">
        <Email />
        <div className="actions">
          <nav aria-label={text.contact}>
            <a href={resume} hrefLang="en" className="resume" target="_blank" rel="noreferrer"
              aria-label={text.resumeLabel}>
              {text.resume} <Arrow />
            </a>
            <a href={github} aria-label="GitHub" title="GitHub"><Brand name="github" /></a>
            <a href={linkedin} aria-label="LinkedIn" title="LinkedIn"><Brand name="linkedin" /></a>
          </nav>
          <div className="preferences">
            <LanguageSwitch />
            <ThemeSwitch />
          </div>
        </div>
      </div>
    </header>
  );
}
