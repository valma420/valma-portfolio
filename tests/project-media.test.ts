import assert from "node:assert/strict";
import { test } from "node:test";
import { collectAssetPaths, readPortfolioProjects } from "../lib/projects/loader-core";
import { gallerySlides, mediaAspectRatio, projectMedia, socialPostSlides } from "../lib/projects/media";
import { projectManifestSchema } from "../lib/projects/schema";

const projects = readPortfolioProjects();

test("a social gallery includes every linked post and story, without the animated feed duplicates", async () => {
  const project = (await projects).find(project => project.slug === "vicio");
  assert.ok(project?.category === "social-media");
  const items = projectMedia({ project, slug: project.slug, category: project.category, position: 1 }, "en");
  assert.equal(items.length, project.media.feed.length + project.media.stories.length);
  assert.equal(new Set(items.map(item => item.id)).size, items.length);
  assert.equal(items[0].alt, project.translations.en.feedAlts?.[0]);
  assert.equal(items.at(-1)?.src, project.media.stories.at(-1));
  assert.ok(items.every(item => item.src && item.alt));
});

test("only the selected social presentation enters the full-screen gallery", async () => {
  const base = (await projects).find(project => project.slug === "vicio");
  assert.ok(base?.category === "social-media");
  const project = { ...base, presentation: "stories" as const };
  const items = projectMedia({ project, slug: project.slug, category: project.category, position: 1 }, "es");
  assert.deepEqual(items.map(item => item.src), project.media.stories);
  assert.equal(items[0].alt, project.translations.es.storyAlts?.[0]);
});

test("UX screenshots are validated and included in the same gallery while existing projects remain valid", async () => {
  const base = (await projects).find(project => project.category === "ux-ui");
  assert.ok(base?.category === "ux-ui");
  const media = { ...base.media, gallery: undefined, screens: [{ desktop: "/projects/example/desktop.jpg", mobile: "/projects/example/mobile.jpg" }], wireframes: ["/projects/example/wireframe.jpg"] };
  const manifest = projectManifestSchema.parse({ ...base, media });
  assert.ok(collectAssetPaths(manifest).includes(media.screens[0].mobile));
  const items = projectMedia({ project: { ...base, media }, slug: base.slug, category: base.category, position: 1 }, "en");
  assert.equal(items.length, 3);
  assert.deepEqual(new Set(items.map(item => item.src)), new Set([media.screens[0].desktop, media.screens[0].mobile, ...media.wireframes]));
});

test("an empty project slot does not create fake gallery images", () => {
  assert.deepEqual(projectMedia({ project: null, category: "social-media", position: 1 }, "en"), []);
});

test("a carousel occupies one feed tile and opens all its slides in order before the next post", async () => {
  const base = (await projects).find(project => project.slug === "vicio");
  assert.ok(base?.category === "social-media");
  const sources = base.media.feed.slice(0, 3).flatMap(socialPostSlides);
  const project = { ...base, media: { ...base.media, feed: [{ slides: sources }, base.media.feed[3]] } };
  const manifest = projectManifestSchema.parse(project);
  assert.ok(sources.every(src => collectAssetPaths(manifest).includes(src)));
  const items = projectMedia({ project, slug: project.slug, category: project.category, position: 1 }, "en");
  assert.equal(items.length, 2 + base.media.stories.length);
  assert.deepEqual(items[0].slides?.map(slide => slide.src), sources);
  const slides = gallerySlides(items);
  assert.deepEqual(slides.slice(0, 3).map(slide => slide.src), sources);
  assert.deepEqual(slides.slice(0, 3).map(slide => slide.sourceId), ["feed-0", "feed-0", "feed-0"]);
  assert.equal(slides[2].slideCount, 3);
  assert.equal(slides[2].pieceIndex, 0);
  assert.equal(slides[3].sourceId, "feed-1");
  assert.equal(slides.findIndex(slide => slide.sourceId === "feed-0"), 0);
  assert.equal(projectManifestSchema.safeParse({ ...project, media: { ...project.media, feed: [{ slides: [] }] } }).success, false);
});

test("a mixed carousel plays video slides without treating the other slides as videos", () => {
  const slides = gallerySlides([{ id: "feed-0", src: "/projects/test/cover.jpg", alt: "Post", slides: [
    { src: "/projects/test/cover.jpg", alt: "Cover" },
    { src: "/projects/test/video.mp4", alt: "Animation" },
    { src: "/projects/test/end.jpg", alt: "Final slide" },
  ] }]);
  assert.deepEqual(slides.map(slide => slide.video), [false, true, false]);
  assert.ok(slides.every(slide => slide.sourceId === "feed-0"));
});

