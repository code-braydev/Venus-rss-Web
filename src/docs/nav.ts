/** Docs structure: one entry per page. The order here is the reading order. */
export type DocGroup = "start" | "guides" | "reference" | "project";

export type DocPageId =
  | "intro"
  | "fetching"
  | "parsing"
  | "building"
  | "discovering"
  | "venus"
  | "security"
  | "errors"
  | "migration"
  | "changelog";

export const docPages: { id: DocPageId; group: DocGroup }[] = [
  { id: "intro", group: "start" },
  { id: "fetching", group: "start" },
  { id: "parsing", group: "guides" },
  { id: "building", group: "guides" },
  { id: "discovering", group: "guides" },
  { id: "venus", group: "guides" },
  { id: "security", group: "guides" },
  { id: "errors", group: "reference" },
  { id: "migration", group: "project" },
  { id: "changelog", group: "project" },
];

export const docGroups: DocGroup[] = ["start", "guides", "reference", "project"];

/** Site path of a docs page (without locale prefix): "intro" -> "/doc". */
export function docPath(id: DocPageId): string {
  return id === "intro" ? "/doc" : `/doc/${id}`;
}

/** Slugs that need a `[slug]` route (everything except the intro). */
export const docSlugs = docPages.filter((p) => p.id !== "intro").map((p) => p.id);
