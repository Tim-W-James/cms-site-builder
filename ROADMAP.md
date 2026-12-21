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
- Client projects pull changes from `main` with `pnpm template:update`, so keep
  `main` releasable. Mark a commit that needs action in client projects (a
  renamed schema field, environment variable or extension point) with `!`, e.g.
  `feat!: …`, and say what to do in the commit body; the command prints it.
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
| D7  | _Assumed:_ themes are presets by default (colour scheme plus font pairing). Custom colours (per colour mode), fonts and text styles are optional, collapsed fields available to every editor. Colour mode is light, dark or system. |
| D8  | _Assumed:_ fonts come from a curated list declared with `next/font/google` (`preload: false`). Only the selected font downloads. |
| D9  | _Assumed:_ client-specific code (custom sections, schema extensions) lives in `client/` and is registered through the template's registries, keeping upstream merges clean. |
| D10 | **Template updates are git merges** run by `pnpm template:update` ([scripts/updateTemplate.mts](scripts/updateTemplate.mts)). It links projects that were copied without history to the template commit they came from, so later updates are ordinary three-way merges. Generated files are rebuilt rather than merged. |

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
  - Tabs: General, Contact & social, SEO (advanced).
  - Note: the logo, favicon and theme are in their own `branding` singleton
    ([schemas/documents/branding.ts](schemas/documents/branding.ts)).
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

- [x] **3.1 Section registry.** `sections/<name>/schema.ts` and
  `sections/<name>/Section.tsx`. A registry maps `_type` to its component,
  using `satisfies` against the generated types. Client sections register from
  `client/sections` (D9).
  - Started in Phase 2: [sections/schemaTypes.ts](sections/schemaTypes.ts)
    lists schemas and [sections/Sections.tsx](sections/Sections.tsx) maps each
    `_type` to its component through a mapped type, so a section without a
    component fails type-checking (confirmed by removing one).
  - Note: client extension points are in [client/](client/README.md):
    `clientSectionSchemaTypes`, `clientSectionComponents`,
    `clientSectionFields` (a GROQ fragment typegen resolves across the import)
    and `clientSchemaTypes`. Components receive `SectionProps<T>` from
    [sections/types.ts](sections/types.ts), including `isFirst`.
- [x] **3.2 Shared section options:** background (default, muted, primary) and
  width (narrow, normal, wide) as enums. No free-form styling.
  - Note: the `sectionStyle` object is rendered by
    [SectionShell](sections/SectionShell.tsx). Colours come in two layers in
    [globals.css](app/(site)/globals.css): `--brand-*` is the palette, and
    `--theme-*` is what utilities read. `surface-muted` and `surface-primary`
    remap `--theme-*` so text and buttons on a coloured background stay
    legible. Phase 4 sets `--brand-*` only.
- [x] **3.3 Visual insert menu:** `options.insertMenu` with a grid view and
  preview images in `public/studio/sections/`.
  - Note: previews are simple 400×250 SVG wireframes. They're well-formed but
    haven't been checked visually; replace them with screenshots once a
    client theme exists.
- [x] **3.4 Sections.**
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
  - Note: the Hero is titled "Banner" for editors. When it's a page's first
    section, its heading is rendered as the `<h1>` and the page title header
    is omitted ([firstSectionType.ts](sections/firstSectionType.ts)).
  - Note: shared pieces are `imageWithAlt` (alt text warns when missing),
    `simpleText` (paragraphs, lists, bold, italic, links), `button`
    ([ButtonGroup](components/ButtonGroup.tsx)) and
    [SanityImage](components/SanityImage.tsx). Video parsing is in
    [lib/video.ts](lib/video.ts) (unit tested). The player loads YouTube
    (privacy-enhanced domain) or Vimeo only when clicked.
  - Note: the card grid is manual only. Sourcing cards from projects or posts
    is part of Phase 7.
  - Not yet checked visually: no dev server has been run.

## Phase 4: Theming

- [x] **4.1 Test runner.** Add Vitest when the first pure logic below lands.
  Check its maintenance and advisories first.
  - Note: added in Phase 2 for the path and link logic. Run with `pnpm test`.
    The config is `vitest.config.mts`.