test("posts and reels can be published without stories, with every reel and its poster available", async () => {
  const base = (await projects).find(project => project.slug === "vicio");
  assert.ok(base?.category === "social-media");
  const reels = Array.from({ length: 7 }, (_, i) => `/projects/vicio/reel-${i}.mp4`);
  const videoPosters = Object.fromEntries(reels.map(src => [src, src.replace(".mp4", ".webp")]));
  const project = { ...base, presentation: "posts-reels" as const, media: { ...base.media, stories: [], reels, videoPosters } };
  const manifest = projectManifestSchema.parse(project);
  const items = projectMedia({ project, slug: project.slug, category: project.category, position: 1 }, "en");
  assert.equal(items.length, project.media.feed.length + reels.length);
  assert.ok(items.every(item => !item.id.startsWith("story-")));
  assert.deepEqual(items.filter(item => item.video).map(item => item.src), reels);
  assert.equal(items.at(-1)?.poster, videoPosters[reels.at(-1)!]);
  assert.ok(Object.values(videoPosters).every(src => collectAssetPaths(manifest).includes(src)));
});

test("MAILO publishes stories and every video without posts, while grouped videos remain separate gallery items", async () => {
  const project = (await projects).find(project => project.slug === "mailo");
  assert.ok(project?.category === "social-media");
  assert.equal(project.presentation, "stories-reels");
  assert.equal(project.media.feed.length, 0);
  const groups = project.media.reelGroups!;
  const reels = project.media.reels!;
  assert.deepEqual(groups.flat(), reels);
  assert.equal(groups.filter(group => group.length === 2).length, 1);
  assert.ok(groups.some(group => group.includes("/projects/mailo/mailo-v-08.mp4")));
  const items = projectMedia({ project, slug: project.slug, category: project.category, position: 1 }, "en");
  assert.ok(items.every(item => !item.id.startsWith("feed-")));
  assert.equal(items.length, project.media.stories.length + reels.length);
  assert.deepEqual(gallerySlides(items).filter(item => item.video).map(item => item.src), reels);
  for (const reelGroups of [[...groups, groups[0]], groups.slice(1), [["/projects/other/video.mp4"], ...groups.slice(1)]]) {
    assert.equal(projectManifestSchema.safeParse({ ...project, media: { ...project.media, reelGroups } }).success, false);
  }
});

test("the AKDemia branding mosaic includes nine pieces in two compact rows, with matching backgrounds for the cap and bottle", async () => {
  const project = (await projects).find(project => project.slug === "akdemia-branding");
  assert.ok(project?.category === "branding");
  assert.equal(project.presentation, "mosaic");
  assert.equal(project.media.gallery.length, 9);
  const items = projectMedia({ project, slug: project.slug, category: project.category, position: 1 }, "en");
  assert.deepEqual(items.map(item => item.src), project.media.gallery.map(item => item.src));
  assert.ok(items.every(item => !item.src.includes("p20") && !item.crop));
  assert.deepEqual([1, 2].map(row => project.media.gallery.filter(item => item.row === row).length), [4, 5]);
  const withBackground = items.filter(item => item.background);
  assert.deepEqual(withBackground.map(item => item.src.split("/").at(-1)), ["b-akd-03.webp", "b-akd-01.webp"]);
  assert.ok(withBackground.every(item => item.background === "#e7e7e7"));
  assert.equal(gallerySlides(items).at(-1)?.background, "#e7e7e7");
  const originals = items.filter(item => item.unoptimized);
  assert.deepEqual(originals.map(item => item.src.split("/").at(-1)), ["b-akd-05.png", "b-akd-02.png"]);
  assert.deepEqual(originals.map(item => [item.width, item.height]), [[1080, 1080], [11206, 2516]]);
  assert.equal(gallerySlides(items)[3].unoptimized, true);
  const invalid = { ...project, media: { gallery: [{ ...project.media.gallery[0], crop: { left: .6, right: .6, top: 0, bottom: 0 } }] } };
  assert.equal(projectManifestSchema.safeParse(invalid).success, false);
  assert.equal(mediaAspectRatio({ width: 1080, height: 1920 }), 9 / 16);
});

test("selected graphic artwork keeps its order, proportions and image quality in the full-screen gallery", async () => {
  for (const slug of ["historias-minimas", "kit-esoterico", "mulholland-dr", "press-kit-milo-j"]) {
    const project = (await projects).find(project => project.slug === slug);
    assert.ok(project?.category === "graphic-systems");
    const items = projectMedia({ project, slug, category: project.category, position: 1 }, "en");
    assert.equal(items.length, project.media.pieces.length);
    assert.deepEqual(items.map(item => item.src), project.media.pieces.map(item => item.src));
    assert.ok(items.every(item => item.width && item.height && item.fit === "contain"));
    assert.deepEqual(gallerySlides(items).map(item => [item.width, item.height, item.unoptimized]), items.map(item => [item.width, item.height, item.unoptimized]));
  }
});

