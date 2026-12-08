import { defineCollection } from "astro:content";
// `z` re-exported from `astro:content` is deprecated; import it from
// `astro/zod` (the pattern nimbus-docs' own schema helpers document).
import { z } from "astro/zod";
import { docsCollection, partialsCollection } from "@cloudflare/nimbus-docs/content";

export const collections = {
  docs: defineCollection(
    docsCollection({
      schemaFields: {
        // Nimbus docs are agent-friendly by default. Set `audience: human`
        // to flag a page that's written primarily for human readers.
        audience: z.literal("human").optional(),
        // Set on project pages (src/content/docs/projects/<name>.md). The home
        // page cards and the facts box at the top of each project page read it.
        project: z
          .object({
            /** One line: what the project is. */
            pitch: z.string(),
            /** Where it is today, in a few words. */
            status: z.string(),
            /** The project's own licence, as an SPDX id. */
            license: z.string(),
            /** What it runs on. */
            runsOn: z.string(),
            /** The source repository. */
            repo: z.string().url(),
          })
          .optional(),
      },
    }),
  ),
  partials: defineCollection(partialsCollection()),
};
