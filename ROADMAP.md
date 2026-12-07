# Template Roadmap

Plan for turning this repo into a reusable starter for SEO-optimised promotional
sites (blogs, portfolios, résumés) that non-technical clients manage in Sanity
Studio. Written for agents and developers picking up the work.

## Goals

1. **Fast client setup.** Branding (colours, fonts, logo, favicon) is
   configured in the Studio. Per-client code is limited to optional custom
   sections in `client/`.
2. **Simple editing.** A client can create a page, add it to the menu and
   publish without help. Advanced Studio features are hidden unless a user
   switches them on.
3. **SEO by default.** Correct metadata, structured data, sitemap, redirects
   and no indexing of preview deployments. Studio copy sets honest
   expectations about search engines and social caches.
4. **As much generic code as possible.** Sections, link handling, theming and
   modules live in the template so client forks can merge upstream changes.

## How to work on this plan

- Work through phases in order. Within a phase, tasks may be reordered. Tick a
  task (`[x]`) only when its acceptance criteria hold and verification passes.
- Add a short note under a task when an implementation choice differs from the
  plan, and update the relevant decision if it changes.
- Verification for every task: `pnpm type-check`, `pnpm lint`, `pnpm test`, and
  `pnpm build` (needs `.env.local`; see [SANITY.md](SANITY.md)). After any
  schema or `defineQuery` change, run `pnpm sanity:typegen` and commit
  `schema.json` and `sanity.types.ts`.
- Do not start dev servers or drive a browser unless the user asks. Say what
  you could not verify, such as visual output.

### Conventions

- pnpm only. Biome for lint and format (`pnpm lint:fix`).
- `type` over `interface`, no `any`, small pure functions, early returns.
- Registries of schema-to-component mappings are type-checked with
  `satisfies`, following
  [PortableTextRenderer.tsx](components/portableText/PortableTextRenderer.tsx).
- Values from Sanity used for logic (enums, URLs, file names) go through
  `stegaClean`. Metadata, routes and URLs use `sanityFetchClean`.
- Studio copy is plain English for non-technical editors. Every field a client
  sees has a `description`. Australian spelling in prose; platform spelling in
  code.
- Validation that guides rather than blocks (lengths, missing descriptions)
  uses `.warning()`, not errors.

## Decisions

Resolved with the user on 2026-12-07 unless marked _assumed_.

| ID  | Decision |
| --- | -------- |
| D1  | **Styling: Tailwind CSS v4.** Remove `bootstrap` and `react-bootstrap`. Theme tokens are CSS custom properties referenced from `@theme`, so they can be set at runtime from Sanity. Rich text uses `@tailwindcss/typography`. |
| D2  | **No content migration.** No client datasets exist yet. Rename types and restructure fields freely, without `sanity migration` scripts. |
| D3  | **Advanced mode is a per-user toggle** in the Studio, persisted in `localStorage`; toggling reloads the Studio. A single `isAdvancedMode()` helper gates tools, structure items, fields and document actions. It is a UX filter, not a security boundary: permissions are unchanged. |
| D4  | **Modules: blog and portfolio**, each switched on or off in a code-level `site.config.ts`. Developer-controlled, not a CMS setting. |
| D5  | _Assumed:_ interactive UI (mobile menu, dropdowns, accordions) uses native HTML (`<details>`, `popover`) plus minimal client components. No headless UI library unless a concrete gap appears. |
| D6  | _Assumed:_ redirects are captured by a custom Publish action when a published page's path changes, and resolved in the dynamic route before `notFound()`. No proxy/middleware fetch per request. |
| D7  | _Assumed:_ themes are presets by default (colour scheme plus font pairing). Custom colours and fonts are advanced-mode fields. Colour mode is light, dark or system. |
| D8  | _Assumed:_ fonts come from a curated list declared with `next/font/google` (`preload: false`). Only the selected font downloads. |
| D9  | _Assumed:_ client-specific code (custom sections, schema extensions) lives in `client/` and is registered through the template's registries, keeping upstream merges clean. |

**Out of scope for now:** contact form backend, internationalisation, analytics
configuration in the CMS.

---

## Phase 1: Foundations

