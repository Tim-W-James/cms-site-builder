import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogIndex from "@/components/BlogIndex";
import DraftAware from "@/components/DraftAware";
import { buildIndexMetadata } from "@/lib/metadata";
import { fetchBlogTagParams } from "@/lib/pageParams";
import { publishedFetchOptions } from "@/lib/sanity/live";
import { fetchPosts, fetchSettings } from "@/lib/sanity/queries";
import { listTags } from "@/lib/tags";
import { siteConfig } from "@/site.config";

const { blog } = siteConfig.modules;

export const generateStaticParams = fetchBlogTagParams;

export const generateMetadata = async ({
  params,
}: PageProps<"/blog/tags/[tag]">): Promise<Metadata> => {
  const { tag } = await params;
  const [settings, posts] = await Promise.all([
    fetchSettings(),
    fetchPosts(publishedFetchOptions),
  ]);
  const name = listTags(posts).find(({ slug }) => slug === tag)?.name ?? tag;
  return buildIndexMetadata({
    settings,
    title: `${blog.title}: ${name}`,
    description: `Posts about ${name}.`,
    path: `blog/tags/${tag}`,
  });
};

/** Every post with a tag. */
const BlogTagPage = async ({ params }: PageProps<"/blog/tags/[tag]">) => {
  if (!blog.enabled) {
    notFound();
  }
  const { tag } = await params;
  return (
    <DraftAware
      render={(options) => <BlogIndex tagSlug={tag} {...options} />}
    />
  );
};
export default BlogTagPage;
