# Client-specific code

Code that only one client's site needs lives here, so `pnpm template:update`
can merge template changes without conflicts. Keep template files untouched
where possible; register client code through the extension points below. If
several clients need the same change, make it in the template instead.

## Adding a section

1. Create `client/sections/<name>/schema.ts` with `defineType({ type: "object", … })`.
   Reuse the helpers in [`sections/fields.ts`](../sections/fields.ts)
   (`headingField`, `buttonsField`, …) and give every field a plain-English
   `description`. End `fields` with `...sharedFields()`, which adds the link
   name, hiding and Appearance options.
2. Add the schema to `clientSectionSchemaTypes` in
   [`sections/schemaTypes.ts`](sections/schemaTypes.ts).
3. Run `pnpm sanity:typegen`.
4. Create `client/sections/<name>/Section.tsx`, typed with
   `SectionProps<"<name>">` from [`sections/types.ts`](../sections/types.ts).
   Wrap the content in `SectionShell` so the Appearance options work; add
   `isCentered` if the content is centred. Use
   [`itemHeading`](../sections/itemHeading.ts) for the headings of items, so
   heading levels aren't skipped when the section has no heading.
5. Add the component to `clientSectionComponents` in
   [`sections/components.ts`](sections/components.ts). Type-checking fails
   until every section has a component.
6. If the section has links, references or rich text, add a conditional
   projection to [`sections/queries.ts`](sections/queries.ts), then run
   `pnpm sanity:typegen` again.
7. Optionally add a `public/studio/sections/<name>.svg` preview (400×250) for
   the Studio's insert menu.

## Adding other schema types

Add document or object types to `clientSchemaTypes` in
[`schemaTypes.ts`](schemaTypes.ts). New document types appear in the Studio's
content list automatically, after the template's own.
