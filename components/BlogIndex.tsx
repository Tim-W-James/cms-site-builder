import Link from "next/link";
import { notFound } from "next/navigation";
import ContentCard from "@/components/ContentCard";
import IndexPage from "@/components/IndexPage";
import TagList from "@/components/TagList";
import { countPages, filterByTag, listTags, postsOnPage } from "@/lib/blog";
import { formatDate } from "@/lib/date";
import {
  blogIndexHref,
  blogPageHref,
  blogTagHref,
  documentHref,
} from "@/lib/routes";
import type { FetchOptions } from "@/lib/sanity/live";
import { fetchPosts } from "@/lib/sanity/queries";
import { siteConfig } from "@/site.config";

const { blog } = siteConfig.modules;

const Pagination = ({
  page,
  pageCount,
}: {
  page: number;
  pageCount: number;
}) => (
  <nav
    aria-label="Blog pages"
    className="mt-10 flex items-center justify-between gap-4"
  >
    <div className="flex-1">
      {page > 1 ? (
        <Link
          className="text-primary underline"
          href={blogPageHref(page - 1)}
          rel="prev"
        >
          Newer posts
        </Link>
      ) : null}
    </div>
    <p className="text-muted-foreground text-sm">
      Page {page} of {pageCount}
    </p>
    <div className="flex-1 text-right">
      {page < pageCount ? (
        <Link
          className="text-primary underline"
          href={blogPageHref(page + 1)}
          rel="next"
        >
          Older posts
        </Link>
      ) : null}
    </div>
  </nav>
);

/** A page of blog posts, or every post with a tag. */
const BlogIndex = async ({
  page = 1,
  tagSlug,
  ...options
}: { page?: number; tagSlug?: string } & FetchOptions) => {
  const posts = await fetchPosts(options);
  const tags = listTags(posts);
  const currentTag = tags.find(({ slug }) => slug === tagSlug);
  const pageCount = countPages(posts);
  if (page > pageCount || (tagSlug !== undefined && !currentTag)) {
    notFound();
  }

  const shownPosts = currentTag
    ? filterByTag(posts, currentTag.slug)
    : postsOnPage(posts, page);
  return (
    <IndexPage
      description={blog.description}
      emptyMessage="No posts yet."
      filters={
        tags.length > 0 ? (
          <nav aria-label="Blog topics">
            <TagList
              tags={[
                {
                  key: "",
                  label: "All posts",
                  href: blogIndexHref,
                  isCurrent: !currentTag && page === 1,
                },
                ...tags.map(({ name, slug }) => ({
                  key: slug,
                  label: name,
                  href: blogTagHref(slug),
                  isCurrent: slug === currentTag?.slug,
                })),
              ]}
            />
          </nav>
        ) : null
      }
      pagination={
        !currentTag && pageCount > 1 ? (
          <Pagination page={page} pageCount={pageCount} />
        ) : null
      }
      title={currentTag ? `${blog.title}: ${currentTag.name}` : blog.title}
    >
      {shownPosts.map((post) => {
        const href = documentHref(post._type, post.path);
        return (
          <ContentCard
            image={post.coverImage}
            key={post._id}
            meta={formatDate(post.publishedAt)}
            title={post.title}
            to={href ? { kind: "internal", href } : null}
          >
            {post.summary ? <p>{post.summary}</p> : null}
          </ContentCard>
        );
      })}
    </IndexPage>
  );
};
export default BlogIndex;
