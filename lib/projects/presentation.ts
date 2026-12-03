import type { ProjectEntry } from "./catalogue";
import type { SocialPresentation } from "./types";

// Empty catalogue slots demonstrate the editable Figma compositions without
// creating client records or attributing work that has not been supplied.
const socialPreviews: SocialPresentation[] = ["posts-stories", "posts", "stories", "posts-stories-reels", "reels", "posts-stories"];

export function entryPresentation(entry: ProjectEntry) {
  switch (entry.category) {
    case "social-media":
      return entry.project?.category === "social-media"
        ? entry.project.presentation ?? "posts-stories"
        : socialPreviews[(entry.position - 1) % socialPreviews.length];
    case "ux-ui":
      return entry.project?.category === "ux-ui"
        ? entry.project.presentation ?? "responsive"
        : entry.position % 2 === 0 ? "mobile" : "responsive";
    case "graphic-systems":
      return entry.project?.category === "graphic-systems"
        ? entry.project.presentation ?? "single"
        : entry.position % 2 === 0 ? "system" : "single";
    case "branding":
      return entry.project?.category === "branding" ? entry.project.presentation ?? "brand-mosaic" : "brand-mosaic";
  }
}
