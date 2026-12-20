import { stegaClean } from "@sanity/client/stega";

/**
 * The projects either side of the one at `path`, in portfolio order. The first
 * project has no previous one and the last has no next one.
 */
export const findNeighbours = <Project extends { path?: string | null }>(
  projects: Project[],
  path: string,
): { previous?: Project; next?: Project } => {
  const index = projects.findIndex(
    (project) => stegaClean(project.path) === path,
  );
  return index === -1
    ? {}
    : { previous: projects[index - 1], next: projects[index + 1] };
};
