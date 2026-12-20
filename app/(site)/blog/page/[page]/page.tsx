import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import BlogIndex from "@/components/BlogIndex";
import DraftAware from "@/components/DraftAware";
import { parsePageNumber } from "@/lib/blog";
import { buildIndexMetadata } from "@/lib/metadata";
import { fetchBlogPageParams } from "@/lib/pageParams";
import { blogIndexHref } from "@/lib/routes";
import { fetchSettings } from "@/lib/sanity/queries";
import { siteConfig } from "@/site.config";

const { blog } = siteConfig.modules;

export const generateStaticParams = fetchBlogPageParams;

export const generateMetadata = async ({
  params,
}: PageProps<"/blog/page/[page]">): Promise<Metadata> => {
  const { page } = await params;
  return buildIndexMetadata({
    settings: await fetchSettings(),
    title: `${blog.title} – page ${page}`,
    description: blog.description,
    path: `blog/page/${page}`,
  });
};

/** The second and later pages of the blog; the first is `/blog`. */
const BlogNumberedPage = async ({ params }: PageProps<"/blog/page/[page]">) => {
  const page = parsePageNumber((await params).page);
  if (!blog.enabled || page === null) {
    notFound();
  }
  if (page === 1) {
    permanentRedirect(blogIndexHref);
  }
  return (
    <DraftAware render={(options) => <BlogIndex page={page} {...options} />} />
  );
};
export default BlogNumberedPage;
