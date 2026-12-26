import { useEffect, useState } from "react";
import { useLanguage } from "../locale";

export default function ThemeSwitch() {
  const { text } = useLanguage();
  const [night, setNight] = useState(false);
  const label = night ? text.lightMode : text.darkMode;

  useEffect(() => {
    setNight(document.documentElement.dataset.theme === "night");
  }, []);

  function toggleTheme() {
    const theme = night ? "day" : "night";
    document.documentElement.dataset.theme = theme;
    setNight(!night);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The preference still applies to this page if storage is disabled.
    }
  }

  return (
    <button type="button" onClick={toggleTheme} aria-label={label} title={label}>
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        {night ? (
          <>
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5m0-15.6-1.5 1.5M5.7 18.3l-1.5 1.5" />
          </>
        ) : (
          <path d="M20.9 14.2A9.3 9.3 0 0 1 9.8 3.1 9.1 9.1 0 1 0 20.9 14.2Z" />
        )}
      </svg>
    </button>
  );
}
