import { describe, expect, it } from "vitest";

import { chinese } from "../index.ts";

describe("book topics", () => {
  it("names who wrote a book, and no one for tales handed down", () => {
    const intro = (id: string) => chinese.topics.find((t) => t.id === id)?.intro;
    expect(intro("book-andersen")?.["zh-CN"]).toMatch(/^安徒生的《安徒生童话》要读纸质书/u);
    expect(intro("book-chinese-myths")?.["zh-CN"]).toMatch(/^《中国古代神话》要读纸质书/u);
    expect(intro("book-chinese-myths")?.en).toMatch(/^[^,]+ is read in print/u);
  });
});
