import home from "@/schemas/documents/home";
import navigation from "@/schemas/documents/navigation";
import page from "@/schemas/documents/page";
import settings from "@/schemas/documents/settings";
import link from "@/schemas/objects/link";
import richText from "@/schemas/objects/richText";
import seo from "@/schemas/objects/seo";
import { sectionSchemaTypes } from "@/sections/schemaTypes";

/** Document types with exactly one document, whose id is the type name. */
export const singletonTypeNames = ["home", "navigation", "settings"] as const;

export const schemaTypes = [
  home,
  page,
  navigation,
  settings,
  link,
  seo,
  richText,
  ...sectionSchemaTypes,
];
