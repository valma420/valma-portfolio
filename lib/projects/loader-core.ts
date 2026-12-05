import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { socialPostSlides } from "./media";
import { type Language, type LocalizedProjectCopy, type PortfolioProject, type ProjectCategory } from "./types";
import { localizedProjectCopySchema, projectManifestSchema, type ProjectManifestInput } from "./schema";

const CONTENT_DIR = path.join(process.cwd(), "content", "projects");
const PUBLIC_DIR = path.join(process.cwd(), "public");

function formatIssues(label: string, issues: Array<{ path: PropertyKey[]; message: string }>) {
  const details = issues.map((issue) => `  · ${issue.path.join(".") || "(raíz)"}: ${issue.message}`).join("\n");
  return `${label}:\n${details}`;
}

async function exists(filePath: string) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function readManifest(slug: string) {
  const manifestPath = path.join(CONTENT_DIR, slug, "project.json");
  let raw: string;

  try {
    raw = await fs.readFile(manifestPath, "utf8");
  } catch (error) {
    throw new Error(`No se pudo leer content/projects/${slug}/project.json`, { cause: error });
  }

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch (error) {
    throw new Error(`JSON inválido en content/projects/${slug}/project.json`, { cause: error });
  }

  const parsed = projectManifestSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(formatIssues(`Manifest inválido en content/projects/${slug}/project.json`, parsed.error.issues));
  }

  if (parsed.data.slug !== slug) {
    throw new Error(`El slug "${parsed.data.slug}" no coincide con la carpeta content/projects/${slug}`);
  }

  return parsed.data;
}

async function readLocalizedCopy(slug: string, language: Language, manifest: ProjectManifestInput) {
  const copyPath = path.join(CONTENT_DIR, slug, `${language}.mdx`);
  let raw: string;

  try {
    raw = await fs.readFile(copyPath, "utf8");
  } catch (error) {
    if (language === "en" && manifest.draft) return null;
    throw new Error(`Falta content/projects/${slug}/${language}.mdx`, { cause: error });
  }

  const { data, content } = matter(raw);
  const parsed = localizedProjectCopySchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(formatIssues(`Contenido inválido en content/projects/${slug}/${language}.mdx`, parsed.error.issues));
  }

  return { ...parsed.data, body: content.trim() } satisfies LocalizedProjectCopy;
}

function collectAssetPaths(manifest: ProjectManifestInput) {
  const paths = new Set<string>();
  if (manifest.rail.cover) paths.add(manifest.rail.cover);
  for (const cover of [manifest.covers?.grid, manifest.covers?.record]) {
    if (cover) paths.add(cover.src);
    if (cover?.renderSrc) paths.add(cover.renderSrc);
  }

  if (manifest.layout === "feed-and-stories") {
    manifest.media.feed.forEach(post => socialPostSlides(post).forEach(asset => paths.add(asset)));
    manifest.media.stories.forEach((asset) => paths.add(asset));
    manifest.media.reels?.forEach((asset) => paths.add(asset));
    Object.values(manifest.media.videoPosters ?? {}).forEach((asset) => paths.add(asset));
  }
  if (manifest.layout === "brand-mosaic") {
    manifest.media.gallery.forEach((asset) => paths.add(asset.src));
  }
  if (manifest.layout === "responsive-prototype") {
    manifest.media.gallery?.forEach(asset => paths.add(asset.src));
    manifest.media.wireframes?.forEach(asset => paths.add(asset));
    manifest.media.webPreview?.sections.forEach(({ desktop, mobile }) => {
      paths.add(desktop.src);
      paths.add(mobile.src);
    });
    manifest.media.screens?.forEach(screen => {
      if (screen.desktop) paths.add(screen.desktop);
      if (screen.mobile) paths.add(screen.mobile);
    });
  }
  if (manifest.layout === "graphic-carousel") {
    manifest.media.pieces.forEach((asset) => {
      if (asset.src) paths.add(asset.src);
    });
  }

  return [...paths];
}

async function validateAssets(manifest: ProjectManifestInput) {
  for (const assetPath of collectAssetPaths(manifest)) {
    const expectedPrefix = `/projects/${manifest.slug}/`;
    if (!assetPath.startsWith(expectedPrefix) || assetPath.includes("..")) {
      throw new Error(`El recurso "${assetPath}" debe estar dentro de ${expectedPrefix}`);
    }

    const absolutePath = path.join(PUBLIC_DIR, assetPath.slice(1));
    if (!(await exists(absolutePath))) {
      throw new Error(`No existe public${assetPath}, declarado por ${manifest.slug}`);
    }
  }
}

