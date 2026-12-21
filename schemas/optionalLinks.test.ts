import {
  createSchema,
  type InitialValueResolverContext,
  isArraySchemaType,
  isObjectSchemaType,
  type SchemaType,
} from "sanity";
import { resolveInitialValueForType } from "sanity/_dangerously_use_private_internals_that_do_not_follow_semver";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { schemaTypes } from "@/schemas/schemaTypes";

/** How deeply the Studio fills in nested fields. */
const maxDepth = 10;

const schema = createSchema({ name: "test", types: schemaTypes });

/** Every type nested anywhere in the schema, including inside rich text. */
const collectTypes = (
  type: SchemaType,
  seen = new Set<SchemaType>(),
): Set<SchemaType> => {
  if (seen.has(type)) {
    return seen;
  }
  seen.add(type);
  const nested = [
    ...(isObjectSchemaType(type) ? type.fields.map((field) => field.type) : []),
    ...(isArraySchemaType(type) ? type.of : []),
  ];
  for (const child of nested) {
    collectTypes(child, seen);
  }
  return seen;
};

const typesByName = new Map(
  schemaTypes.flatMap(({ name }) => {
    const type = schema.get(name);
    return type
      ? [...collectTypes(type)].map((nested) => [nested.name, nested] as const)
      : [];
  }),
);

/** What the Studio fills in when an editor creates one. */
const createInitialValue = (name: string) => {
  const type = typesByName.get(name);
  if (!type) {
    throw new Error(`There's no "${name}" in the schema`);
  }
  return resolveInitialValueForType(
    type,
    {},
    maxDepth,
    {} as InitialValueResolverContext,
  );
};

describe("links in new content", () => {
  // Sanity schedules this work with the browser's `window`
  beforeAll(() => {
    vi.stubGlobal("window", globalThis);
    return () => vi.unstubAllGlobals();
  });

  it.each([
    "project",
    "card",
    "inlineIcon",
  ])("are left out of a new %s, where they're optional", async (name) => {
    const value = await createInitialValue(name);

    expect(value?.link).toBeUndefined();
  });

  it.each([
    ["button", "link.type"],
    ["navLink", "link.type"],
    ["redirect", "to.type"],
  ])("start as a page link in a new %s, where they're required", async (name, path) => {
    const value = await createInitialValue(name);

    expect(value).toHaveProperty(path, "page");
  });
});
