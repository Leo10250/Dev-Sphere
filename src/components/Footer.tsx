import { useEffect, useState } from "react";
import { email, github, linkedin } from "../profile";
import { Icon } from "./Icons";

export default function Footer() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(""), 2800);
    return () => window.clearTimeout(timer);
  }, [message]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied");
    } catch {
      setMessage("Select the address to copy it.");
    }
  }

  return (
    <footer className="wrap" id="contact">
      <h2>Contact</h2>
      <div className="contact-links">
        <div className="email">
          <a href={`mailto:${email}`}>{email}</a>
          <button type="button" onClick={copyEmail} aria-label="Copy email address">
            <Icon name={message === "Copied" ? "check" : "copy"} />
          </button>
          <span role="status">{message}</span>
        </div>
        <a href={linkedin}>LinkedIn <Icon name="arrow" /></a>
        <a href={github}>GitHub <Icon name="arrow" /></a>
      </div>
      <div className="signature">
        <small>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> Wanquan (Leo) Zhang</small>
        <a href="#top">Back to top <Icon name="up" /></a>
      </div>
    </footer>
  );
}
