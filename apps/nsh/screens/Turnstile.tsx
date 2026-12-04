import { computed, type JSX, signal, View, WebView } from "nsh";

import { language, m } from "../lib/i18n.ts";
import { SITE_URL } from "../lib/rpc.ts";
import { colors, ErrorNote, isDark } from "../lib/ui.tsx";

/** TURNSTILE_SITE_KEY is the public key of the Cloudflare Turnstile widget "greatacademy sign-in", which works on greatacademy.dev only. */
const TURNSTILE_SITE_KEY = "0x4AAAAAAGfYki6nkoYJ3jp_";

/** checked tells whether the app talks to the site, whose account service asks for Turnstile; a development server does not. */
const checked = new URL(SITE_URL).hostname === "greatacademy.dev";

/** Turnstile is the check a form shows before sign-in, sign-up or a password reset, and the token it gives. */
export interface Turnstile {
  /** ready tells whether a request may go: the widget has answered, or there is no widget. */
  readonly ready: () => boolean;
  /** token is the widget's answer, empty until it has one or without a widget; each is good for one request. */
  readonly token: () => string;
  /** reset asks the widget for a new token, after a request used the last one. */
  readonly reset: () => void;
  /** Box is where the widget shows, with a note when it cannot load. */
  readonly Box: () => JSX.Element;
}

/**
 * createTurnstile runs Cloudflare Turnstile in a web view on the site's own origin, which the widget accepts as the
 * site, and hands its token to the account service, as the web does (docs/architecture.md §6). Against a development
 * server, as in tests, there is no widget and no token.
 */
export function createTurnstile(): Turnstile {
  const token = signal("");
  const failed = signal(false);
  const round = signal(0);
  const html = computed(() => {
    const options = {
      sitekey: TURNSTILE_SITE_KEY,
      language: language() === "zh-CN" ? "zh-cn" : "en",
      theme: isDark() ? "dark" : "light",
      size: "flexible",
    };
    return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>html,body{margin:0;padding:0;background:transparent;color:${colors().ink}}</style>
<script>function post(m){if(window.nsh)window.nsh.postMessage(JSON.stringify(m))}</script>
<script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" onerror="post({failed:true})"></script>
</head><body><div id="t"></div><script>
var options=${JSON.stringify(options)};
options.callback=function(t){post({token:t})};
options["expired-callback"]=function(){post({token:""})};
options["error-callback"]=function(){post({token:"",failed:true})};
function start(){if(!window.turnstile)return post({failed:true});turnstile.render("#t",options)}
if(document.readyState==="complete")start();else addEventListener("load",start);
// round ${round()}
</script></body></html>`;
  });

  if (!checked) return { ready: () => true, token: () => "", reset: () => {}, Box: () => <View /> };
  return {
    ready: () => token() !== "",
    token: () => token(),
    reset: () => {
      token.set("");
      round.set(round() + 1);
    },
    Box: () => (
      <View style={{ gap: 6 }}>
        <WebView
          html={html()}
          baseUrl={`${SITE_URL}/`}
          scrollable={false}
          style={{ backgroundColor: "transparent", height: 72 }}
          onError={() => failed.set(true)}
          onMessage={({ data }) => {
            const message = JSON.parse(data) as { token?: string; failed?: boolean };
            if (message.token !== undefined) token.set(message.token);
            failed.set(message.failed === true);
          }}
        />
        <If when={failed()}>
          <ErrorNote message={m().checkFailed} />
        </If>
      </View>
    ),
  };
}
