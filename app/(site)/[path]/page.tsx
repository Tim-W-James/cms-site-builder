import type { Metadata } from "next";
import CmsPage from "@/components/CmsPage";
import JsonLd from "@/components/JsonLd";
import { getServerEnv } from "@/lib/env/server";
import { breadcrumbJsonLd } from "@/lib/jsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { fetchPageParams } from "@/lib/pageParams";
import { fetchPageMeta, fetchSettings } from "@/lib/sanity/queries";

export const generateStaticParams = fetchPageParams;

export const generateMetadata = async ({
  params,
}: PageProps<"/[path]">): Promise<Metadata> => {
  const { path } = await params;
  const [settings, pageMeta] = await Promise.all([
    fetchSettings(),
    fetchPageMeta(path),
  ]);
  return buildPageMetadata({
    settings,
    seo: pageMeta?.seo,
    pageTitle: pageMeta?.title,
    path,
  });
};

const PathPage = async ({ params }: PageProps<"/[path]">) => {
  const { path } = await params;
  const [settings, pageMeta] = await Promise.all([
    fetchSettings(),
    fetchPageMeta(path),
  ]);
  return (
    <>
      {pageMeta?.title ? (
        <JsonLd
          data={breadcrumbJsonLd({
            siteUrl: getServerEnv().siteUrl,
            siteName: settings.title ?? "Title",
            crumbs: [{ name: pageMeta.title, path }],
          })}
        />
      ) : null}
      <CmsPage path={path} />
    </>
  );
};
export default PathPage;
