import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContentCard from "@/components/ContentCard";
import DraftAware from "@/components/DraftAware";
import IndexPage from "@/components/IndexPage";
import { buildPageMetadata } from "@/lib/metadata";
import { documentHref } from "@/lib/routes";
import type { FetchOptions } from "@/lib/sanity/live";
import { fetchProjects, fetchSettings } from "@/lib/sanity/queries";
import { siteConfig } from "@/site.config";

const { projects } = siteConfig.modules;

export const generateMetadata = async (): Promise<Metadata> =>
  buildPageMetadata({
    settings: await fetchSettings(),
    pageTitle: projects.title,
    seo: {
      title: null,
      description: projects.description,
      image: null,
      noIndex: null,
    },
    path: "projects",
  });

const ProjectList = async (options: FetchOptions) => {
  const items = await fetchProjects(options);
  return (
    <IndexPage
      description={projects.description}
      emptyMessage="No projects yet."
      title={projects.title}
    >
      {items.map((project) => {
        const href = documentHref(project._type, project.path);
        return (
          <ContentCard
            image={project.coverImage}
            key={project._id}
            meta={project.when}
            title={project.title}
            to={href ? { kind: "internal", href } : null}
          >
            {project.summary ? <p>{project.summary}</p> : null}
          </ContentCard>
        );
      })}
    </IndexPage>
  );
};

const ProjectsPage = () => {
  if (!projects.enabled) {
    notFound();
  }
  return <DraftAware render={(options) => <ProjectList {...options} />} />;
};
export default ProjectsPage;
