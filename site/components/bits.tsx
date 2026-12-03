"use client";

import { useEffect, useState } from "react";

const seoul = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Seoul",
  hour: "2-digit",
  minute: "2-digit",
});

export function Clock() {
  const [now, setNow] = useState("--:--");
  useEffect(() => {
    const tick = () => setNow(seoul.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return <time>{now}</time>;
}

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () =>
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  return (
    <button type="button" onClick={copy} className="btn" aria-live="polite">
      {copied ? "Copied" : "Copy address"}
    </button>
  );
}
