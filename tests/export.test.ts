import { describe, expect, it } from "vitest";
import { notesToCsv } from "../lib/export";

const HEADER = "project,section,content\n";

describe("notesToCsv", () => {
  it("a normal note", () => {
    expect(
      notesToCsv([{ project: "builder-sandbox", section: "Stack", content: "To be decided soon." }]),
    ).toBe(HEADER + "builder-sandbox,Stack,To be decided soon.\n");
  });

  it("an empty list is just the header", () => {
    expect(notesToCsv([])).toBe(HEADER);
  });

  it("a note with a comma is quoted", () => {
    expect(
      notesToCsv([{ project: "builder-sandbox", section: "Stack", content: "Node, TypeScript" }]),
    ).toBe(HEADER + 'builder-sandbox,Stack,"Node, TypeScript"\n');
  });

  it("a double quote is doubled", () => {
    expect(
      notesToCsv([{ project: "builder-sandbox", section: "Stack", content: 'Use "pnpm"' }]),
    ).toBe(HEADER + 'builder-sandbox,Stack,"Use ""pnpm"""\n');
  });

  it("a leading = is made harmless", () => {
    expect(
      notesToCsv([{ project: "builder-sandbox", section: "Stack", content: "=SUM(A1:A2)" }]),
    ).toBe(HEADER + "builder-sandbox,Stack,'=SUM(A1:A2)\n");
  });
});