test("brand backgrounds and the packaging composition preserve the original artwork", async () => {
  const all = await projects;
  const faraon = all.find(project => project.slug === "el-faraon-branding");
  assert.ok(faraon?.category === "branding");
  const items = projectMedia({ project: faraon, slug: faraon.slug, category: faraon.category, position: 1 }, "es");
  assert.equal(items[0].background, "#2a2622");
  assert.equal(items[3].background, items[0].background);
  assert.equal(gallerySlides(items)[3]?.background, items[0].background);
  assert.equal(items[2].background, "#fffbf7");
  assert.equal(items[0].width, 6170);
  const tsk = all.find(project => project.slug === "the-slow-kale-packaging");
  assert.ok(tsk?.category === "branding");
  assert.equal(tsk.presentation, "packaging");
  assert.ok(tsk.media.gallery.every(item => item.unoptimized));
  assert.deepEqual(tsk.media.gallery.map(item => item.src.split("/").at(-1)), ["juiceclub", "zentrica", "labels-blue", "juices-context", "shot-tennis", "shot-labels", "shots-context", "juice-range"].map(name => `${name}.webp`));
  assert.equal(projectManifestSchema.safeParse({ ...tsk, media: { gallery: tsk.media.gallery.slice(1) } }).success, false);
  assert.ok(tsk.media.gallery[2].width! >= 790);
  assert.ok(tsk.media.gallery[7].width! >= 3000);
});


test("Green & Go keeps editorial grid artwork separate from the disk and case gallery", async () => {
  const project = (await projects).find(item => item.slug === "green-and-go");
  assert.ok(project?.category === "ux-ui");
  assert.equal(project.media.gallery?.length, 12);
  const manifest = projectManifestSchema.parse(project);
  const items = projectMedia({ project, slug: project.slug, category: project.category, position: 1 }, "es");
  assert.equal(items.length, 12);
  assert.equal(project.covers?.grid.src, "/projects/green-and-go/cover-shopping.webp");
  assert.equal(project.covers?.record?.src, "/projects/green-and-go/cover-record-tomatoes.webp");
  assert.equal(items[0].src, "/projects/green-and-go/fresh-selection.webp");
  assert.equal(items[0].alt, "Selección de productos orgánicos");
  assert.equal(items.filter(item => item.src.includes("/screen-")).length, 7);
  assert.ok(items.every(item => !item.src.endsWith("/hero-phones.webp") && item.src !== project.covers?.grid.src));
  assert.ok(items.every(item => item.unoptimized && item.width && item.height));
  assert.ok(items.every(item => collectAssetPaths(manifest).includes(item.src)));
  assert.ok(project.media.prototypeUrl?.includes("zBer56qKSvnXfSiXmivPTV"));
  assert.equal(gallerySlides(items).length, 12);
});

test("UX/UI projects have distinct covers and the VNT website has its own case", async () => {
  const all = await projects;
  for (const slug of ["vnt-web", "green-and-go", "argenpel", "mat-pilates", "el-faraon-web"]) {
    const project = all.find(item => item.slug === slug);
    assert.equal(project?.category, "ux-ui");
    const cover = slug === "mat-pilates" ? "mockup.webp" : slug === "el-faraon-web" ? "sign-full.webp" : slug === "argenpel" ? "rolls-source.jpg" : slug === "green-and-go" ? "shopping.webp" : "editorial-v2.webp";
    assert.equal(project?.covers?.grid.src, `/projects/${slug}/cover-${cover}`);
  }
  const argen = all.find(item => item.slug === "argenpel");
  assert.equal(argen?.client, "ARGEN PEL");
  assert.equal(argen?.covers?.grid.renderSrc, "/projects/argenpel/cover-rolls-logo.webp");
  const web = all.find(item => item.slug === "vnt-web");
  assert.ok(web?.category === "ux-ui" && web.media.webPreview);
  assert.equal(web.externalUrl, "https://vntagencia.com/");
  assert.equal(web.featured, true);
  assert.equal(web.covers?.record?.src, web.covers?.grid.src);
  assert.equal(web.media.webPreview.sections[0]?.path, "/es");
  assert.ok(all.some(item => item.slug === "vnt-agencia" && item.category === "branding"));
});

test("Argen Pel retains contact captures without enabling forms in the iframe", async () => {
  const argen = (await projects).find(item => item.slug === "argenpel");
  assert.ok(argen?.category === "ux-ui" && argen.media.webPreview);
  const web = argen.media.webPreview;
  assert.equal("allowForms" in web, false);
  const capture = web.sections.find(section => section.path === "/contacto");
  assert.equal(capture?.desktop.src, "/projects/argenpel/tour-contact-desktop.webp");
  assert.equal(capture?.mobile.src, "/projects/argenpel/tour-contact.webp");
});
