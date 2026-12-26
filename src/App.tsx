import Introduction from "./components/Introduction";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Introduction />
      <main>
        <Projects />
        <Experience />
      </main>
      <Footer />
    </>
  );
}
