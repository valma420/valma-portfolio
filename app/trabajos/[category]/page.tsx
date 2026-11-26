import { notFound } from "next/navigation";
import { CategoryGallery } from "@/components/portfolio/category-gallery";
import { getPortfolioProjects } from "@/lib/projects/loader";
import type { ProjectCategory } from "@/lib/projects/types";

const disciplines: Record<ProjectCategory, string> = {
  "social-media": "Social Media", branding: "Branding", "ux-ui": "UX/UI", "graphic-systems": "Gráfica",
};

export function generateStaticParams() {
  return Object.keys(disciplines).map(category => ({ category }));
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (!Object.hasOwn(disciplines, category)) notFound();
  const projects = await getPortfolioProjects();
  return <CategoryGallery title={disciplines[category as ProjectCategory]} projects={projects.filter(project => project.category === category)} />;
}
