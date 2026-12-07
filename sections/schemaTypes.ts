import { defineArrayMember, defineField } from "sanity";
import richTextSection from "@/sections/richText/schema";

/** Schema types for every section an editor can add to a page. */
export const sectionSchemaTypes = [richTextSection];

/** The page builder field shared by the home page and pages. */
export const sectionsField = (group?: string) =>
  defineField({
    name: "sections",
    title: "Page content",
    description:
      "The page is built from sections, shown top to bottom. Use Add item to add one, and drag to reorder.",
    type: "array",
    group,
    of: sectionSchemaTypes.map(({ name }) => defineArrayMember({ type: name })),
  });
