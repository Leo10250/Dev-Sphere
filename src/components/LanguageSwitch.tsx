import { copy, paths, useLanguage } from "../locale";

export default function LanguageSwitch() {
  const { locale } = useLanguage();
  const target = locale === "en" ? "zh-CN" : "en";
  const { language, switchLabel } = copy[target];

  function rememberLanguage() {
    try {
      localStorage.setItem("dev-sphere.locale", target);
    } catch {
      // The link still works when preferences can't be saved.
    }
  }

  return (
    <a className="language" href={import.meta.env.BASE_URL + paths[target]}
      lang={target} hrefLang={target} aria-label={switchLabel} title={switchLabel}
      onClick={rememberLanguage}>
      {language}
    </a>
  );
}
