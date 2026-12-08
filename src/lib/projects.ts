import { getCollection, type CollectionEntry } from "astro:content";
import { withBase } from "@cloudflare/nimbus-docs/runtime";

export type ProjectEntry = CollectionEntry<"docs"> & {
  data: { project: NonNullable<CollectionEntry<"docs">["data"]["project"]> };
};

/**
 * Every page with `project` frontmatter, in sidebar order, then by title.
 * Adding a project is adding one Markdown file under src/content/docs/projects/.
 */
export async function getProjects(): Promise<ProjectEntry[]> {
  const entries = await getCollection(
    "docs",
    (entry) => entry.data.project !== undefined && entry.data.draft !== true,
  );
  const order = (entry: ProjectEntry) =>
    (entry.data.sidebar ? entry.data.sidebar.order : undefined) ?? Infinity;
  return (entries as ProjectEntry[]).sort(
    (a, b) => order(a) - order(b) || a.data.title.localeCompare(b.data.title),
  );
}

export function projectHref(entry: ProjectEntry): string {
  return withBase(`/${entry.id}/`, import.meta.env.BASE_URL);
}
