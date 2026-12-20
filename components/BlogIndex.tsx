import Link from "next/link";
import { notFound } from "next/navigation";
import ContentCard from "@/components/ContentCard";
import DateText from "@/components/DateText";
import IndexPage from "@/components/IndexPage";
import TagFilter from "@/components/TagFilter";
import { countPages, postsOnPage } from "@/lib/blog";
import {
  blogIndexHref,
  blogPageHref,
  blogTagHref,
  documentHref,
} from "@/lib/routes";
import type { FetchOptions } from "@/lib/sanity/live";
import { fetchPosts } from "@/lib/sanity/queries";
import { filterByTag, listTags } from "@/lib/tags";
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
        <TagFilter
          all={{
            label: "All posts",
            href: blogIndexHref,
            isCurrent: !currentTag && page === 1,
          }}
          currentSlug={currentTag?.slug}
          label="Blog topics"
          tagHref={blogTagHref}
          tags={tags}
        />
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
            heading="h2"
            image={post.coverImage}
            key={post._id}
            meta={
              post.publishedAt ? <DateText isoDate={post.publishedAt} /> : null
            }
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
