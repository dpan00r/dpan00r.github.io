import { getEntry } from "astro:content";

/** The single build list: src/content/builds.md */
export async function getBuilds() {
  const builds = await getEntry("builds", "builds");
  if (!builds) throw new Error("missing src/content/builds.md");
  return builds.data.builds;
}
