import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DraftAware from "@/components/DraftAware";
import ProjectIndex from "@/components/ProjectIndex";
import { buildIndexMetadata } from "@/lib/metadata";
import { fetchProjectTagParams } from "@/lib/pageParams";
import { publishedFetchOptions } from "@/lib/sanity/live";
import { fetchProjects, fetchSettings } from "@/lib/sanity/queries";
import { listTags } from "@/lib/tags";
import { siteConfig } from "@/site.config";

const { projects } = siteConfig.modules;

export const generateStaticParams = fetchProjectTagParams;

export const generateMetadata = async ({
  params,
}: PageProps<"/projects/tags/[tag]">): Promise<Metadata> => {
  const { tag } = await params;
  const [settings, items] = await Promise.all([
    fetchSettings(),
    fetchProjects(publishedFetchOptions),
  ]);
  const name = listTags(items).find(({ slug }) => slug === tag)?.name ?? tag;
  return buildIndexMetadata({
    settings,
    title: `${projects.title}: ${name}`,
    description: `Projects in ${name}.`,
    path: `projects/tags/${tag}`,
  });
};

/** Every project with a tag. */
const ProjectTagPage = async ({
  params,
}: PageProps<"/projects/tags/[tag]">) => {
  if (!projects.enabled) {
    notFound();
  }
  const { tag } = await params;
  return (
    <DraftAware
      render={(options) => <ProjectIndex tagSlug={tag} {...options} />}
    />
  );
};
export default ProjectTagPage;
