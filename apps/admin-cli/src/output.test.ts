import { create } from "@bufbuild/protobuf";
import { ContentReportSchema } from "@ga/proto/admin/v1/admin_pb";
import { describe, expect, it } from "vitest";

import { CliError, EXIT } from "./errors.ts";
import { isoTimes, plain, render, renderError, table } from "./output.ts";

describe("plain", () => {
  it("uses snake_case keys, keeps every field and prints times as ISO strings", () => {
    const r = create(ContentReportSchema, { id: "r1", courseId: "algebra-1", createdAt: 1_764_633_600_000n, reports: 2 });
    const out = plain(ContentReportSchema, r);
    expect(out).toMatchObject({ id: "r1", course_id: "algebra-1", created_at: "2025-12-02T00:00:00.000Z", resolved_at: null, reports: 2 });
    expect(out).toHaveProperty("note", "");
    expect(Object.keys(out).every((k) => k === k.toLowerCase())).toBe(true);
  });

  it("isoTimes converts nested time keys only", () => {
    expect(isoTimes({ a: [{ at: "0" }, { at: "1000", n: "1000" }] })).toEqual({
      a: [{ at: null }, { at: "1970-01-01T00:00:01.000Z", n: "1000" }],
    });
  });
});

describe("render", () => {
  it("prints lists as JSONL with a final next_cursor line only when there is more", () => {
    expect(render({ kind: "list", items: [{ a: 1 }, { a: 2 }], next: "c2" }, "json")).toBe('{"a":1}\n{"a":2}\n{"next_cursor":"c2"}');
    expect(render({ kind: "list", items: [{ a: 1 }], next: "" }, "json")).toBe('{"a":1}');
    expect(render({ kind: "list", items: [] }, "json")).toBe("");
  });

  it("prints objects as one JSON line", () => {
    expect(render({ kind: "object", value: { ok: true } }, "json")).toBe('{"ok":true}');
  });

  it("prints tables with aligned columns, cut cells and the next cursor", () => {
    const out = render(
      {
        kind: "list",
        items: [
          { id: "a", n: 1, x: "ignored" },
          { id: "bbbb", n: 22 },
        ],
        columns: ["id", "n"],
        next: "c",
      },
      "table",
    );
    expect(out).toBe("ID    N\na     1\nbbbb  22\nnext cursor: c");
    expect(table([{ t: "x".repeat(100) }]).split("\n")[1]).toHaveLength(60);
    expect(render({ kind: "object", value: { email: "a@x" } }, "table")).toBe("KEY    VALUE\nemail  a@x");
    expect(render({ kind: "list", items: [] }, "table")).toBe("(none)");
  });
});

describe("renderError", () => {
  it("is one JSON line with error, code and hint", () => {
    expect(JSON.parse(renderError(new CliError("no", "not_signed_in", EXIT.auth, "run ga-admin login")))).toEqual({
      error: "no",
      code: "not_signed_in",
      hint: "run ga-admin login",
    });
  });
});
