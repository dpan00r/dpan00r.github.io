import { getEntry } from "astro:content";

/** The single profile doc: src/content/profile.md */
export async function getProfile() {
  const profile = await getEntry("profile", "profile");
  if (!profile) throw new Error("missing src/content/profile.md");
  return profile;
}
