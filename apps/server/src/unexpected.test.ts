import { describe, expect, it } from "vitest";

import { causeOf } from "./unexpected.ts";

describe("causeOf", () => {
  it("gives the innermost cause, without a query's values", () => {
    const pg = new Error('column "disputed_at" does not exist');
    const query = new Error('Failed query: select "id" from "payment" where "payer_id" = $1\nparams: someone@example.test', { cause: pg });
    expect(causeOf(query)).toBe('column "disputed_at" does not exist');
  });

  it("drops the values of a query that is the innermost error", () => {
    expect(causeOf(new Error("Failed query: select 1 where x = $1\nparams: secret"))).toBe("Failed query: select 1 where x = $1");
  });

  it("names what is not an error", () => {
    expect(causeOf("boom")).toBe("boom");
  });
});
