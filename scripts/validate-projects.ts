import { readPortfolioProjects } from "../lib/projects/loader-core";

async function main() {
  const projects = await readPortfolioProjects({ includeDrafts: true });

  for (const project of projects) {
    console.log(`✓ ${project.slug} · ${project.category} · ${project.layout}${project.draft ? " · draft" : ""}`);
  }

  console.log(`\n${projects.length} proyectos válidos.`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