- [x] **1.1 Separate root layouts for the site and the Studio.** `app/(site)/layout.tsx`
  owns `<html>`/`<body>`, site CSS and fonts. `app/studio/layout.tsx` is a bare
  root layout.
  - Acceptance: the Studio loads no site CSS. `app/(site)/not-found.tsx`
    renders inside the site chrome. Unmatched URLs outside `(site)` routes are
    handled by `global-not-found.tsx`.
  - Note: `global-not-found.tsx` requires `experimental.globalNotFound` in
    `next.config.ts`. Sanity UI resets body margins itself, so the Studio layout
    needs no CSS.
- [x] **1.2 No indexing of non-production deployments.** When `VERCEL_ENV` is
  set and is not `production`, `robots.txt` disallows everything and pages emit
  `noindex`. Read the environment through `lib/env/server.ts`.
- [x] **1.3 Migrate to Tailwind v4.** Add `tailwindcss` and
  `@tailwindcss/postcss`, plus `@tailwindcss/typography`. Remove Bootstrap.
  Port `Nav` (accessible mobile toggle and dropdowns per D5), `Footer`,
  `AlertBanner`, `CmsPage` and the Portable Text components.
  - Theme tokens (`--color-primary`, `--color-background`, `--color-foreground`,
    `--font-body`, `--font-heading`, …) are declared once in
    `app/(site)/globals.css` with neutral defaults, ready for Phase 4.
  - Acceptance: no `bootstrap` imports remain. Layout, nav (desktop and mobile)
    and rich text are styled.
  - Note: theme tokens are `--theme-*` custom properties on `:root`, mapped
    into Tailwind by `@theme inline` in
    [globals.css](app/(site)/globals.css). Phase 4 overrides `--theme-*` only.
    `prose-theme` maps rich-text colours onto the tokens; `site-container` sets
    the shared page width.
  - Note: `@tailwindcss/typography` pins `postcss-selector-parser@6.0.10`
    (moderate advisory GHSA-rj75-hqrm-r3gf, quadratic parsing). It runs only at
    build time on our own CSS. Remove the pin once upstream updates, or add a
    pnpm override.
  - Not yet checked visually: no dev server has been run.

## Phase 2: Content model

- [x] **2.1 Shared objects.**
  - `link`: a discriminated union of internal page, external URL, file, email
    and phone. Pair it with a pure `resolveLink()` and one `<SmartLink>`
    component, used by the nav, buttons and rich text.
  - `seo`: title override, description (`text`, warn above 160 characters),
    share image, and `noIndex` (advanced only).
  - Note: `resolveLink` lives in [lib/link.ts](lib/link.ts) and `SmartLink` in
    [components/SmartLink.tsx](components/SmartLink.tsx). GROQ projects links
    with the `linkFields` fragment in
    [queries.ts](lib/sanity/queries.ts). File links open the file rather than
    forcing a download.
  - Note: `noIndex` is visible to every editor until Phase 5 gates it.
- [x] **2.2 `page` document** (renames `pages`).
  - Tabs: _Content_ (default) and _Search & sharing_.
  - `title` drives the `<h1>` and the browser tab. `path` sits under the title.
    `sections[]` replaces `content.body`; it starts with a single `richText`
    section, and Phase 3 adds more.
  - Path validation: lowercase-hyphen pattern, no `/`, and none of the reserved
    names (`studio`, `api`, `blog`, `projects`, `files`, `sitemap.xml`,
    `robots.txt`, `opengraph-image`).
  - Custom slug input that fills from the title until the page is first
    published, then locks behind a "changing this breaks links" warning.
  - The list preview shows `/path` as the subtitle.
  - Note: path rules are in [lib/pagePath.ts](lib/pagePath.ts) (unit tested).
    The field factory and input are in
    [schemas/fields/](schemas/fields/). `PathInput` hasn't been tried in a
    running Studio yet.
- [x] **2.3 `home` singleton** (renames `index`): `title`, `sections[]`, `seo`.
- [x] **2.4 Menu.** The `navigation` items become `navLink | navGroup { label,
  links: navLink[] }`. Home is an ordinary item rather than hard-coded. Pages
  get a validation warning when no menu item references them: "This page isn't
  in the menu; visitors can only reach it through links".
  - Note: link labels fall back to the page title. The document is titled
    "Menu" (part of 5.4). There's no default Home item: a reference to a Home
    Page that doesn't exist yet would block publishing, so the field
    description suggests adding one.
