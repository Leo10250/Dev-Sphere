import { Brand, Icon } from "./Icons";
import NavBar from "./NavBar";
import { email, github, linkedin } from "../profile";

export default function HeroContainer() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <NavBar />
        <div className="intro">
          <h1>Leo Zhang</h1>
          <p className="role">
            Software Engineer at <strong><Brand name="playstation" /> PlayStation</strong>
          </p>
          <p className="location"><Icon name="location" /> San Francisco Bay Area</p>
          <div className="social">
            <a href={github}><Brand name="github" /> GitHub</a>
            <a href={linkedin}><Brand name="linkedin" /> LinkedIn</a>
            <a href={`mailto:${email}`}><Icon name="email" /> Email</a>
          </div>
        </div>
      </div>
    </header>
  );
}
