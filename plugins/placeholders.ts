import type { SanityClient } from "@sanity/client";
import type { SanityDocument } from "sanity";
import { starterPlaceholders } from "@/seed/starterPlaceholders";

export type Placeholder = {
  text: string;
  /** Where it is in the document, as the Studio's edit links expect. */
  path: string;
};

export type DocumentPlaceholders = {
  document: SanityDocument;
  placeholders: Placeholder[];
};

const placeholderTexts: ReadonlySet<string> = new Set(
  Object.values(starterPlaceholders),
);

/** The types with placeholders in the starter, in the order they're listed. */
const typeNames = ["settings", "home", "page", "announcement"];

const documentsQuery = "*[_type in $typeNames] | order(title asc)";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Hidden sections and an announcement that's off, which visitors can't see. */
const isSwitchedOff = (value: Record<string, unknown>) =>
  value.isHidden === true || value.isEnabled === false;

/** Every placeholder at any depth that visitors would see. */
export const findPlaceholders = (value: unknown, path = ""): Placeholder[] => {
  if (typeof value === "string") {
    return placeholderTexts.has(value.trim()) ? [{ text: value, path }] : [];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item: unknown, index) => {
      const key =
        isRecord(item) && typeof item._key === "string"
          ? `_key=="${item._key}"`
          : index;
      return findPlaceholders(item, `${path}[${key}]`);
    });
  }
  if (!isRecord(value) || isSwitchedOff(value)) {
    return [];
  }
  return Object.entries(value).flatMap(([field, fieldValue]) =>
    findPlaceholders(fieldValue, path ? `${path}.${field}` : field),
  );
};

/** The documents that still have placeholders, counting drafts as replaced. */
export const loadPlaceholders = async (
  client: SanityClient,
): Promise<DocumentPlaceholders[]> => {
  const documents = await client.fetch<SanityDocument[]>(
    documentsQuery,
    { typeNames },
    { perspective: "drafts" },
  );
  return typeNames
    .flatMap((typeName) => documents.filter(({ _type }) => _type === typeName))
    .map((document) => ({
      document,
      placeholders: findPlaceholders(document),
    }))
    .filter(({ placeholders }) => placeholders.length > 0);
};
