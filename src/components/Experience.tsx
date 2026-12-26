import { useLanguage } from "../locale";
import { background } from "../profile";

export default function Experience() {
  const { text, translate } = useLanguage();
  return (
    <section id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">{text.experience}</h2>
      <ul className="history" role="list">
        {background.map(({ name, logo, roles }) => (
          <li key={logo}>
            <img className="organization-logo" src={`${import.meta.env.BASE_URL}organizations/${logo}`} width="36" height="36" alt="" />
            <h3>{translate(name)}</h3>
            <div>
              {roles.map(({ title, dates, years }) => (
                <p key={dates.en}>
                  <span>{translate(title)}</span>
                  <span className="dates">
                    <span className="full-date">{translate(dates)}</span>
                    <span className="years" title={translate(dates)}>{translate(years)}</span>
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
