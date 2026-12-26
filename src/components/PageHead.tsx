import { homepage } from "../../package.json";
import { copy, paths, type Locale } from "../locale";

export default function PageHead({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const url = homepage + paths[locale];
  const english = locale === "en";

  return (
    <>
      <title>{text.title}</title>
      <meta name="description" content={text.description} />
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="en" href={homepage} />
      <link rel="alternate" hrefLang="zh-CN" href={homepage + paths["zh-CN"]} />
      <link rel="alternate" hrefLang="x-default" href={homepage} />
      <meta property="og:title" content={text.title} />
      <meta property="og:description" content={text.preview} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={english ? "en_US" : "zh_CN"} />
      <meta property="og:locale:alternate" content={english ? "zh_CN" : "en_US"} />
      <meta property="og:image" content={homepage + "leo.jpg"} />
      <meta property="og:image:alt" content={text.portrait} />
    </>
  );
}
