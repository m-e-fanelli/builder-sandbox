export type Note = {
  project: string;
  section: string;
  content: string;
};

const HEADER = ["project", "section", "content"];

// Characters that make spreadsheet apps treat a cell as a formula (OWASP CSV injection guidance).
const FORMULA_START = /^[=+\-@\t\r]/;

// Characters that force a value to be wrapped in double quotes.
const NEEDS_QUOTES = /[",\r\n]/;

function toCell(value: string): string {
  const safe = FORMULA_START.test(value) ? `'${value}` : value;
  return NEEDS_QUOTES.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

function toRow(values: string[]): string {
  return values.map(toCell).join(",") + "\n";
}

export function notesToCsv(notes: Note[]): string {
  return toRow(HEADER) + notes.map((note) => toRow([note.project, note.section, note.content])).join("");
}
