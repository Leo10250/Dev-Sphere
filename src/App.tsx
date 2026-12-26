import Introduction from "./components/Introduction";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import { LocaleContext, type Locale } from "./locale";

export default function App({ locale }: { locale: Locale }) {
  return (
    <LocaleContext.Provider value={locale}>
      <Introduction />
      <main>
        <Projects />
        <Experience />
      </main>
    </LocaleContext.Provider>
  );
}
