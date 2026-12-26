import { github, projects } from "../profile";
import { Icon } from "./Icons";

export default function ProjectOverview() {
  return (
    <section id="projects" aria-labelledby="project-title">
      <div className="section-heading">
        <h2 id="project-title">Selected projects</h2>
        <a href={`${github}?tab=repositories`}>
          All on GitHub <Icon name="arrow" />
        </a>
      </div>
      <ul>
        {projects.map((project) => (
          <li key={project.repo} className="project">
            <span className={`sprite ${project.image}`} aria-hidden="true" />
            <div>
              <h3>
                <a href={`${github}/${project.repo}`}>
                  {project.name} <Icon name="arrow" />
                </a>
              </h3>
              <p>{project.description}</p>
              {project.backend && (
                <a className="backend" href={`${github}/${project.backend}`}>
                  API repository <Icon name="arrow" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