- [x] **4.2 `theme` field in the `branding` document.**
  - A preset (radio input with swatches; 6–8 presets) and colour mode (light,
    dark or system).
  - Optional custom colours for light and dark mode, heading/body fonts, and
    text styles.
  - Note: the `theme` object is in [schemas/objects/theme.ts](schemas/objects/theme.ts),
    with inputs [ThemePresetInput](schemas/fields/ThemePresetInput.tsx) (swatch
    cards) and [ColorInput](schemas/fields/ColorInput.tsx) (a native colour
    picker plus a text box; no plugin needed). The 8 presets are in
    [lib/theme/presets.ts](lib/theme/presets.ts).
  - Note: `theme.hasModeToggle` shows
    [ColorModeToggle](components/ColorModeToggle.tsx) in the menu. The mode is
    `data-color-mode` on `<html>`, set by the server from the theme and then by
    [colorModeScript](lib/theme/colorModeScript.ts) from the visitor's saved
    choice before the first paint, so pages stay static. Tailwind's `dark:`
    variant follows it.
  - Note: [ThemeInput](schemas/fields/ThemeInput.tsx) adds a button that resets
    the whole theme to `defaultTheme`, keeping the logo and favicon.
  - Note: the accent colour was dropped because nothing uses it. The colours
    are listed in [lib/theme/colourOptions.ts](lib/theme/colourOptions.ts).
    Light mode colours are top-level `theme` fields and dark mode ones are in
    `theme.darkColors`, so a colour chosen for one can't make the other
    unreadable.
  - Note: `theme.textStyles` sets the font, weight, size, letter spacing, line
    spacing and capitals of each role in
    [lib/theme/textStyles.ts](lib/theme/textStyles.ts). They become
    `--type-<role>-*` variables read by the `type-*` utilities in
    [globals.css](app/(site)/globals.css). Use those (e.g. `type-heading`)
    instead of `text-3xl font-bold` so new sections follow the theme.
- [x] **4.3 `themeToCss(theme)`:** a pure function that emits the `--brand-*`
  CSS custom properties for light and dark. Inject it in the site layout. Unit tested.
  - Note: `resolveTheme` ([lib/theme/resolveTheme.ts](lib/theme/resolveTheme.ts))
    sanitises editor input, so only known presets, known fonts and `#rrggbb`
    colours reach the injected `<style>`. `themeToCss` derives muted, border
    and primary-foreground where they aren't customised (`color-mix`, and the
    more readable of black or white). Its `:root:root` selector outranks the
    defaults in `globals.css` regardless of stylesheet order. "System" mode
    uses `prefers-color-scheme`, so there's no flash of the wrong theme and no
    client JavaScript.
- [x] **4.4 Contrast validation:** a pure WCAG contrast function. Warn below AA
  (4.5:1) for text on background and on primary. Unit tested.
  - Note: the checks are text, headings, secondary text and the brand colour
    (links) on the background and any custom soft background, and any custom
    text colour on the brand colour. Derived colours aren't checked. Tests also
    check that every preset meets AA in both modes.
- [x] **4.5 Fonts (D8).**
  - `lib/theme/fontOptions.ts`: plain data, safe for the Studio bundle.
  - `app/(site)/fonts.ts`: maps each option to a `next/font` instance, typed
    `satisfies Record<FontKey, NextFont>`.
  - Note: 10 Google fonts are offered. Every font's variable class is on
    `<html>`, and with `preload: false` only the fonts the theme references
    are downloaded. Builds download the fonts from Google, so they need
    network access.
- [x] **4.6 CMS-driven branding:**
  - favicon (branding image, falling back to the logo)
  - `app/manifest.ts`
  - `generateViewport` theme colour
  - OG image colours, font and logo
  - `<html lang>` from settings
  - Note: the favicon falls back to the logo, padded to a square rather than
    cropped ([squareImageUrl](lib/sanity/image.ts)). `app/manifest.ts`
    replaces the static `site.webmanifest`. The OG image uses the brand colour
    but stays in Inter, because `next/font` doesn't expose font files to
    `ImageResponse`. The language list covers English variants only; add
    options for other clients.

## Phase 5: Studio UX

- [x] **5.1 Advanced mode toggle (D3).** A Studio navbar switch writes to
  `localStorage` and reloads. `isAdvancedMode()` reads it safely, falling back
  to `false` when storage is unavailable.
  - Note: [plugins/advancedMode.ts](plugins/advancedMode.ts) and
    [AdvancedModeNavbar](plugins/AdvancedModeNavbar.tsx). `sanity.config.ts`
    reads the setting once per load, so tools, workspace features and fields
    all follow it after the reload. On the server it's always `false`, because
    Node 24's experimental `localStorage` warns when read.
