import { RecordPortfolio } from "@/components/portfolio/record-portfolio";
import { getPortfolioProjects } from "@/lib/projects/loader";

export default async function Home() {
  const projects = await getPortfolioProjects();

  return <RecordPortfolio projects={projects} />;
}
