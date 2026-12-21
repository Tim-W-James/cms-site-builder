import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/Article";
import DateText from "@/components/DateText";
import DraftAware from "@/components/DraftAware";
import JsonLd from "@/components/JsonLd";
import Prose from "@/components/portableText/Prose";
import { getServerEnv } from "@/lib/env/server";
import { assignHeadingIds } from "@/lib/headingIds";
import { blogPostingJsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { fetchPostParams } from "@/lib/pageParams";
import { blogTagHref } from "@/lib/routes";
import { shareImageUrl } from "@/lib/sanity/image";
import type { FetchOptions } from "@/lib/sanity/live";
import { fetchPost, fetchPostMeta, fetchSettings } from "@/lib/sanity/queries";
import { toTags } from "@/lib/tags";
import { siteConfig } from "@/site.config";

const { blog } = siteConfig.modules;

export const generateStaticParams = fetchPostParams;

export const generateMetadata = async ({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> => {
  const { slug } = await params;
  const [settings, post] = await Promise.all([
    fetchSettings(),
    fetchPostMeta(slug),
  ]);
  return buildPageMetadata({
    settings,
    seo: post?.seo
      ? { ...post.seo, description: post.seo.description ?? post.excerpt }
      : null,
    pageTitle: post?.title,
    path: `blog/${slug}`,
    publishedTime: post?.publishedAt,
  });
};

const PostContent = async ({
  slug,
  ...options
}: { slug: string } & FetchOptions) => {
  const post = await fetchPost(slug, options);
  if (!post) {
    notFound();
  }
  return (
    <Article
      image={post.coverImage}
      meta={post.publishedAt ? <DateText isoDate={post.publishedAt} /> : null}
      tags={toTags(post).map(({ name, slug }) => ({
        key: name,
        label: name,
        href: slug ? blogTagHref(slug) : undefined,
      }))}
      title={post.title}
    >
      <Prose
        hasHeadingLinks={post.hasHeadingLinks}
        headingIds={assignHeadingIds(post.content)}
        value={post.content}
      />
    </Article>
  );
};

const PostPage = async ({ params }: PageProps<"/blog/[slug]">) => {
  if (!blog.enabled) {
    notFound();
  }
  const { slug } = await params;
  const [settings, post] = await Promise.all([
    fetchSettings(),
    fetchPostMeta(slug),
  ]);
  const { siteUrl } = getServerEnv();
  const path = `blog/${slug}`;
  return (
    <>
      {post?.title ? (
        <>
          <JsonLd
            data={blogPostingJsonLd({
              siteUrl,
              path,
              title: post.title,
              description: post.seo?.description ?? post.excerpt,
              publishedAt: post.publishedAt,
              modifiedAt: post._updatedAt,
              imageUrl: shareImageUrl(post.seo?.image ?? post.coverImage),
            })}
          />
          <JsonLd
            data={breadcrumbJsonLd({
              siteUrl,
              siteName: settings.title ?? "Title",
              crumbs: [
                { name: blog.title, path: "blog" },
                { name: post.title, path },
              ],
            })}
          />
        </>
      ) : null}
      <DraftAware
        render={(options) => <PostContent slug={slug} {...options} />}
      />
    </>
  );
};
export default PostPage;
