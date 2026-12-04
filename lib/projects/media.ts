import type { ProjectEntry } from "./catalogue";
import { entryPresentation } from "./presentation";
import type { BrandGalleryImage, Language, MediaCrop, SocialPostMedia } from "./types";

export type ProjectMediaItem = {
  id: string;
  src: string;
  alt: string;
  video?: boolean;
  poster?: string;
  fit?: "cover" | "contain";
  width?: number;
  height?: number;
  crop?: MediaCrop;
  background?: string;
  unoptimized?: boolean;
  slides?: Array<{ src: string; alt: string; video?: boolean; poster?: string; width?: number; height?: number; crop?: MediaCrop }>;
};

export type GallerySlide = ProjectMediaItem & { sourceId: string; pieceIndex: number; pieceCount: number; slideIndex: number; slideCount: number };

export function mediaAspectRatio(item: Pick<BrandGalleryImage, "width" | "height" | "crop">) {
  const width = item.width ?? 1;
  const height = item.height ?? 1;
  return width * (1 - (item.crop?.left ?? 0) - (item.crop?.right ?? 0)) / (height * (1 - (item.crop?.top ?? 0) - (item.crop?.bottom ?? 0)));
}

export function socialPostSlides(post: SocialPostMedia): string[] {
  return typeof post === "string" ? [post] : post.slides;
}

export function isVideoMedia(src: string) {
  return /\.(mp4|webm|mov)(?:$|[?#])/i.test(src);
}

export function gallerySlides(items: ProjectMediaItem[]): GallerySlide[] {
  return items.flatMap((item, pieceIndex) => (item.slides ?? [{ src: item.src, alt: item.alt }]).map((slide, slideIndex, slides) => ({
    ...item, ...slide, video: slide.video ?? isVideoMedia(slide.src), id: `${item.id}:slide-${slideIndex}`, sourceId: item.id, pieceIndex, pieceCount: items.length, slideIndex, slideCount: slides.length,
  })));
}

export function projectMedia(entry: ProjectEntry, language: Language): ProjectMediaItem[] {
  const project = entry.project;
  if (!project) return [];
  const copy = project.translations[language];
  const es = language === "es";
  const mode = entryPresentation(entry);
  switch (project.category) {
    case "social-media":
      return [
        ...(mode.startsWith("posts") ? project.media.feed.map((post, index) => {
          const sources = socialPostSlides(post);
          const alt = copy.feedAlts?.[index] ?? `${project.client} / ${es ? "Publicación" : "Post"} ${index + 1}`;
          const bySource = (src: string) => {
            const frame = project.media.feedCrops?.[src];
            return { src, video: isVideoMedia(src), poster: project.media.videoPosters?.[src], width: frame?.width, height: frame?.height, crop: frame?.crop };
          };
          return {
            id: `feed-${index}`, ...bySource(sources[0]), alt,
            ...(sources.length > 1 ? { slides: sources.map((src, slide) => ({ ...bySource(src), alt: copy.feedSlideAlts?.[index]?.[slide] ?? `${alt} / Slide ${slide + 1} / ${sources.length}` })) } : {}),
          };
        }) : []),
        ...(mode.includes("stories") ? project.media.stories.map((src, index) => ({ id: `story-${index}`, src, video: isVideoMedia(src), poster: project.media.videoPosters?.[src], alt: copy.storyAlts?.[index] ?? `${project.client} / ${es ? "Historia" : "Story"} ${index + 1}` })) : []),
        ...(mode.includes("reels") ? (project.media.reels ?? []).map((src, index) => ({ id: `reel-${index}`, src, alt: copy.reelAlts?.[index] ?? `${project.client} / Reel ${index + 1}`, video: true, poster: project.media.videoPosters?.[src] })) : []),
      ];
    case "branding":
      return project.media.gallery.map((item, index) => ({ ...item, id: `gallery-${index}`, alt: copy.galleryAlts?.[index] ?? `${project.client} / ${es ? "Aplicación" : "Application"} ${index + 1}` }));
    case "graphic-systems":
      return project.media.pieces.flatMap((item, index) => item.src ? [{ ...item, id: `piece-${index}`, src: item.src, alt: copy.pieces?.[index]?.title ?? `${project.client} / ${es ? "Pieza" : "Piece"} ${index + 1}` }] : []);
    case "ux-ui":
      return [
        ...(project.media.gallery ?? []).map((item, index) => ({ ...item, id: `ux-gallery-${index}`, alt: copy.galleryAlts?.[index] ?? `${project.client} / ${es ? "Pieza" : "Artwork"} ${index + 1}` })),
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
