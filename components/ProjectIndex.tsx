import { notFound } from "next/navigation";
import ContentCard from "@/components/ContentCard";
import IndexPage from "@/components/IndexPage";
import TagFilter from "@/components/TagFilter";
import { documentHref, projectsIndexHref, projectTagHref } from "@/lib/routes";
import type { FetchOptions } from "@/lib/sanity/live";
import { fetchPortfolioOptions, fetchProjects } from "@/lib/sanity/queries";
import { filterByTag, listTags } from "@/lib/tags";
import { siteConfig } from "@/site.config";

const { projects } = siteConfig.modules;

/** Every project, or those with a tag. */
const ProjectIndex = async ({
  tagSlug,
  ...options
}: { tagSlug?: string } & FetchOptions) => {
  const [items, portfolio] = await Promise.all([
    fetchProjects(options),
    fetchPortfolioOptions(options.perspective),
  ]);
  const isImageCropped = portfolio?.imageShape !== "original";
  const tags = listTags(items);
  const currentTag = tags.find(({ slug }) => slug === tagSlug);
  if (tagSlug !== undefined && !currentTag) {
    notFound();
  }

  const shownItems = currentTag ? filterByTag(items, currentTag.slug) : items;
  return (
    <IndexPage
      description={projects.description}
      emptyMessage="No projects yet."
      filters={
        <TagFilter
          all={{
            label: "All projects",
            href: projectsIndexHref,
            isCurrent: !currentTag,
          }}
          currentSlug={currentTag?.slug}
          label="Project categories"
          tagHref={projectTagHref}
          tags={tags}
        />
      }
      isEvenHeight={isImageCropped}
      isFullWidth={portfolio?.isFullWidth ?? false}
      title={
        currentTag ? `${projects.title}: ${currentTag.name}` : projects.title
      }
    >
      {shownItems.map((project) => {
        const href = documentHref(project._type, project.path);
        return (
          <ContentCard
            heading="h2"
            image={project.coverImage}
            isImageCropped={isImageCropped}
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
export default ProjectIndex;
