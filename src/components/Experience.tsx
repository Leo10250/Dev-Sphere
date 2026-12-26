import { background } from "../profile";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Work &amp; education</h2>
      <ul className="history" role="list">
        {background.map(({ name, logo, roles }) => (
          <li key={name}>
            <img className="organization-logo" src={`${import.meta.env.BASE_URL}organizations/${logo}`} width="36" height="36" alt="" />
            <h3>{name}</h3>
            <div>
              {roles.map(({ title, dates, years }) => (
                <p key={dates}>
                  <span>{title}</span>
                  <span className="dates">
                    <span className="full-date">{dates}</span>
                    <span className="years" title={dates}>{years}</span>
                  </span>
                </p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