- [x] **2.5 Rich text.**
  - Styles: normal, h2, h3, h4, blockquote.
  - Annotations: the shared `link` object, which covers internal page links.
  - Image block: hotspot, required alt text with an explanation of why, caption,
    and a size preset (small, medium, large or full) replacing pixel width.
  - File block: kept.
- [x] **2.6 Settings.**
  - Tabs: General, Branding, Contact & social, SEO (advanced).
  - No placeholder `initialValue`s on required fields; use `placeholder`.
  - Description is a `text` field with warnings rather than errors.
  - Social links: an array of `{ platform, url }`.
- [x] **2.7 Singletons.** Evaluate Sanity's native `document.singletons`
  (available in 6.25). If it covers new-document filtering and actions, delete
  `plugins/singeton.ts` and simplify the structure.
  - Note: native singletons, plus `S.listItem().singleton(id)` in
    [plugins/structure.ts](plugins/structure.ts). Native singletons don't remove
    document actions, so `sanity.config.ts` drops Delete, Duplicate and
    Unpublish for them (part of 5.6).
- [x] **2.8 Queries and rendering.** Update the GROQ queries, metadata, sitemap
  and the Presentation `resolve` config for the renamed types. Regenerate types.
  - Note: the sitemap now excludes `seo.noIndex` pages and includes the home
    page's `lastModified` (part of 6.4). OG image routes render the uploaded
    share image (page or Settings default) when there is one.
  - Note: documents created with the old schema (`index`, `pages`, old menu
    items, `brandLogo`) are no longer read and need re-entering.

## Phase 3: Sections (page builder)

- [ ] **3.1 Section registry.** `sections/<name>/schema.ts` and
  `sections/<name>/Section.tsx`. A registry maps `_type` to its component,
  using `satisfies` against the generated types. Client sections register from
  `client/sections` (D9).
  - Started in Phase 2: [sections/schemaTypes.ts](sections/schemaTypes.ts)
    lists schemas and [sections/Sections.tsx](sections/Sections.tsx) maps each
    `_type` to its component through a mapped type, so a section without a
    component fails type-checking. Remaining: `client/` registration, and
    confirming the generic `SectionView` still type-checks once there are
    several section types.
- [ ] **3.2 Shared section options:** background (default, muted, primary) and
  width (narrow, normal, wide) as enums. No free-form styling.
- [ ] **3.3 Visual insert menu:** `options.insertMenu` with a grid view and
  preview images in `public/studio/sections/`.
- [ ] **3.4 Sections.**
  - **Hero:** heading, subheading, image, up to two buttons, layout variant.
  - **Rich text.**
  - **Image with text:** image on the left or right.
  - **Card grid:** manual cards, or projects/posts once Phase 7 lands.
  - **Call to action.**
  - **Gallery.**
  - **Testimonials.**
  - **FAQ:** `<details>` accordion.
  - **Video embed:** YouTube or Vimeo behind a click-to-load facade.
  - **Timeline / experience.**
  - **Contact details:** from settings.

## Phase 4: Theming

- [x] **4.1 Test runner.** Add Vitest when the first pure logic below lands.
  Check its maintenance and advisories first.
  - Note: added in Phase 2 for the path and link logic. Run with `pnpm test`.
    The config is `vitest.config.mts`.
- [ ] **4.2 `theme` field in settings (Branding tab).**
  - A preset (radio input with swatches; 6–8 presets) and colour mode (light,
    dark or system).
  - Advanced mode adds custom colours (primary, accent, background,
    foreground) and heading/body fonts.
- [ ] **4.3 `themeToCss(theme)`:** a pure function that emits CSS custom
  properties for light and dark. Inject it in the site layout. Unit tested.
- [ ] **4.4 Contrast validation:** a pure WCAG contrast function. Warn below AA
  (4.5:1) for text on background and on primary. Unit tested.
- [ ] **4.5 Fonts (D8).**
  - `lib/theme/fontOptions.ts`: plain data, safe for the Studio bundle.
  - `app/(site)/fonts.ts`: maps each option to a `next/font` instance, typed
    `satisfies Record<FontKey, NextFont>`.
