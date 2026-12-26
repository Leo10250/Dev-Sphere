import HeroContainer from "./components/HeroContainer";
import Experience from "./components/Experience";
import ProjectOverview from "./components/ProjectOverview";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <a className="skip" href="#experience">Skip to experience</a>
      <HeroContainer />
      <main className="wrap">
        <Experience />
        <ProjectOverview />
      </main>
      <Footer />
    </>
  );
}
