import Introduction from "./components/Introduction";
import Experience from "./components/Experience";
import Projects from "./components/Projects";

export default function App() {
  return (
    <>
      <Introduction />
      <main>
        <Projects />
        <Experience />
      </main>
    </>
  );
}
