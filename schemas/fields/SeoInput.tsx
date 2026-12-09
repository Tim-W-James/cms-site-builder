import { Card, Stack, Text } from "@sanity/ui";
import { useEffect, useState } from "react";
import { type ObjectInputProps, useClient, useFormValue } from "sanity";
import { publicEnv } from "@/lib/env/public";
import { documentTitle, truncateSnippet } from "@/lib/seo";

const maxTitleLength = 60;
const maxDescriptionLength = 160;

const settingsQuery = `*[_id == "settings"][0]{title, description}`;

type SiteDefaults = { title?: string | null; description?: string | null };

const readString = (value: unknown, key: string) => {
  if (typeof value !== "object" || value === null || !(key in value)) {
    return;
  }
  const field: unknown = Object.entries(value).find(
    ([name]) => name === key,
  )?.[1];
  return typeof field === "string" && field ? field : undefined;
};

/**
 * The usual search fields, beneath a preview of how the page may look in
 * Google, so editors see the effect of their title and description.
 */
const SeoInput = (props: ObjectInputProps) => {
  const { value, renderDefault } = props;
  const documentType = useFormValue(["_type"]);
  const pageTitle = useFormValue(["title"]);
  const path = useFormValue(["path", "current"]);
  const client = useClient({ apiVersion: publicEnv.apiVersion });
  const [siteDefaults, setSiteDefaults] = useState<SiteDefaults | null>(null);

  useEffect(() => {
    let isCurrent = true;
    client
      .fetch<SiteDefaults | null>(settingsQuery)
      .then((defaults) => {
        if (isCurrent) {
          setSiteDefaults(defaults);
        }
      })
      .catch(() => undefined);
    return () => {
      isCurrent = false;
    };
  }, [client]);

  const isHome = documentType === "home";
  const title = documentTitle({
    siteTitle: siteDefaults?.title ?? "Your website",
    seoTitle: readString(value, "title"),
    pageTitle: typeof pageTitle === "string" ? pageTitle : undefined,
    isHome,
  });
  const description =
    readString(value, "description") ?? siteDefaults?.description ?? "";
  // The Studio runs on the website's own domain
  const host = globalThis.location?.host ?? "yoursite.com";
  const address =
    isHome || typeof path !== "string" ? host : `${host} › ${path}`;

  return (
    <Stack gap={4}>
      <Card border padding={4} radius={2}>
        <Stack gap={3}>
          <Text muted size={1}>
            How this page may look in Google search results
          </Text>
          <Text size={1}>{address}</Text>
          <Text size={3} style={{ color: "#1a0dab" }}>
            {truncateSnippet(title, maxTitleLength)}
          </Text>
          <Text muted={!description} size={1}>
            {description
              ? truncateSnippet(description, maxDescriptionLength)
              : "No description yet, so Google will choose some text from the page."}
          </Text>
        </Stack>
      </Card>
      {renderDefault(props)}
    </Stack>
  );
};
export default SeoInput;
