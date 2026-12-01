import type { ProjectEntry } from "./catalogue";
import { entryPresentation } from "./presentation";
import type { Language } from "./types";

export type ProjectMediaItem = {
  id: string;
  src: string;
  alt: string;
  video?: boolean;
  fit?: "cover" | "contain";
};

export function projectMedia(entry: ProjectEntry, language: Language): ProjectMediaItem[] {
  const project = entry.project;
  if (!project) return [];
  const copy = project.translations[language];
  const es = language === "es";
  const mode = entryPresentation(entry);
  switch (project.category) {
    case "social-media":
      return [
        ...(mode.startsWith("posts") ? project.media.feed.map((src, index) => ({ id: `feed-${index}`, src, alt: copy.feedAlts?.[index] ?? `${project.client} / ${es ? "Publicación" : "Post"} ${index + 1}` })) : []),
        ...(mode.includes("stories") ? project.media.stories.map((src, index) => ({ id: `story-${index}`, src, alt: copy.storyAlts?.[index] ?? `${project.client} / ${es ? "Historia" : "Story"} ${index + 1}` })) : []),
        ...(mode.includes("reels") ? (project.media.reels ?? []).map((src, index) => ({ id: `reel-${index}`, src, alt: copy.reelAlts?.[index] ?? `${project.client} / Reel ${index + 1}`, video: true })) : []),
      ];
    case "branding":
      return project.media.gallery.map((item, index) => ({ ...item, id: `gallery-${index}`, alt: copy.galleryAlts?.[index] ?? `${project.client} / ${es ? "Aplicación" : "Application"} ${index + 1}` }));
    case "graphic-systems":
      return project.media.pieces.flatMap((item, index) => item.src ? [{ id: `piece-${index}`, src: item.src, alt: copy.pieces?.[index]?.title ?? `${project.client} / ${es ? "Pieza" : "Piece"} ${index + 1}` }] : []);
    case "ux-ui":
      return [
        ...(project.media.wireframes ?? []).map((src, index) => ({ id: `wireframe-${index}`, src, alt: `${project.client} / Wireframe ${index + 1}` })),
        ...(project.media.screens ?? []).flatMap((screen, index) => {
          const title = copy.screens?.[index]?.title ?? `${es ? "Pantalla" : "Screen"} ${index + 1}`;
          return [
            ...(screen.desktop ? [{ id: `desktop-${index}`, src: screen.desktop, alt: `${project.client} / ${title} / Desktop` }] : []),
            ...(screen.mobile ? [{ id: `mobile-${index}`, src: screen.mobile, alt: `${project.client} / ${title} / ${es ? "Móvil" : "Mobile"}` }] : []),
          ];
        }),
      ];
  }
}