- [x] **5.2 Gate advanced features:** the Vision tool, redirects, raw type
  lists, SEO overrides, `noIndex`, and the Search Console field.
  - Note: Vision is only registered in advanced mode. `seo.noIndex` and
    `settings.language` are hidden unless advanced mode is on, but `noIndex`
    stays visible once it has a value, so editors can see why the site behaves
    differently. Gate the
    redirect type and Search Console field the same way when Phase 6 adds
    them.
- [x] **5.3 Disable confusing workspace features:** releases, scheduled drafts,
  media library, announcements, comments. Verify the option names against the
  installed `sanity` typings.
  - Note: tasks, releases, scheduled drafts, scheduled publishing, media
    library and comments are on only in advanced mode. Announcements are
    always off.
- [x] **5.4 Tools and structure.**
  - Presentation comes first, titled "Edit website".
  - Structure groups: Pages (Home, pages), Blog, Portfolio, then Menu and
    Settings.
  - Rename "Navigation" to "Menu".
  - Note: the structure tool is titled "All content". Blog and Portfolio
    entries come with Phase 7.
- [x] **5.5 Help tool:** a short guide (create a page, add it to the menu,
  publish) plus the expectations in 6.7.
  - Note: [plugins/HelpTool.tsx](plugins/HelpTool.tsx). Update its "Things
    that affect links" section when redirects land in 6.2.
- [x] **5.6 Document actions:** no Delete or Duplicate on singletons. The
  delete confirmation for pages suggests adding a redirect.
  - Note: singletons also lose Unpublish. The redirect suggestion when
    deleting a page moved to 6.2, since it depends on redirects.
