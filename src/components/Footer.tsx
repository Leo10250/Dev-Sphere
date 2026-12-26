import { useEffect, useState } from "react";
import { email } from "../profile";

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
    <footer id="contact">
      <div className="email">
        <a href={`mailto:${email}`}>{email}</a>
        <button type="button" onClick={copyEmail} aria-label="Copy email address">
          <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
            <path d={message === "Copied" ? "m4 12 5 5L20 6" : "M9 9h12v12H9zM15 5V3H3v12h2"} />
          </svg>
        </button>
        <span role="status">{message}</span>
      </div>
      <a href="#top">Back to top</a>
    </footer>
  );
}
