export const languages = ["en", "es"] as const;

export type Language = (typeof languages)[number];
export type ProjectCategory = "social-media" | "ux-ui" | "branding" | "graphic-systems";
export type ProjectLayout = "feed-and-stories" | "responsive-prototype" | "brand-mosaic" | "graphic-carousel";
export type RailSize = "narrow" | "medium" | "wide";
export type RailArtwork = "wine" | "sky" | "cream";
export type SocialPresentation = "posts-stories" | "posts-stories-reels" | "posts-reels" | "stories-reels" | "stories" | "posts" | "reels";
export type UxPresentation = "mobile" | "responsive";
export type GraphicPresentation = "single" | "system";

export type ProjectDetail = {
  label: string;
  value: string;
};

export type PrototypeScreen = {
  eyebrow: string;
  title: string;
  copy: string;
  action: string;
};

export type GraphicPieceCopy = {
  title: string;
  meta: string;
};

export type LocalizedProjectCopy = {
  title: string;
  railTitle?: string;
  headline: string[];
  summary: string;
  details: ProjectDetail[];
  coverAlt?: string;
  feedAlts?: string[];
  feedSlideAlts?: Record<string, string[]>;
  storyAlts?: string[];
  reelAlts?: string[];
  galleryAlts?: string[];
  screens?: PrototypeScreen[];
  pieces?: GraphicPieceCopy[];
  body: string;
};

type ProjectCoverSpec = {
  src: string;
  renderSrc?: string; // Optional square crop made from a higher-quality original.
  crop?: MediaCrop; // Square window in source-image coordinates.
  background?: string;
};

type ProjectBase = {
  slug: string;
  client: string;
  year: number;
  yearEnd?: number;
  category: ProjectCategory;
  featured: boolean;
  order: number;
  draft: boolean;
  externalUrl?: string;
  rail: {
    size: RailSize;
    cover?: string;
    artwork?: RailArtwork;
  };
  covers?: { grid: ProjectCoverSpec; record?: ProjectCoverSpec };
  translations: Record<Language, LocalizedProjectCopy>;
};

export type SocialPostMedia = string | { slides: string[] };

export type MediaCrop = { left: number; top: number; right: number; bottom: number };

export type BrandGalleryImage = {
  src: string;
  fit: "cover" | "contain";
  width?: number;
  height?: number;
  columnSpan?: number;
  row?: number;
  rowWidth?: number;
  background?: string;
  unoptimized?: boolean;
  crop?: MediaCrop;
};

export type WebPreviewSection = {
  path: string;
  label: Record<Language, string>;
  desktop: { src: string; width: number; height: number };
  mobile: { src: string; width: number; height: number };
};

export type SocialMediaProject = ProjectBase & {
  category: "social-media";
  layout: "feed-and-stories";
  presentation?: SocialPresentation;
  media: {
    feed: SocialPostMedia[];
    stories: string[];
    reels?: string[];
    reelGroups?: string[][];
    videoPosters?: Record<string, string>;
    feedCrops?: Record<string, { width: number; height: number; crop: MediaCrop }>;
  };
};

export type UxUiProject = ProjectBase & {
  category: "ux-ui";
  layout: "responsive-prototype";
  presentation?: UxPresentation;
  media: {
    appName: string;
    appDomain: string;
    gallery?: BrandGalleryImage[];
    prototypeUrl?: string;
    caseStudyUrl?: string;
    screens?: Array<{ desktop?: string; mobile?: string }>;
    wireframes?: string[];
    webPreview?: { sections: WebPreviewSection[]; extraLink?: { path: string; label: Record<Language, string> }; allowForms?: true };
  };
};

export type BrandingProject = ProjectBase & {
  category: "branding";
  layout: "brand-mosaic";
  presentation?: "mosaic" | "packaging";
  media: {
    gallery: BrandGalleryImage[];
  };
};

export type GraphicSystemsProject = ProjectBase & {
  category: "graphic-systems";
  layout: "graphic-carousel";
  presentation?: GraphicPresentation;
  media: {
    pieces: Array<{
      id: string;
      variant?: "mulholland" | "distort" | "frame";
      src?: string;
      width?: number;
      height?: number;
      row?: number;
      rowWidth?: number;
      fit?: "contain" | "cover";
      background?: string;
      unoptimized?: boolean;
      crop?: MediaCrop;
    }>;
  };
};

export type PortfolioProject =
  | SocialMediaProject
  | UxUiProject
  | BrandingProject
  | GraphicSystemsProject;

export type ProjectByLayout<TLayout extends ProjectLayout> = Extract<PortfolioProject, { layout: TLayout }>;
