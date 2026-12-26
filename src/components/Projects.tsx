import { useLanguage } from "../locale";
import { github, projects } from "../profile";
import { Arrow } from "./Marks";

export default function Projects() {
  const { text, translate } = useLanguage();
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">{text.projects}</h2>
        <a href={`${github}?tab=repositories`}>{text.allProjects} <Arrow /></a>
      </div>
      <ul className="gallery" role="list">
        {projects.map(({ name, icon, artwork, caption, repo, api }) => (
          <li key={repo}>
            <a className="project" href={`${github}/${repo}`} aria-describedby={`caption-${repo}`}>
              <span className={artwork ? `app-icon ${artwork}` : "app-icon"}>
                <img alt="" width="112" height="112" src={`${import.meta.env.BASE_URL}projects/${icon}`} />
              </span>
              <span className="project-name">{translate(name)}</span>
            </a>
            <span className="caption">
              <span id={`caption-${repo}`}>{translate(caption)}</span>
              {api && <>&nbsp;·&nbsp;<a href={`${github}/${api}`} aria-label={`${translate(name)} API`}>API</a></>}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
