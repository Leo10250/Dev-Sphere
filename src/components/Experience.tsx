import { experience, resume } from "../profile";

type Job = (typeof experience)[number];

function Position({ job }: { job: Job }) {
  const heading = (
    <>
      <span className="dates">
        <span>{job.dates}</span>
        <span>{job.location}</span>
      </span>
      <span className="job">
        <strong>{job.company}</strong>
        <span>{job.role}</span>
      </span>
    </>
  );

  if (!("details" in job)) return <div className="position">{heading}</div>;

  return (
    <details>
      <summary className="position">
        {heading}
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </summary>
      <div className="details">
        {job.details.map((detail) => (
          <div key={detail.text}>
            {"title" in detail && <h3>{detail.title}</h3>}
            <p>{detail.text}</p>
          </div>
        ))}
      </div>
    </details>
  );
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Work</h2>
      <ul>
        {experience.map((job) => (
          <li key={job.dates}><Position job={job} /></li>
        ))}
      </ul>
      <a className="more" href={resume} target="_blank" rel="noreferrer">
        Full résumé (PDF)
      </a>
    </section>
  );
}
