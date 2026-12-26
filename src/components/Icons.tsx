import { faGithub } from "@fortawesome/free-brands-svg-icons/faGithub";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons/faLinkedin";
import { faPlaystation } from "@fortawesome/free-brands-svg-icons/faPlaystation";

const brands = { github: faGithub, linkedin: faLinkedin, playstation: faPlaystation };

export function Brand({ name }: { name: keyof typeof brands }) {
  const [width, height, , , shapes] = brands[name].icon;
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`} fill="currentColor">
      {[shapes].flat().map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

const paths = {
  arrow: "M5 19 19 5M6 5h13v13",
  up: "M12 21V3m-8 8 8-8 8 8",
  email: "M4 4.5h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2ZM3 6l9 7 9-7",
  location: "M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  copy: "M9 9h12v12H9zM15 5V3H3v12h2",
  check: "m4 12 5 5L20 6",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

export function SkyIcon({ night }: { night: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      {night ? (
        <path fillRule="evenodd" d="M11 0h2v4h-2zM11 20h2v4h-2zM0 11h4v2H0zM20 11h4v2h-4zM3 3h2v2h2v2H5V5H3zM21 3h-2v2h-2v2h2V5h2zM3 21h2v-2h2v-2H5v2H3zM21 21h-2v-2h-2v-2h2v2h2zM9 6h6v1.5h2V10h1v4h-1v2.5h-2V18H9v-1.5H7V14H6v-4h1V7.5h2zM10 8v1H9v1H8v4h1v1h1v1h4v-1h1v-1h1v-4h-1V9h-1V8z" />
      ) : (
        <path fillRule="evenodd" d="M8 2h5v2h-2v5h2v2h2v2h5v-2h2v5h-2v3h-3v2h-2v1H8v-1H6v-2H4v-2H2V8h2V6h2V4h2zM8 6v2H6v2H4v6h2v2h2v2h7v-1h2v-2h2v-2h-5v-2h-2v-2h-2V9H9V5H8zM18 1h2v2h2v2h-2v2h-2V5h-2V3h2z" />
      )}
    </svg>
  );
}
