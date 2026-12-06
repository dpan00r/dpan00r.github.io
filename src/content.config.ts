import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Content lives in src/content/.
 *
 *   src/content/profile.md     name, role, bio, socials, nav
 *   src/content/builds.md      all projects (title, description, link)
 *
 * Add a build by adding a block to builds.md. Delete one by removing
 * the block. The schemas below explain each field.
 */

const profile = defineCollection({
  loader: glob({ pattern: "profile.md", base: "./src/content" }),
  schema: z.object({
    /** browser tab title, also the name shown in view 01 */
    title: z.string(),
    description: z.string(),
    themeColor: z.string(),
    name: z.string(),
    role: z.string(),
    email: z.string(),
    /** the paragraph under "contact" */
    contactLead: z.string(),
    /** left rail, top to bottom; `id` must match a view in src/pages/index.astro */
    sections: z.array(z.object({ id: z.string(), label: z.string() })),
    socials: z.array(z.object({ label: z.string(), href: z.string() })),
  }),
});

const builds = defineCollection({
  loader: glob({ pattern: "builds.md", base: "./src/content" }),
  schema: z.object({
    /** every project, in one list inside builds.md */
    builds: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
        /** where the row links to */
        href: z.string(),
      }),
    ),
  }),
});

export const collections = { profile, builds };
