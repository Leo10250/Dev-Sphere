import { github, projects } from "../profile";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Side projects</h2>
      <ul>
        <li>
          My Android app <a href={projects.remilo}>Remilo</a> can remind you on the last Friday
          of every month, even when you’re offline and the app is closed.
        </li>
        <li>
          I’m making a game in Godot called <a href={projects.jarGarden}>Jar Garden</a>.
          You start with five little plants that look like dumplings. They grow while you’re away.
        </li>
        <li>
          I made <a href={projects.translation}>Document Translation</a> to turn Japanese light
          novels into Chinese EPUBs. It checks each translated passage against the original page.
        </li>
        <li>
          In <a href={projects.patientSync}>Patient Sync System</a>, I used mock records to test
          how to retry a failed transfer without saving the same record twice.
        </li>
        <li>
          Draw a zone on a live video feed in <a href={projects.zoneSight}>ZoneSight</a>.
          Its <a href={projects.zoneSightApi}>Python backend</a> tracks how many people are
          in that area and how long they stay.
        </li>
      </ul>
      <a className="more" href={`${github}?tab=repositories`}>More on GitHub</a>
    </section>
  );
}
