#!/usr/bin/env node
// ga-admin: the admin command line of Great Academy. `ga-admin help` lists the commands.
import { spawn } from "node:child_process";
import { homedir } from "node:os";
import { setTimeout as sleep } from "node:timers/promises";

import { run } from "./cli.ts";

/** openBrowser opens a URL with the platform's opener, detached and silent. */
function openBrowser(url: string): void {
  const [cmd, args] =
    process.platform === "darwin"
      ? ["open", [url]]
      : process.platform === "win32"
        ? ["cmd", ["/c", "start", '""', url]]
        : ["xdg-open", [url]];
  const child = spawn(cmd, args, { detached: true, stdio: "ignore" });
  child.on("error", () => {});
  child.unref();
}

process.exitCode = await run(process.argv.slice(2), {
  fetch: globalThis.fetch,
  now: Date.now,
  sleep: (ms) => sleep(ms),
  env: process.env,
  home: homedir(),
  cwd: process.cwd(),
  stdout: (text) => process.stdout.write(`${text}\n`),
  stderr: (text) => process.stderr.write(`${text}\n`),
  openBrowser,
});
