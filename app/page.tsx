import { PortfolioLanding } from "@/components/portfolio/portfolio-landing";
import { getPortfolioProjects } from "@/lib/projects/loader";

export default async function Home() {
  const projects = await getPortfolioProjects();

  return <PortfolioLanding projects={projects} />;
}
