import { useEffect, useState } from "react";
import { Icon, SkyIcon } from "./Icons";

export default function NavBar() {
  const [night, setNight] = useState(false);

  useEffect(() => {
    setNight(document.documentElement.dataset.theme === "night");
  }, []);

  function toggleTheme() {
    const theme = night ? "day" : "night";
    setNight(!night);
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Keep the toggle usable even if this preference cannot be saved.
    }
  }

  return (
    <nav className="navigation" aria-label="Main">
      <a href="#top" aria-label="Leo Zhang home" className="monogram">
        <svg viewBox="0 0 32 16" aria-hidden="true" fill="currentColor">
          <path d="M0 0h5v12h8v4H0zM15 0h17v5h-3v3h-4v3h-3v1h10v4H15v-5h3V8h4V5h3V4H15z" />
        </svg>
      </a>
      <a href="#experience">Experience</a>
      <a href="#projects">Projects</a>
      <a className="resume" href={`${import.meta.env.BASE_URL}Wanquan-Zhang-Resume.pdf`}
        target="_blank" rel="noreferrer" aria-label="Résumé (PDF, opens in a new tab)">
        Résumé <Icon name="arrow" />
      </a>
      <button className="theme-toggle" onClick={toggleTheme} type="button"
        aria-label={night ? "Switch to day mode" : "Switch to night mode"}>
        <SkyIcon night={night} />
      </button>
    </nav>
  );
}
