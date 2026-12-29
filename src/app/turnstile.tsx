"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

const SITE_KEY = "0x4AAAAAAG9vYiq2sElj5SHU";

type TurnstileClient = {
  render: (
    element: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme: "dark" | "light";
      language: "en" | "es";
      size: "compact" | "flexible";
    }
  ) => string;
  remove: (widgetId: string) => void;
};

export function Turnstile({
  locale = "en",
  theme = "dark",
}: {
  locale?: "en" | "es";
  theme?: "dark" | "light";
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const turnstile = (
      window as Window & { turnstile?: TurnstileClient }
    ).turnstile;

    if (!ready || !turnstile || !containerRef.current) {
      return;
    }

    const widgetId = turnstile.render(containerRef.current, {
      sitekey: SITE_KEY,
      action: "contact",
      theme,
      language: locale,
      size: containerRef.current.clientWidth < 300 ? "compact" : "flexible",
    });

    return () => {
      turnstile.remove(widgetId);
    };
  }, [ready, locale, theme]);

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setReady(true)}
      />
      <div ref={containerRef} className="contact-verification" />
    </>
  );
}