function validateLocalizedMedia(manifest: ProjectManifestInput, copy: LocalizedProjectCopy, language: Language) {
  const label = `content/projects/${manifest.slug}/${language}.mdx`;

  if (manifest.rail.cover && !copy.coverAlt) {
    throw new Error(`${label}: coverAlt es obligatorio cuando existe rail.cover`);
  }

  if (manifest.layout === "feed-and-stories") {
    const presentation = manifest.presentation ?? "posts-stories";
    const needsFeed = presentation.startsWith("posts");
    const needsStories = presentation.includes("stories");
    const needsReels = presentation.includes("reels");
    if ((needsFeed && !manifest.media.feed.length) || (needsStories && !manifest.media.stories.length) || (needsReels && !manifest.media.reels?.length)) {
      throw new Error(`${label}: faltan recursos para la presentación ${presentation}`);
    }
    if ((copy.feedAlts?.length ?? 0) !== manifest.media.feed.length) {
      throw new Error(`${label}: feedAlts debe tener ${manifest.media.feed.length} elementos`);
    }
    for (const [index, alts] of Object.entries(copy.feedSlideAlts ?? {})) {
      const post = manifest.media.feed[Number(index)];
      if (!post || alts.length !== socialPostSlides(post).length) {
        throw new Error(`${label}: feedSlideAlts[${index}] debe corresponder a todas las slides de ese posteo`);
      }
    }
    if ((copy.storyAlts?.length ?? 0) !== manifest.media.stories.length) {
      throw new Error(`${label}: storyAlts debe tener ${manifest.media.stories.length} elementos`);
    }
    if ((copy.reelAlts?.length ?? 0) !== (manifest.media.reels?.length ?? 0)) {
      throw new Error(`${label}: reelAlts debe tener ${manifest.media.reels?.length ?? 0} elementos`);
    }
  }

  if (manifest.layout === "responsive-prototype" && !manifest.media.webPreview && (!copy.screens || copy.screens.length < 2)) {
    throw new Error(`${label}: screens debe contener al menos dos pantallas`);
  }

  if (manifest.layout === "brand-mosaic" && copy.galleryAlts?.length !== manifest.media.gallery.length) {
    throw new Error(`${label}: galleryAlts debe tener ${manifest.media.gallery.length} elementos`);
  }

  if (manifest.layout === "graphic-carousel" && copy.pieces?.length !== manifest.media.pieces.length) {
    throw new Error(`${label}: pieces debe tener ${manifest.media.pieces.length} elementos`);
  }
}

async function readProject(slug: string): Promise<PortfolioProject> {
  const manifest = await readManifest(slug);
  await validateAssets(manifest);

  const spanish = await readLocalizedCopy(slug, "es", manifest);
  if (!spanish) throw new Error(`Falta el contenido obligatorio content/projects/${slug}/es.mdx`);

  const english = (await readLocalizedCopy(slug, "en", manifest)) ?? spanish;
  validateLocalizedMedia(manifest, spanish, "es");
  validateLocalizedMedia(manifest, english, "en");

  return {
    ...manifest,
    translations: { es: spanish, en: english },
  } as PortfolioProject;
}

async function listProjectSlugs() {
  try {
    const entries = await fs.readdir(CONTENT_DIR, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith(".") && !entry.name.startsWith("_"))
      .map((entry) => entry.name)
      .sort();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

function validateUniqueOrder(projects: PortfolioProject[]) {
  const seen = new Map<string, string>();
  for (const project of projects) {
    const key = `${project.category}:${project.order}`;
    const existing = seen.get(key);
    if (existing) {
      throw new Error(`Los proyectos ${existing} y ${project.slug} comparten order ${project.order} en ${project.category}`);
    }
    seen.set(key, project.slug);
  }
}

const categoryOrder: ProjectCategory[] = ["social-media", "ux-ui", "branding", "graphic-systems"];

export async function readPortfolioProjects({ includeDrafts = false } = {}) {
  const slugs = await listProjectSlugs();
  const projects = await Promise.all(slugs.map(readProject));
  validateUniqueOrder(projects);

  return projects
    .filter((project) => includeDrafts || !project.draft)
    .sort(
      (a, b) =>
        categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category) ||
        a.order - b.order ||
        b.year - a.year,
    );
}

export { collectAssetPaths };
