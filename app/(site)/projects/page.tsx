import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DraftAware from "@/components/DraftAware";
import ProjectIndex from "@/components/ProjectIndex";
import { buildIndexMetadata } from "@/lib/metadata";
import { fetchSettings } from "@/lib/sanity/queries";
import { siteConfig } from "@/site.config";

const { projects } = siteConfig.modules;

export const generateMetadata = async (): Promise<Metadata> =>
  buildIndexMetadata({
    settings: await fetchSettings(),
    title: projects.title,
    description: projects.description,
    path: "projects",
  });

const ProjectsPage = () => {
  if (!projects.enabled) {
    notFound();
  }
  return <DraftAware render={(options) => <ProjectIndex {...options} />} />;
};
export default ProjectsPage;
