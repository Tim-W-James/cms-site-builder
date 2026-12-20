import Link from "next/link";
import type { ReactNode } from "react";
import { findNeighbours } from "@/lib/projects";
import { documentHref } from "@/lib/routes";
import type { FetchOptions } from "@/lib/sanity/live";
import { fetchProjects } from "@/lib/sanity/queries";

type Project = Awaited<ReturnType<typeof fetchProjects>>[number];

const NeighbourLink = ({
  project,
  label,
  rel,
}: {
  project: Project;
  label: ReactNode;
  rel: "prev" | "next";
}) => {
  const href = documentHref(project._type, project.path);
  return href ? (
    <Link className="group block" href={href} rel={rel}>
      <span className="block text-muted-foreground text-sm">{label}</span>
      <span className="text-primary group-hover:underline">
        {project.title}
      </span>
    </Link>
  ) : null;
};

/** Links to the projects before and after this one in the portfolio. */
const ProjectNeighbours = async ({
  path,
  ...options
}: { path: string } & FetchOptions) => {
  const { previous, next } = findNeighbours(await fetchProjects(options), path);
  return previous || next ? (
    <nav
      aria-label="More projects"
      className="mx-auto mt-8 flex w-full max-w-5xl justify-between gap-8 px-4"
    >
      <div className="flex-1">
        {previous ? (
          <NeighbourLink
            label="Previous project"
            project={previous}
            rel="prev"
          />
        ) : null}
      </div>
      <div className="flex-1 text-right">
        {next ? (
          <NeighbourLink label="Next project" project={next} rel="next" />
        ) : null}
      </div>
    </nav>
  ) : null;
};
export default ProjectNeighbours;
