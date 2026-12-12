"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
export const HAS_BOT_CHECK = Boolean(SITE_KEY);

type Api = {
  render: (
    el: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => string;
  remove: (id: string) => void;
};

declare global {
  interface Window {
    turnstile?: Api;
  }
}

/** Cloudflare Turnstile bot check. Renders nothing when no site key is set.
 * A token is single-use: change `resetKey` after each request to get a new one. */
export default function Turnstile({
  onToken,
  resetKey,
}: {
  onToken: (token: string) => void;
  resetKey: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const callback = useRef(onToken);
  useEffect(() => {
    callback.current = onToken;
  });

  useEffect(() => {
    if (!SITE_KEY) return;
    callback.current("");
    let id: string | undefined;
    let timer: number | undefined;
    const mount = () => {
      if (!window.turnstile || !box.current) {
        timer = window.setTimeout(mount, 200);
        return;
      }
      id = window.turnstile.render(box.current, {
        sitekey: SITE_KEY,
        callback: (token) => callback.current(token),
        "expired-callback": () => callback.current(""),
        "error-callback": () => callback.current(""),
      });
    };
    mount();
    return () => {
      window.clearTimeout(timer);
      if (id) window.turnstile?.remove(id);
    };
  }, [resetKey]);

  if (!SITE_KEY) return null;
  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="lazyOnload"
      />
      <div ref={box} />
    </>
  );
}