- [x] **5.7 Studio branding:** icon and logo.
  - Note: [StudioIcon](plugins/StudioIcon.tsx) fetches the Branding favicon
    or logo through the public CDN client, falling back to a generic icon.
    It needs the dataset to be publicly readable (Sanity's default). The
    Studio title still comes from `NEXT_PUBLIC_SANITY_PROJECT_TITLE`.
- [x] **5.8 Copy audit:** every client-visible field and type has a plain-English
  `description`.
  - Note: self-explanatory fields such as "Question" and "Name" are left
    without a description.
  - Not yet checked by hand in the Studio: the advanced switch, the Help tool,
    the Studio icon, and that the disabled features are hidden.
- [x] **5.9 Publish all:** a navbar button that lists every draft and publishes
  them together.
  - Note: [plugins/publishAll/](plugins/publishAll/draftChanges.ts) validates
    each draft, treating references to other drafts in the batch as published,
    so a new page and the menu item linking to it can go live together. Drafts
    with errors, and those that need them, stay drafts. The rest publish in one
    Actions API transaction that fails if a draft changed after it was checked.
  - Note: it bypasses document actions, so it creates redirects for changed
    page addresses itself, through
    [plugins/pathRedirects.ts](plugins/pathRedirects.ts), shared with the
    Publish action.
  - Not yet tried against a dataset, including drafts that refer to each other.

## Phase 6: SEO

- [x] **6.1 Search result preview input** on `seo`, showing the title, URL and
  description cut off the way Google does. No third-party dependency.
  - Note: [SeoInput](schemas/fields/SeoInput.tsx) uses `documentTitle` from
    [lib/seo.ts](lib/seo.ts), the same function as the page metadata, so the
    preview always matches. Truncation is by characters (60 and 160), an
    approximation of Google's pixel-width limits. The address shown is the
    Studio's own host, which is the site's domain.
- [x] **6.2 Redirects (D6).**
  - A `redirect` type (advanced).
  - A Publish action that creates a redirect when a published page's path
    changes.
  - Redirects are resolved in `[path]` with `permanentRedirect` before
    `notFound()`.
  - The delete confirmation for pages suggests adding a redirect (moved from
    5.6).
  - Note: [plugins/pageActions.ts](plugins/pageActions.ts) wraps Publish and
    Delete for pages. Redirects use the deterministic id `redirect-<old-path>`,
    and moving a page back deletes the redirect from its new path, so loops
    can't form. Creating the redirect is best-effort: if it fails, a toast
    says so and the page still publishes. Redirects point at the page
    reference, so later moves never create chains.
  - Note: only single-segment paths are resolved, because that's all
    `[path]` matches. Old multi-level URLs from a previous site still need
    `redirects()` in `next.config.ts`. The Redirects list and "create new
    redirect" are advanced-only.
- [x] **6.3 Structured data (JSON-LD).**
  - `WebSite`, plus `Person` or `Organization` from a settings choice.
  - `sameAs` from the social links.
  - `BreadcrumbList`.
  - Note: builders are in [lib/jsonLd.ts](lib/jsonLd.ts) (unit tested) and
    rendered by [JsonLd](components/JsonLd.tsx), which escapes `<`. Settings
    gains "This website is about" (person or organisation) and an optional
    owner name. Organisations get the logo.
- [x] **6.4 Indexing controls.** Per-page `noIndex`, which also excludes the
  page from the sitemap. Add the home page's `lastModified` to the sitemap.
  - Note: done in Phase 2.
- [x] **6.5 Search Console verification field** (advanced), feeding
  `metadata.verification.google`.
  - Note: `extractVerificationToken` accepts the whole pasted `<meta>` tag or
    just the code.
- [x] **6.6 Stable file URLs:** `/files/[name]` serves the latest asset for a
  named file, so links to things like a CV survive file replacement.
  - Note: the `sharedFile` type is listed as "Files" in the Studio. Its route
    [app/(site)/files/[name]/route.ts](app/(site)/files/[name]/route.ts)
    issues a 307 redirect to the current CDN upload, so browsers never cache
    an old version.
- [x] **6.7 Expectation-setting copy** in field descriptions and the Help tool:
  - Google refreshes results days to weeks after changes and may rewrite
    descriptions.
  - Social previews are cached; link to LinkedIn Post Inspector and the
    Facebook Sharing Debugger.
  - Drafts versus published: nothing is live until Publish.
  - Changing a page's path or deleting a page affects search results and
    shared links.
  - Replacing a file changes its URL unless it uses a stable file URL.
  - `noIndex` doesn't remove a page from results immediately.
  - Note: covered by the field descriptions (`searchUpdateNote` in
    [seo.ts](schemas/objects/seo.ts), share image, `noIndex`, favicon, path
    input) and by the Help tool's sections.
  - Not yet checked by hand in the Studio: the search preview, the redirect
    created on publish, the delete warning, and the Files route.

## Phase 7: Modules (D4)

- [x] **7.1 `site.config.ts`:** `features: { blog: boolean; projects: boolean }`
  controls schema registration, Studio structure, routes (`notFound()` when a
  module is off), the sitemap and menu link options.
  - Note: changed from the plan. Schema types stay registered when a module
    is off, because typegen reads the extracted schema and dropping types
    would break type-checking of the module's routes. The switch in
    [site.config.ts](site.config.ts) instead hides the module from the Studio
    (structure and create menus), returns 404 from its routes, leaves it out
    of the sitemap and RSS, and adds validation errors to links and card
    sources that point at it. Type-check also passes with both modules off.
  - Note: index titles and descriptions ("Blog", "Portfolio") are set in
    `site.config.ts`, not in the CMS. Move them to Settings if clients need to
    edit them.
  - Note: [lib/routes.ts](lib/routes.ts) `documentHref` is the single map from
    document type to URL. It's used by links, card grids, the sitemap and RSS.
- [x] **7.2 Blog.**
  - A `post` type (title, path, date, excerpt, cover image, tags, rich text).
  - `/blog` and `/blog/[slug]` routes, plus `/blog/rss.xml`.
  - `BlogPosting` JSON-LD and a "latest posts" section.
  - Note: rather than a separate section, the Cards section gained a "Show"
    option: cards written by hand, latest posts or latest projects. The feed
    builder is [lib/rss.ts](lib/rss.ts) (unit tested), and the layout links it
    via `alternates.types`. Changing a post's address doesn't create a
    redirect, because redirects only cover single-level paths; `PathInput`
    shows posts and projects a different warning.
  - Note: [DraftAware](components/DraftAware.tsx) was extracted from
    `CmsPage` now that there are several call sites. `SimpleText` was renamed
    [Prose](components/portableText/Prose.tsx). Dates are formatted
    "1 March 2026" (`en-GB`, UTC) in [lib/date.ts](lib/date.ts).
- [x] **7.3 Portfolio.**
  - A `project` type.
  - `/projects` and `/projects/[slug]` routes.
  - The card grid can use projects as its source.
  - Note: projects have a summary, cover, "when", client, tags, an optional
    link (shown as a "View project" button) and a rich-text description.
    They're listed newest-created first, after any chosen in 9.11.
  - Not yet checked visually: no dev server has been run, and there's no
    post or project content in the dataset.

## Phase 8: Documentation and handover

- [x] **8.1 Client setup checklist** in SANITY.md:
  - environment variables
  - deploying the revalidation Function (standard, not optional: without it,
    published changes can stay stale)
  - Search Console and sitemap submission
  - inviting the client as an editor
  - choosing a theme
  - Note: "Setting up a new client" in [SANITY.md](SANITY.md) also covers
    keeping this repository as an upstream remote. The features list and
    important-files table there were updated for the new structure.
- [x] **8.2 README:** replace the roadmap section with a link to this file, and
  document `client/` and `site.config.ts`.

## Phase 9: Common use-cases

- [x] **9.1 Links to a section.** Sections have an optional "Link name"
  (`anchor`), rendered as an `id`, and the `link` object has a matching
  `section` for page links.
  - Note: [Sections.tsx](sections/Sections.tsx) adds the `id` in a wrapper, so
    client sections only need `sharedFields()`. A link whose section isn't on
    the page gets a warning listing the names that are
    ([sectionAnchor.ts](lib/sectionAnchor.ts), unit tested).
  - Note: menus close when a link is followed, because links within a page
    don't change the pathname.
- [x] **9.2 Footer links** in Settings. They count as being in the menu for the
  "This page isn't in the menu" warning.
- [x] **9.3 Address and opening hours** in Settings, shown with the other
  contact details. Opening hours appear in the Contact details section only.
  - Note: "This website is about" gains a local business option, which uses
    `LocalBusiness` structured data with opening hours.
- [x] **9.4 Embeds.** A "Map, form or booking" section for Google Maps, Forms
  and Calendar, Calendly, Tally, Typeform and Spotify.
  - Note: [lib/embed.ts](lib/embed.ts) (unit tested) accepts a link or pasted
    `<iframe>` code, and rebuilds the frame from its address alone. Add a
    provider there. This covers contact forms without a backend.
  - Note: embeds load lazily rather than on click, so visitors see forms and
    maps straight away. The service may set cookies.
- [x] **9.5 Galleries.** Square or original proportions, with a full-screen
  viewer ([Lightbox](components/Lightbox.tsx)) built on `<dialog>` (D5).
- [x] **9.6 Galleries and videos in rich text**, so posts and projects can use
  them. Fields are shared with the sections through
  [mediaFields.ts](schemas/fields/mediaFields.ts).
- [x] **9.7 Menu buttons.** A menu link can be shown as a button, styled by
  [buttonClassName](components/buttonClassName.ts).
- [x] **9.8 File links use Files.** The `link` object references a `sharedFile`
  rather than holding its own upload, so links survive replacing the file.
- [x] **9.9 Hidden sections.** `isHidden` sections are filtered out by GROQ, so
  the next section takes over as the page's first.
  - Note: `sharedFields()` in [fields.ts](sections/fields.ts) adds the options
    every section has.
- [x] **9.10 More social platforms**, and a name for "Other website".
- [x] **9.11 Project order.** The `projectOrder` singleton lists the projects to
  show first; the rest follow, newest first. It's used by `/projects` and by
  Cards sections that show projects.
  - Note: a list of references needs no ordering plugin, and new projects
    appear without being added to it.
- [x] **9.12 Featured items.** Cards sections can show chosen posts and
  projects.
  - 9.1–9.12 were checked by hand.
- [x] **9.13 Packages, Price list and Logos sections.** Packages compare plans
  side by side; Price list suits menus and treatments.
- [x] **9.14 Blog topics and pages.** `/blog/tags/[tag]` lists every post with a
  tag, and `/blog/page/[page]` continues from `/blog`, 12 posts at a time.
  - Note: tag addresses come from `slugify`, so spellings that differ only in
    case share a page. Tags with no Latin letters or numbers aren't linked.
    Logic is in [lib/blog.ts](lib/blog.ts) and [lib/tags.ts](lib/tags.ts)
    (unit tested).
- [x] **9.15 Vercel Web Analytics** alongside Speed Insights, in the site layout
  only, so the Studio and draft previews aren't counted.
- [x] **9.16 Video covers, shapes and unlisted links.** Videos take a cover
  image and a shape (widescreen, cinema, square or vertical), and unlisted
  Vimeo addresses keep the code their player needs.
  - Note: Vimeo's own thumbnails need an API call, so the Studio warns when a
    Vimeo video has no cover image instead.
- [x] **9.17 Sections in projects.** "More content" takes any page section,
  shown below the description at full width. `Sections` has `isBelowContent`
  so a Banner there doesn't add a second `<h1>`.
- [x] **9.18 Credits and details** on projects: a list of labels and text.
- [x] **9.19 Portfolio categories** at `/projects/tags/[tag]`, sharing
  [lib/tags.ts](lib/tags.ts) (unit tested) and
  [TagFilter](components/TagFilter.tsx) with the blog.
- [x] **9.20 Next and previous project** links, in portfolio order.
- [x] **9.21 Credits, Press and awards, and People sections.** Credits groups
  compact lists for an actor's CV; People has contact details for each person.
- [x] **9.22 Events section.** Events move to a past list the day after they
  end.
  - Note: pages are static, so [fetchToday](lib/today.ts) is cached for a day
    and [EventList](components/EventList.tsx) corrects it to the visitor's date
    in the browser. Logic is in [lib/events.ts](lib/events.ts) (unit tested).
- [x] **9.23 Moving banners.** "Text over image" banners take a silent MP4 or
  up to 8 more images. Both can be paused, and neither plays for visitors who
  prefer reduced motion.
  - Note: videos are served from Sanity's CDN and count towards its bandwidth,
    so the Studio warns when one is over 15 MB.
- [x] **9.24 Portfolio cover images** can keep their original proportions, set
  under "Portfolio page" (the `projectOrder` document).
- [x] **9.25 SoundCloud and Bandcamp** embeds. Bandcamp needs its embed code, as
  its links don't contain the number the player uses.
- [x] **9.26 Artwork details** on gallery images: title, medium, size and
  availability.
  - Not yet checked visually (9.13–9.26): no dev server has been run.
- [x] **9.27 Accessibility audit** of the template components.
  - [RouteFocus](components/navigation/RouteFocus.tsx) moves focus to `<main>`,
    or the linked section, after navigating. Next.js announces the page title
    but leaves focus alone. Sections with a link name can take focus.
  - Item headings follow the heading above them
    ([itemHeading.ts](sections/itemHeading.ts)), so no level is skipped.
  - [contrastChecks.ts](lib/theme/contrastChecks.ts) (unit tested) also checks
    colours derived from the theme, shown as "Readability" in Branding. Forest
    and Sunset use slightly darker brand colours in light mode to pass.
  - Buttons on "Text over image" banners are white, as the "outline" style in
    the brand colour could vanish against the photo.
- [x] **9.28 Menu width and placement.** A Split layout puts buttons, and links
  with "Show on the right", opposite the rest. "Show over the
  banner" works with every layout except Side.
  - Note: "Over the banner" is no longer a layout, so a menu that used it needs
    a layout chosen again (D2).
  - Note: [lib/menuWidth.ts](lib/menuWidth.ts) (unit tested) estimates the
    menu's width, so the Studio warns when it may not fit on one line. Keep its
    sizes in step with [Nav.tsx](components/navigation/Nav.tsx).
  - Not yet checked in the running site or Studio.
- [x] **9.29 Full width.** One option under Menu covers the menu, the links
  above it, the announcement and the footer. Pages, the Home Page and the
  portfolio have their own, and sections have a "Full width" content width.
  - Note: the options set `--frame-width` or `--page-width`, read by the
    `frame-container` and `site-container` utilities and by
    [SectionShell](sections/SectionShell.tsx), so sections need no changes.
  - Note: "Fill the screen" banners allow for the rows around them, using
    estimated heights from the [site layout](app/(site)/layout.tsx).
  - Not yet checked in the running site or Studio.

- [x] **9.30 Page headings and contact placement.** A page heading can be left,
  centred or hidden, and lines up with the first section by default. Each
  contact detail and social profile has its own "Show in" choice: footer,
  above the menu, both or neither.
  - Note: "Narrow" sections limit line length but keep the shared left edge.
    Contact, call to action, logos and banners without an image stay centred.
  - Note: the option to show all contact details above the menu is gone, so a
    site that used it needs each detail's place chosen in Settings (D2).
  - Note: Content width is hidden for banners that ignore it, which is all but
    "Text beside image" ([bannerLayout.ts](sections/hero/bannerLayout.ts), unit
    tested).
  - Note: headings that can be centred use
    [EditableHeading](components/EditableHeading.tsx), as Firefox adds letter
    spacing to the invisible characters in previews.
  - Note: pages visited earlier stay in the DOM, hidden, so `:has()` selectors
    must skip them, as `over-hero` does in [globals.css](app/(site)/globals.css).
  - Note: a sticky footer only sticks from the `lg` breakpoint, as its rows
    stack below that and would cover too much of the page.
  - Checked in Chromium and Firefox with the example content. Not yet checked
    in the Studio.

- [x] **9.31 Rich text formatting.** Strikethrough, inline code, tooltips, icons
  (with an optional tooltip or link) and code blocks. Visitors can copy links to
  headings.
  - Note: these are in `richText` only. `simpleText`, used for introductions,
    cards and answers, stays minimal.
  - Note: headings in rich text are named after their text by
    [headingIds.ts](lib/headingIds.ts) (unit tested), so rewording one breaks
    links to it. Names are unique across the page, and the Studio accepts them
    in a link's Section field.
  - Note: "Show copy link buttons" is on for new posts, and off for projects and
    sections. Other sections need a link name before it's offered.
  - Note: code is coloured on the server by `refractor`, which Sanity already
    installs. To add a language, edit
    [codeLanguages.ts](lib/codeLanguages.ts) and
    [highlightCode.ts](lib/highlightCode.ts).
  - Note: tooltips use `popover` (D5) with CSS anchor positioning, and appear in
    the middle of the screen in browsers without it.
  - Not yet checked in the running site or Studio.

## Follow-ups

Not yet done or not yet verified. Pick these up next.

- [ ] **Manual check in a browser.** No dev server has been run during
  Phases 1–8. Check the site at phone and desktop widths (nav, dropdowns,
  every section, each section background, dark and system modes, blog and
  portfolio pages). Then check the Studio: Advanced switch, Help tool, theme
  swatches, colour picker, path auto-fill and lock, search preview, redirect
  on publish, delete warning, insert-menu previews, Publish all, and the
  Studio icon.
- [ ] **Screen reader check.** Try NVDA with Firefox and VoiceOver with Safari:
  following menu links, links to a section, the gallery viewer, playing a video
  and closing the announcement. Safari may not announce lists styled without
  bullets as lists; `role="list"` restores that, but Biome's
  `noRedundantRoles` would need loosening.
- [x] **Seed content.** `pnpm seed` imports an example website that uses every
  section, both modules and the site-wide options. See "Adding example content"
  in [SANITY.md](SANITY.md).
  - Note: documents are typed TypeScript in [seed/](seed/documents.ts), turned
    into a file for `sanity datasets import`, which uploads the images and adds
    array keys. Typing them catches schema changes, and event dates can be
    relative to the day it's run.
  - Note: the artwork was drawn for this template, so it has no licence to
    track.
  - Not yet imported into a dataset.
- [ ] **Insert-menu previews.** Replace the SVG wireframes in
  `public/studio/sections/` with screenshots once the sections have been
  checked visually. Update `screenshot.png` in the README too.
- [ ] **Advisory.** `@tailwindcss/typography` pins
  `postcss-selector-parser@6.0.10` (moderate, build time only). Remove the
  pin once upstream updates, or add a pnpm override.
- [ ] **Content migrations.** D2 assumes no client datasets exist. Once a
  client is live, a schema change that alters stored content needs a
  `sanity migration` script that client projects can run after updating.
- [ ] **Possible enhancements**, each needing a decision first:
  - Blog and portfolio index titles editable in Settings rather than
    `site.config.ts`.
  - Redirects for multi-level paths, such as old post addresses or a previous
    site's URLs.
  - OG images in the theme's fonts (needs font files for `ImageResponse`).
  - Social icons in the footer.
  - A contact form provider.
