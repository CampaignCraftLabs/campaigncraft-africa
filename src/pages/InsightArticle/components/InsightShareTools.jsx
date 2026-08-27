import { Check, Copy, Printer } from "lucide-react";
import { useEffect, useState } from "react";
import "./InsightShareTools.css";

export default function InsightShareTools({ title }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;

    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="insight-share-tools" aria-label="Article tools">
      <p>Article tools</p>
      <div>
        <button type="button" onClick={copyLink} aria-label={`Copy link to ${title}`}>
          {copied ? <Check aria-hidden="true" size={17} /> : <Copy aria-hidden="true" size={17} />}
          <span>{copied ? "Link copied" : "Copy link"}</span>
        </button>
        <button type="button" onClick={() => window.print()}>
          <Printer aria-hidden="true" size={17} />
          <span>Print article</span>
        </button>
      </div>
      <span className="visually-hidden" aria-live="polite">
        {copied ? "Article link copied to clipboard." : ""}
      </span>
    </div>
  );
}
