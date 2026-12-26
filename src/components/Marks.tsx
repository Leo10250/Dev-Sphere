import { faGithub } from "@fortawesome/free-brands-svg-icons/faGithub";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons/faLinkedin";
import { faPlaystation } from "@fortawesome/free-brands-svg-icons/faPlaystation";

const brands = { github: faGithub, linkedin: faLinkedin, playstation: faPlaystation };

export function Brand({ name }: { name: keyof typeof brands }) {
  const [width, height, , , shapes] = brands[name].icon;
  return (
    <svg aria-hidden="true" className={name} viewBox={`0 0 ${width} ${height}`} fill="currentColor">
      {[shapes].flat().map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

export function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12 12 4M4 4h8v8" />
    </svg>
  );
}
