import { clientSchemaTypes } from "@/client/schemaTypes";
import announcement from "@/schemas/documents/announcement";
import branding from "@/schemas/documents/branding";
import home from "@/schemas/documents/home";
import navigation from "@/schemas/documents/navigation";
import page from "@/schemas/documents/page";
import post from "@/schemas/documents/post";
import project from "@/schemas/documents/project";
import projectOrder from "@/schemas/documents/projectOrder";
import redirect from "@/schemas/documents/redirect";
import settings from "@/schemas/documents/settings";
import sharedFile from "@/schemas/documents/sharedFile";
import button from "@/schemas/objects/button";
import imageWithAlt from "@/schemas/objects/imageWithAlt";
import link from "@/schemas/objects/link";
import richText from "@/schemas/objects/richText";
import sectionStyle from "@/schemas/objects/sectionStyle";
import seo from "@/schemas/objects/seo";
import simpleText from "@/schemas/objects/simpleText";
import theme from "@/schemas/objects/theme";
import { sectionSchemaTypes } from "@/sections/schemaTypes";

/** Document types with exactly one document, whose id is the type name. */
export const singletonTypeNames = [
  "home",
  "projectOrder",
  "navigation",
  "announcement",
  "branding",
  "settings",
] as const;

export const schemaTypes = [
  home,
  page,
  post,
  project,
  projectOrder,
  navigation,
  announcement,
  branding,
  settings,
  redirect,
  sharedFile,
  link,
  button,
  imageWithAlt,
  seo,
  richText,
  simpleText,
  sectionStyle,
  theme,
  ...sectionSchemaTypes,
  ...clientSchemaTypes,
];
