import { type ReactNode, useEffect, useRef, useState } from "react";

import { useI18n } from "../lib/i18n.tsx";
import { ErrorNote } from "./ui.tsx";

/** TURNSTILE_SITE_KEY is the public key of the Cloudflare Turnstile widget "greatacademy sign-in", which works on greatacademy.dev only. */
export const TURNSTILE_SITE_KEY = "0x4AAAAAAGfYki6nkoYJ3jp_";

/** checked tells whether the page is the site's, whose account service asks for Turnstile; a development server does not. */
const checked = () => typeof window !== "undefined" && window.location.hostname === "greatacademy.dev";

interface TurnstileApi {
  render(element: HTMLElement, options: Record<string, unknown>): string;
  reset(id: string): void;
  remove(id: string): void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let loading: Promise<TurnstileApi> | undefined;

/** loadTurnstile loads Cloudflare's script once, for widgets rendered by hand. */
function loadTurnstile(): Promise<TurnstileApi> {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("turnstile")));
    script.onerror = () => {
      loading = undefined;
      script.remove();
      reject(new Error("turnstile"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

const theme = () => {
  const set = document.documentElement.getAttribute("data-theme");
  if (set === "light" || set === "dark") return set;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

/** Turnstile is the check a form shows before sign-in, sign-up or a password reset, and what it hands the request. */
export interface Turnstile {
  /** box is where the widget shows, with a note when it cannot load. */
  readonly box: ReactNode;
  /** ready tells whether a request may go: the widget has answered, or there is no widget. */
  readonly ready: boolean;
  /** token is the widget's answer, once it has one; each is good for one request. */
  readonly token: string | undefined;
  /** headers carry the token to the account service. */
  readonly headers: Record<string, string>;
  /** reset asks the widget for a new token, after a request used the last one. */
  readonly reset: () => void;
}

/**
 * useTurnstile renders a Cloudflare Turnstile widget, which the account service asks a token of on sign-in, sign-up and
 * password reset (docs/architecture.md §6). Most visitors pass it without doing anything. In development there is no
 * widget and no token.
 */
export function useTurnstile(): Turnstile {
  const { m, locale } = useI18n();
  const element = useRef<HTMLDivElement>(null);
  const widget = useRef<string>(undefined);
  const [token, setToken] = useState<string>();
  const [failed, setFailed] = useState(false);
  const [needed, setNeeded] = useState(false);

  useEffect(() => {
    if (!checked()) return;
    setNeeded(true);
    let gone = false;
    setToken(undefined);
    setFailed(false);
    loadTurnstile().then(
      (api) => {
        if (gone || !element.current) return;
        widget.current = api.render(element.current, {
          sitekey: TURNSTILE_SITE_KEY,
          language: locale === "zh-CN" ? "zh-cn" : "en",
          theme: theme(),
          size: "flexible",
          callback: (answer: string) => {
            setFailed(false);
            setToken(answer);
          },
          "expired-callback": () => setToken(undefined),
          "error-callback": () => {
            setToken(undefined);
            setFailed(true);
          },
        });
      },
      () => !gone && setFailed(true),
    );
    return () => {
      gone = true;
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = undefined;
    };
  }, [locale]);

  const reset = () => {
    setToken(undefined);
    if (widget.current) window.turnstile?.reset(widget.current);
  };
  const box = (
    <div>
      <div ref={element} />
      {failed && <ErrorNote message={m.checkFailed} />}
    </div>
  );
  return { box, ready: !needed || token !== undefined, token, headers: token ? { "x-captcha-response": token } : {}, reset };
}
