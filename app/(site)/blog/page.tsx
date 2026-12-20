import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogIndex from "@/components/BlogIndex";
import DraftAware from "@/components/DraftAware";
import { buildIndexMetadata } from "@/lib/metadata";
import { fetchSettings } from "@/lib/sanity/queries";
import { siteConfig } from "@/site.config";

const { blog } = siteConfig.modules;

export const generateMetadata = async (): Promise<Metadata> =>
  buildIndexMetadata({
    settings: await fetchSettings(),
    title: blog.title,
    description: blog.description,
    path: "blog",
  });

const BlogPage = () => {
  if (!blog.enabled) {
    notFound();
  }
  return <DraftAware render={(options) => <BlogIndex {...options} />} />;
};
export default BlogPage;