- [ ] **4.6 Settings-driven branding:**
  - favicon (settings image, falling back to the logo)
  - `app/manifest.ts`
  - `generateViewport` theme colour
  - OG image colours, font and logo
  - `<html lang>` from settings

## Phase 5: Studio UX

- [ ] **5.1 Advanced mode toggle (D3).** A Studio navbar switch writes to
  `localStorage` and reloads. `isAdvancedMode()` reads it safely, falling back
  to `false` when storage is unavailable.
- [ ] **5.2 Gate advanced features:** the Vision tool, redirects, raw type
  lists, SEO overrides, `noIndex`, custom theme colours and fonts, and the
  Search Console field.
- [ ] **5.3 Disable confusing workspace features:** releases, scheduled drafts,
  media library, announcements, comments. Verify the option names against the
  installed `sanity` typings.
- [ ] **5.4 Tools and structure.**
  - Presentation comes first, titled "Edit website".
  - Structure groups: Pages (Home, pages), Blog, Portfolio, then Menu and
    Settings.
  - Rename "Navigation" to "Menu".
- [ ] **5.5 Help tool:** a short guide (create a page, add it to the menu,
  publish) plus the expectations in 6.7.
- [ ] **5.6 Document actions:** no Delete or Duplicate on singletons. The
  delete confirmation for pages suggests adding a redirect.
- [ ] **5.7 Studio branding:** icon and logo.
- [ ] **5.8 Copy audit:** every client-visible field and type has a plain-English
  `description`.

## Phase 6: SEO

- [ ] **6.1 Search result preview input** on `seo`, showing the title, URL and
  description cut off the way Google does. No third-party dependency.
- [ ] **6.2 Redirects (D6).**
  - A `redirect` type (advanced).
  - A Publish action that creates a redirect when a published page's path
    changes.
  - Redirects are resolved in `[path]` with `permanentRedirect` before
    `notFound()`.
- [ ] **6.3 Structured data (JSON-LD).**
  - `WebSite`, plus `Person` or `Organization` from a settings choice.
  - `sameAs` from the social links.
  - `BreadcrumbList`.
- [ ] **6.4 Indexing controls.** Per-page `noIndex`, which also excludes the
  page from the sitemap. Add the home page's `lastModified` to the sitemap.
- [ ] **6.5 Search Console verification field** (advanced), feeding
  `metadata.verification.google`.
- [ ] **6.6 Stable file URLs:** `/files/[name]` serves the latest asset for a
  named file, so links to things like a CV survive file replacement.
- [ ] **6.7 Expectation-setting copy** in field descriptions and the Help tool:
  - Google refreshes results days to weeks after changes and may rewrite
    descriptions.
  - Social previews are cached; link to LinkedIn Post Inspector and the
    Facebook Sharing Debugger.
  - Drafts versus published: nothing is live until Publish.
  - Changing a page's path or deleting a page affects search results and
    shared links.
  - Replacing a file changes its URL unless it uses a stable file URL.
  - `noIndex` doesn't remove a page from results immediately.

## Phase 7: Modules (D4)

- [ ] **7.1 `site.config.ts`:** `features: { blog: boolean; projects: boolean }`
  controls schema registration, Studio structure, routes (`notFound()` when a
  module is off), the sitemap and menu link options.
- [ ] **7.2 Blog.**
  - A `post` type (title, path, date, excerpt, cover image, tags, rich text).
  - `/blog` and `/blog/[slug]` routes, plus `/blog/rss.xml`.
  - `BlogPosting` JSON-LD and a "latest posts" section.
- [ ] **7.3 Portfolio.**
  - A `project` type.
  - `/projects` and `/projects/[slug]` routes.
  - The card grid can use projects as its source.

## Phase 8: Documentation and handover

- [ ] **8.1 Client setup checklist** in SANITY.md:
  - environment variables
  - deploying the revalidation Function (standard, not optional: without it,
    published changes can stay stale)
  - Search Console and sitemap submission
  - inviting the client as an editor
  - choosing a theme
- [ ] **8.2 README:** replace the roadmap section with a link to this file, and
  document `client/` and `site.config.ts`.
