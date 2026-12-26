import { useEffect, useState } from "react";
import { useLanguage } from "../locale";
import { email } from "../profile";

export default function Email() {
  const { text } = useLanguage();
  const [result, setResult] = useState<"copied" | "copyFailed" | null>(null);

  useEffect(() => {
    if (!result) return;
    const timer = window.setTimeout(() => setResult(null), 2400);
    return () => window.clearTimeout(timer);
  }, [result]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setResult("copied");
    } catch {
      setResult("copyFailed");
    }
  }

  return (
    <div className="email">
      <a href={`mailto:${email}`}>{email}</a>
      <button type="button" onClick={copyEmail} aria-label={text.copyEmail} title={text.copyEmail}>
        <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
          <path d={result === "copied" ? "m4 12 5 5L20 6" : "M9 9h12v12H9zM15 5V3H3v12h2"} />
        </svg>
      </button>
      <span role="status">{result && text[result]}</span>
    </div>
  );
}
