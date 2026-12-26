import { experience } from "../profile";
import { Brand } from "./Icons";

type Job = (typeof experience)[number];

function CompanyLogo({ logo }: Pick<Job, "logo">) {
  return (
    <span className={`company-logo ${logo}`} aria-hidden="true">
      {logo === "playstation" && <Brand name="playstation" />}
      {logo === "discover" && <span>DISC<span className="disc" />VER</span>}
      {logo === "innovations" && "708"}
    </span>
  );
}

function Position({ job }: { job: Job }) {
  const heading = (
    <>
      <CompanyLogo logo={job.logo} />
      <span className="position">
        <span className="company-name">
          {job.company}
          {"details" in job && <span className="chevron" aria-hidden="true" />}
        </span>
        <span>{job.role}</span>
      </span>
      <span className="period">
        <span>{job.dates}</span>
        <span>{job.location}</span>
      </span>
    </>
  );

  if (!("details" in job)) return <div className="entry">{heading}</div>;

  return (
    <details>
      <summary className="entry">{heading}</summary>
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
    <>
      <section id="experience" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <ul>
          {experience.map((job) => (
            <li key={job.dates}><Position job={job} /></li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <div className="entry">
          <img className="company-logo" src={`${import.meta.env.BASE_URL}ucsd.png`} width="52" height="52" alt="" />
          <div className="position">
            <h3>University of California San Diego</h3>
            <p>B.S. in Mathematics–Computer Science</p>
          </div>
          <div className="period">
            <p>Sep 2019 – Jun 2023</p>
            <p>San Diego, CA</p>
          </div>
        </div>
      </section>
    </>
  );
}
