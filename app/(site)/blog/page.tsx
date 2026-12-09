import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContentCard from "@/components/ContentCard";
import DraftAware from "@/components/DraftAware";
import IndexPage from "@/components/IndexPage";
import { formatDate } from "@/lib/date";
import { buildPageMetadata } from "@/lib/metadata";
import { documentHref } from "@/lib/routes";
import type { FetchOptions } from "@/lib/sanity/live";
import { fetchPosts, fetchSettings } from "@/lib/sanity/queries";
import { siteConfig } from "@/site.config";

const { blog } = siteConfig.modules;

export const generateMetadata = async (): Promise<Metadata> =>
  buildPageMetadata({
    settings: await fetchSettings(),
    pageTitle: blog.title,
    seo: {
      title: null,
      description: blog.description,
      image: null,
      noIndex: null,
    },
    path: "blog",
  });

const PostList = async (options: FetchOptions) => {
  const posts = await fetchPosts(options);
  return (
    <IndexPage
      description={blog.description}
      emptyMessage="No posts yet."
      title={blog.title}
    >
      {posts.map((post) => {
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

const BlogPage = () => {
  if (!blog.enabled) {
    notFound();
  }
  return <DraftAware render={(options) => <PostList {...options} />} />;
};
export default BlogPage;
