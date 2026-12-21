import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { stegaClean } from "next-sanity";
import Article from "@/components/Article";
import ButtonGroup from "@/components/ButtonGroup";
import DetailList from "@/components/DetailList";
import DraftAware from "@/components/DraftAware";
import JsonLd from "@/components/JsonLd";
import ProjectNeighbours from "@/components/ProjectNeighbours";
import Prose from "@/components/portableText/Prose";
import { getServerEnv } from "@/lib/env/server";
import { assignHeadingIds } from "@/lib/headingIds";
import { breadcrumbJsonLd } from "@/lib/jsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { fetchProjectParams } from "@/lib/pageParams";
import { projectTagHref } from "@/lib/routes";
import type { FetchOptions } from "@/lib/sanity/live";
import {
  fetchProject,
  fetchProjectMeta,
  fetchSettings,
} from "@/lib/sanity/queries";
import { readAnchors } from "@/lib/sectionAnchor";
import { toTags } from "@/lib/tags";
import Sections from "@/sections/Sections";
import { siteConfig } from "@/site.config";

const { projects } = siteConfig.modules;

export const generateStaticParams = fetchProjectParams;

export const generateMetadata = async ({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> => {
  const { slug } = await params;
  const [settings, project] = await Promise.all([
    fetchSettings(),
    fetchProjectMeta(slug),
  ]);
  return buildPageMetadata({
    settings,
    seo: project?.seo
      ? {
          ...project.seo,
          description: project.seo.description ?? project.summary,
        }
      : null,
    pageTitle: project?.title,
    path: `projects/${slug}`,
  });
};

const ProjectContent = async ({
  slug,
  ...options
}: { slug: string } & FetchOptions) => {
  const project = await fetchProject(slug, options);
  if (!project) {
    notFound();
  }
  const details = [project.client, project.when].filter(Boolean).join(" · ");
  const headingIds = assignHeadingIds(
    project.content,
    stegaClean(readAnchors(project.sections)),
  );
  return (
    <Article
      after={
        <>
          <Sections
            isBelowContent
            sections={project.sections}
            takenIds={[...headingIds.values()]}
          />
          <ProjectNeighbours path={slug} {...options} />
        </>
      }
      image={project.coverImage}
      meta={details || undefined}
      tags={toTags(project).map((tag) => ({
        key: tag.name,
        label: tag.name,
        href: tag.slug ? projectTagHref(tag.slug) : undefined,
      }))}
      title={project.title}
    >
      <Prose
        hasHeadingLinks={project.hasHeadingLinks}
        headingIds={headingIds}
        value={project.content}
      />
      <DetailList details={project.details} />
      <ButtonGroup
        buttons={
          project.link
            ? [{ _key: "link", label: "View project", link: project.link }]
            : null
        }
        className="mt-8"
      />
    </Article>
  );
};

const ProjectPage = async ({ params }: PageProps<"/projects/[slug]">) => {
  if (!projects.enabled) {
    notFound();
  }
  const { slug } = await params;
  const [settings, project] = await Promise.all([
    fetchSettings(),
    fetchProjectMeta(slug),
  ]);
  return (
    <>
      {project?.title ? (
        <JsonLd
          data={breadcrumbJsonLd({
            siteUrl: getServerEnv().siteUrl,
            siteName: settings.title ?? "Title",
            crumbs: [
              { name: projects.title, path: "projects" },
              { name: project.title, path: `projects/${slug}` },
            ],
          })}
        />
      ) : null}
      <DraftAware
        render={(options) => <ProjectContent slug={slug} {...options} />}
      />
    </>
  );
};
export default ProjectPage;
