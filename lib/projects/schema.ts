import { z } from "zod";

const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "debe usar minúsculas, números y guiones");
const projectAssetSchema = z.string().startsWith("/projects/");

const railSchema = z
  .object({
    size: z.enum(["narrow", "medium", "wide"]),
    cover: projectAssetSchema.optional(),
    artwork: z.enum(["wine", "sky", "cream"]).optional(),
  })
  .refine(({ cover, artwork }) => Boolean(cover || artwork), {
    message: "debe definir cover o artwork",
  });

const cropSchema = z.object({ left: z.number().min(0).max(.9), top: z.number().min(0).max(.9), right: z.number().min(0).max(.9), bottom: z.number().min(0).max(.9) }).refine(crop => crop.left + crop.right < 1 && crop.top + crop.bottom < 1, { message: "El encuadre debe conservar un área visible" });

const coverSchema = z.object({
  src: projectAssetSchema,
  renderSrc: projectAssetSchema.optional(),
  crop: cropSchema.optional(),
  background: z.string().regex(/^#[0-9a-f]{6}$/i).optional(),
});

const baseManifestSchema = z.object({
  slug: slugSchema,
  client: z.string().min(1),
  year: z.number().int().min(2000).max(2100),
  yearEnd: z.number().int().min(2000).max(2100).optional(),
  featured: z.boolean().default(false),
  order: z.number().int().nonnegative().default(999),
  draft: z.boolean().default(false),
  externalUrl: z.url().optional(),
  rail: railSchema,
  covers: z.object({ grid: coverSchema, record: coverSchema.optional() }).optional(),
});

const socialManifestSchema = baseManifestSchema.extend({
  category: z.literal("social-media"),
  layout: z.literal("feed-and-stories"),
  presentation: z.enum(["posts-stories", "posts-stories-reels", "posts-reels", "stories-reels", "stories", "posts", "reels"]).optional(),
  media: z.object({
    feed: z.array(z.union([projectAssetSchema, z.object({ slides: z.array(projectAssetSchema).min(2) })])).default([]),
    stories: z.array(projectAssetSchema).default([]),
    reels: z.array(projectAssetSchema).optional(),
    reelGroups: z.array(z.array(projectAssetSchema).min(1).max(2)).min(1).optional(),
    videoPosters: z.record(projectAssetSchema, projectAssetSchema).optional(),
    feedCrops: z.record(projectAssetSchema, z.object({
      width: z.number().int().positive(),
      height: z.number().int().positive(),
      crop: cropSchema,
    })).optional(),
  }).refine(({ reels, reelGroups }) => {
    if (!reelGroups) return true;
    const grouped = reelGroups.flat();
    return grouped.length === reels?.length && new Set(grouped).size === grouped.length && grouped.every(src => reels.includes(src));
  }, { message: "reelGroups debe incluir cada video exactamente una vez" }),
});

const webPreviewPath = z.string().regex(/^\/(?:[a-z0-9-]+\/)*[a-z0-9-]*$/);
const webPreviewLabel = z.object({ es: z.string().min(1), en: z.string().min(1) });
const webPreviewCapture = z.object({ src: projectAssetSchema, width: z.number().int().positive(), height: z.number().int().positive() });

const uxManifestSchema = baseManifestSchema.extend({
  category: z.literal("ux-ui"),
  layout: z.literal("responsive-prototype"),
  presentation: z.enum(["mobile", "responsive"]).optional(),
  media: z.object({
    appName: z.string().min(1),
    appDomain: z.string().min(1),
    gallery: z.array(z.object({ src: projectAssetSchema, width: z.number().int().positive(), height: z.number().int().positive(), fit: z.enum(["contain", "cover"]).optional(), unoptimized: z.boolean().optional() })).min(7).optional(),
    prototypeUrl: z.url().optional(),
    caseStudyUrl: z.url().optional(),
    screens: z.array(z.object({ desktop: projectAssetSchema.optional(), mobile: projectAssetSchema.optional() }).refine(screen => Boolean(screen.desktop || screen.mobile), { message: "debe definir desktop o mobile" })).optional(),
    wireframes: z.array(projectAssetSchema).optional(),
    webPreview: z.object({
      sections: z.array(z.object({ path: webPreviewPath, label: webPreviewLabel, desktop: webPreviewCapture, mobile: webPreviewCapture })).min(1),
      mobilePath: webPreviewPath.optional(),
      contactPath: webPreviewPath.optional(),
    }).refine(preview => !preview.contactPath || preview.sections.some(section => section.path === preview.contactPath), { message: "el recorrido de contacto necesita sus propias capturas" }).optional(),
  }),
}).refine(project => !project.media.webPreview || project.externalUrl === `https://${project.media.appDomain}/`, {
  path: ["externalUrl"],
  message: "el recorrido web necesita la URL HTTPS canónica de appDomain",
});

const brandingManifestSchema = baseManifestSchema.extend({
  category: z.literal("branding"),
  layout: z.literal("brand-mosaic"),
  presentation: z.enum(["mosaic", "packaging"]).optional(),
  media: z.object({
    gallery: z
      .array(
        z.object({
          src: projectAssetSchema,
          fit: z.enum(["cover", "contain"]).default("cover"),
          width: z.number().int().positive().optional(),
          height: z.number().int().positive().optional(),
          columnSpan: z.number().int().min(1).max(3).optional(),
          row: z.number().int().positive().optional(),
          rowWidth: z.number().int().positive().max(1252).optional(),
          background: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
          unoptimized: z.boolean().optional(),
          crop: cropSchema.optional(),
        }).refine(image => !image.crop || Boolean(image.width && image.height), { message: "El encuadre necesita las dimensiones de la imagen" }),
      )
      .min(1),
  }),
}).refine(project => !project.presentation || project.media.gallery.every(image => image.width && image.height), { message: "Cada imagen de la composición necesita ancho y alto" })
  .refine(project => project.presentation !== "packaging" || project.media.gallery.length === 8, { message: "La composición de packaging necesita sus ocho piezas" });

const graphicManifestSchema = baseManifestSchema.extend({
  category: z.literal("graphic-systems"),
  layout: z.literal("graphic-carousel"),
  presentation: z.enum(["single", "system"]).optional(),
  media: z.object({
    pieces: z
      .array(
        z
          .object({
            id: slugSchema,
            variant: z.enum(["mulholland", "distort", "frame"]).optional(),
            src: projectAssetSchema.optional(),
            width: z.number().int().positive().optional(),
            height: z.number().int().positive().optional(),
            row: z.number().int().positive().optional(),
            rowWidth: z.number().int().positive().max(1252).optional(),
            fit: z.enum(["contain", "cover"]).optional(),
            background: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
            unoptimized: z.boolean().optional(),
            crop: cropSchema.optional(),
          })
          .refine(({ src, variant }) => Boolean(src || variant), {
            message: "debe definir src o variant",
          }).refine(piece => !piece.crop || Boolean(piece.src && piece.width && piece.height), { message: "El encuadre necesita imagen, ancho y alto" }),
      )
      .min(1),
  }),
});

export const projectManifestSchema = z.discriminatedUnion("layout", [
  socialManifestSchema,
  uxManifestSchema,
  brandingManifestSchema,
  graphicManifestSchema,
]).refine(({ year, yearEnd }) => yearEnd === undefined || yearEnd >= year, {
  path: ["yearEnd"],
  message: "el año final no puede ser anterior al inicial",
});

const detailSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});

const screenSchema = z.object({
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  copy: z.string().min(1),
  action: z.string().min(1),
});

const pieceCopySchema = z.object({
  title: z.string().min(1),
  meta: z.string().min(1),
});

export const localizedProjectCopySchema = z.object({
  title: z.string().min(1),
  railTitle: z.string().min(1).optional(),
  headline: z.array(z.string().min(1)).min(1).max(4),
  summary: z.string().min(1),
  details: z.array(detailSchema).default([]),
  coverAlt: z.string().min(1).optional(),
  feedAlts: z.array(z.string().min(1)).optional(),
  feedSlideAlts: z.record(z.string().regex(/^\d+$/), z.array(z.string().min(1))).optional(),
  storyAlts: z.array(z.string().min(1)).optional(),
  reelAlts: z.array(z.string().min(1)).optional(),
  galleryAlts: z.array(z.string().min(1)).optional(),
  screens: z.array(screenSchema).optional(),
  pieces: z.array(pieceCopySchema).optional(),
});

export type ProjectManifestInput = z.infer<typeof projectManifestSchema>;
export type LocalizedProjectCopyInput = z.infer<typeof localizedProjectCopySchema>;
