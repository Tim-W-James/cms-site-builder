# Development and Deployment<!-- omit in toc -->

[cms-site-builder][repo] is a statically generated website that uses [Next.js][nextjs] for the frontend and [Sanity][sanity-homepage] to manage its content. Sanity Studio is embedded in the site at `/studio`, with real-time collaboration and live, click-to-edit previews of draft content.

The Studio connects to Sanity Content Lake, which provides hosted content APIs with a flexible query language, on-demand image transformations, and more.

[![Deploy with Vercel](https://vercel.com/button)][vercel-deploy]

## Features

- A performant, static site with editable pages, a menu, and site settings
- A choice of menu layouts, including a side menu and a split menu with buttons on the right. It can sit over the opening banner or stay visible while scrolling, with an optional app-style tab bar on phones, icons and quick links above the menu. The footer can be sticky on larger screens too, and either can be hidden
- Full-width options for the menu, announcement and footer together, and for whole pages, the portfolio or single sections
- Page headings that line up with the content, or can be centred or hidden
- Sections that can be hidden without deleting them, and menu links that can stand out as buttons
- Links straight to a section of a page, for one-page sites, and footer links for pages such as a privacy policy
- Contact details in one place: email, phone, address (linked to a map), opening hours and social media, each shown in the footer, above the menu, both or neither
- Rich text with tooltips, icons, code (with colours and a copy button) and headings that visitors can copy a link to
- An announcement bar for promotions and notices, with optional start and end times
- A page builder with 19 sections (banner, text, image with text, cards, call to action, gallery, testimonials, press and awards, logos, packages, price list, questions and answers, video, timeline, credits, events, people, contact, and a map, form, booking calendar or music player from another service)
- Banners with a slideshow or silent background video, which visitors can pause
- Events that move to a past list by themselves
- Visitor numbers and page speed through Vercel Web Analytics and Speed Insights, without cookies; editors' previews aren't counted
- Galleries that enlarge when clicked, with optional artwork details (title, medium, size and availability), and YouTube and Vimeo videos (including unlisted ones) in several shapes with custom cover images, also within text, blog posts and projects
- Optional blog (with topics, pages and RSS) and portfolio modules, with control over which projects come first and cards for featured posts and projects
- Projects with credits, categories to filter by, links to the next and previous project, and any of the page sections for full-width galleries and videos
- Theming from the Studio: 8 accessible presets, light/dark/system colour modes with an optional switch for visitors, custom colours for each mode, and custom fonts, weights, sizes and spacing for each kind of text
- Accessibility: a skip link, focus that follows visitors between pages and to sections, announced galleries, and a readability (WCAG AA contrast) check for the theme's colours in the Studio
- An embedded authoring environment at `yoursite.com/studio`, simplified for non-technical editors with an "Advanced" switch for everything else
- "Publish all" in the Studio, to review every unpublished change and publish them together
- Live previews of draft content with click-to-edit overlays in the Presentation tool
- Targeted revalidation through Sanity Live and a Sanity Function; no need to wait for a rebuild to publish new content
- SEO: sitemap, robots.txt (blocking preview deployments), canonical URLs, Open Graph images, structured data, automatic redirects when a page's address changes, and a search result preview in the Studio

## Table of Contents

- [Features](#features)
- [Table of Contents](#table-of-contents)
- [Project Overview](#project-overview)
  - [Important files and folders](#important-files-and-folders)
- [Configuration](#configuration)
  - [Step 1. Set up the environment](#step-1-set-up-the-environment)
  - [Step 2. Set up the project locally](#step-2-set-up-the-project-locally)
  - [Step 3. Run Next.js locally in development mode](#step-3-run-nextjs-locally-in-development-mode)
  - [Step 4. Deploy to production](#step-4-deploy-to-production)
- [Adding example content](#adding-example-content)
- [Setting up a new client](#setting-up-a-new-client)
- [Updating from the template](#updating-from-the-template)
- [Questions and Answers](#questions-and-answers)
  - [It doesn't work! Where can I get help?](#it-doesnt-work-where-can-i-get-help)
  - [How does content revalidation work?](#how-does-content-revalidation-work)
  - [How do I keep the types in sync with the schema?](#how-do-i-keep-the-types-in-sync-with-the-schema)
- [Next steps](#next-steps)

## Project Overview

![cms-site-builder screenshot](screenshot.png)

### Important files and folders

| File(s)                             | Description                                                                 |
| ----------------------------------- | --------------------------------------------------------------------------- |
| `site.config.ts`                    | Developer options for a client: switch the blog and portfolio on or off     |
| `sanity.config.ts`                  | Config file for Sanity Studio                                               |
| `sanity.cli.ts`                     | Config file for Sanity CLI                                                  |
| `/app/(site)`                       | The website (its own root layout): pages, blog, portfolio, files            |
| `/app/studio`                       | Where Sanity Studio is mounted (its own root layout, no site CSS)           |
| `/app/api/revalidate/route.ts`      | Expires changed sync tags; called by the Sanity Function                    |
| `/functions`, `sanity.blueprint.ts` | Sanity Function that forwards changed sync tags                             |
| `sanity.types.ts`, `schema.json`    | Generated by `pnpm sanity:typegen`; commit both                             |
| `/app/api/draft-mode/*`             | Routes the Presentation tool uses to enter/exit Draft Mode                  |
| `/schemas`                          | Document and object types, plus custom Studio inputs in `/schemas/fields`   |
| `/sections`                         | Page builder sections: each has a `schema.ts` and `Section.tsx`             |
| `/client`                           | Extension points for client-specific code; see `client/README.md`           |
| `/seed`                             | Example website content; see [Adding example content](#adding-example-content) |
| `/scripts`, `.gitattributes`        | Template updates; see [Updating from the template](#updating-from-the-template) |
| `/plugins`                          | Studio customisation: structure, Presentation, advanced mode, actions, help |
| `/components`                       | Layout, navigation, cards, links and Portable Text renderers                |
| `/lib/theme`                        | Theme presets, fonts, contrast checks and CSS generation                    |
| `/lib/env/*`                        | Validated environment variables                                             |
| `/lib/sanity/*`                     | Sanity client, Live Content API setup, image URLs and validated queries     |

## Configuration

### Step 1. Set up the environment

Use the Deploy Button below. It will clone this repository to your GitHub account, deploy it to [Vercel][vercel], and connect it to your Sanity Content Lake using [the Sanity Vercel Integration][integration].

[![Deploy with Vercel](https://vercel.com/button)][vercel-deploy]

Alternatively, [create a Sanity project][sanity-create] yourself and copy [`.env.local.example`] to `.env.local`, filling in the project ID, dataset, and a read token.

### Step 2. Set up the project locally

[Clone the repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository) that was created for you on your GitHub account. Once cloned, run the following command from the project's root directory:

```bash
pnpm dlx vercel link
```

Download the environment variables needed to connect Next.js and the Studio to your Sanity project:

```bash
pnpm dlx vercel env pull
```

### Step 3. Run Next.js locally in development mode

```bash
pnpm install && pnpm dev
```

The pnpm version is pinned in `package.json`'s `packageManager` field. pnpm 9.7 or later switches to it automatically; otherwise run `corepack enable` first.

When you run this development server, the changes you make in your frontend and studio configuration will be applied live using hot reloading.

Your site should be up and running on [http://localhost:3000][localhost-3000]! You can create and edit content on [http://localhost:3000/studio][localhost-3000-studio].

### Step 4. Deploy to production

To deploy your changes to production you use `git`:

```bash
git add .
git commit
git push
```

Alternatively, you can deploy without a `git` hosting provider using the Vercel CLI:

```bash
pnpm dlx vercel --prod
```

Set `ENABLE_EXPERIMENTAL_COREPACK=1` in the Vercel project's environment variables so builds use the pinned pnpm version. Without it, Vercel infers the version from the lockfile and falls back to pnpm 10.

## Adding example content

`/seed` holds two sets of content:

- **Demo** (`pnpm seed`): an example website for a fictional illustrator. It uses every section, the blog (with enough posts for a second page), the portfolio and the site-wide options, so it suits demos and checking the design. It expects both modules in `site.config.ts` to be on.
- **Starter** (`pnpm seed:starter`): a minimal website to start a client from, with every singleton (Settings, Branding, Menu, Announcement, Portfolio order and the Home Page) and About, Contact and Privacy pages. Its text explains what to replace, and it works with the modules off. The Help tool in the Studio lists any of that text that's still there; it looks for the wording in `seed/starterPlaceholders.ts`.

```bash
pnpm sanity login # once
pnpm seed         # or pnpm seed:starter
```

It asks which dataset to use, and can create one. A separate dataset, e.g. `demo`, keeps the example away from a client's content; set `NEXT_PUBLIC_SANITY_DATASET` to it in `.env.local` to see the result. The content is **published straight away**, so don't seed a live client's dataset.

- By default it only adds documents that don't exist yet. Existing ones, such as Settings or the Home Page, are left alone.
- `--replace` **overwrites** documents with the same ids, including your own Home Page, Menu, Branding and Settings. Use it to refresh the demo's event dates, which are set relative to the day you run it. The two sets share ids for the singletons and the pages they both have, but the rest of the demo stays, so use `pnpm sanity:reset` to switch from one to the other.
- `--dataset <name>` skips the question, and `--out <file>` writes the documents to a file without importing them. To check that file against the schema, run `pnpm sanity documents validate --file <file>`.

To start a dataset again, run `pnpm sanity:reset`. It deletes every document, including drafts and uploaded images and files, then imports the starter content, or the demo with `--template demo`. The deletion can't be undone. `--dataset <name>` skips the question. It always seeds afterwards because the Studio shows any document that existed before, such as Settings, as "This document has been deleted" and won't let you edit it, and document history can't be cleared.

Both commands ask before deleting or overwriting content. For the `production` dataset, you confirm by typing its name: that's for `pnpm sanity:reset`, and for `--replace` when seeding. Neither command goes ahead without a terminal to confirm in.

The content is typed from `sanity.types.ts`, so `pnpm type-check` points out anything a schema change affects. Add new sections to `seed/pages.ts` so they're part of the demo.

## Setting up a new client

1. **Create the client's repository** with the Deploy button, GitHub's "Use
   this template" or a fork, then follow Steps 1–4 above. Put client-specific
   code in `/client` and `site.config.ts` where you can, so
   [template updates](#updating-from-the-template) merge cleanly.
2. **Choose modules** in `site.config.ts`: switch the blog and portfolio on or
   off and set their titles.
3. **Set `SITE_URL`** to the client's domain in the Vercel project if it
   differs from the production domain Vercel assigns.
4. **Deploy the revalidation Function** (see
   [How does content revalidation work?](#how-does-content-revalidation-work)).
   Treat this as required: without it, content published while nobody has
   the site open can stay stale, which clients experience as "I published and
   nothing changed".
5. **Fill in Settings** in the Studio: website name, description,
   contact details (with address and opening hours for a local business),
   footer links and "This website is about". Set the logo, browser tab icon
   and theme in **Branding**. Then create the Home Page and the Menu.
6. **Set up Google Search Console**: add the domain, choose the HTML tag
   method, paste the tag into Settings → Search & sharing (turn on Advanced
   to see the field), publish, then verify and submit
   `https://<domain>/sitemap.xml`.
7. **Turn on Web Analytics and Speed Insights** in the Vercel project, each
   under its own tab. The site already includes both, and neither uses
   cookies. They collect nothing on other hosts, where you can remove them
   from `app/(site)/layout.tsx`.
8. **Invite the client** to the Sanity project (manage.sanity.io → Members).
   Give them the Editor role where your plan allows, and show them the Help
   tool in the Studio. The Advanced switch only declutters the Studio; it
   doesn't restrict permissions.

## Updating from the template

In the client's repository, with no uncommitted changes:

```bash
pnpm template:update
```

This creates a `chore/template-<version>` branch, lists what changed in the template (breaking changes in full), merges it, and rebuilds the lockfile and generated types. It needs `.env.local`, as `pnpm sanity:typegen` does. Then:

1. Check the branch: `pnpm type-check && pnpm lint && pnpm test && pnpm build`.
2. Follow any breaking changes it listed, such as content that needs migrating.
3. Merge the branch with a **merge commit**. Squashing or rebasing it makes git forget the update, so the next one conflicts with changes you already have.

**If there are conflicts**, resolve them, `git add` the files and run `pnpm template:update --continue`. Either side will do for `pnpm-lock.yaml`, `sanity.types.ts` and `schema.json`, which are rebuilt. To give up, run `git merge --abort` and delete the branch.

**The first update** links the repository to the template's history, because the Deploy button and "Use this template" copy the files without it. The script finds the template version closest to your first commit and prints its choice. If that's wrong, or an earlier update was squashed, name the last template commit you have: `pnpm template:update --base <commit>`.

**To keep your version of a file** whenever both sides change it, add it to `.gitattributes` with `merge=ours`, as `README.md` is. Changes you make to other template files are kept too, but conflict if the template changes the same lines.

**Dependency updates** arrive with the template. Running Renovate on client repositories as well causes conflicts in `package.json`.

**If the project predates this command**, run the script from the template once:

```bash
git fetch https://github.com/Tim-W-James/cms-site-builder.git main
git show FETCH_HEAD:scripts/updateTemplate.mts > .git/updateTemplate.mts
node .git/updateTemplate.mts
```

## Questions and Answers

### It doesn't work! Where can I get help?

Check the [open issues][repo-issues] or raise a new one. For questions about the underlying tools, you can post in:

- [GitHub Discussions for Next.js][vercel-github]
- [Sanity's GitHub Discussions][sanity-github]
- [Sanity's Community Slack][sanity-community]

### How does content revalidation work?

Every query is cached with the [sync tags](https://www.sanity.io/docs/content-lake/live-content-api) Sanity returns for it, so a change only expires the cached pages that use the changed content.

- **Sanity Live (default):** while anyone has the site open, `<SanityLive>` receives content changes and expires the matching cache tags. Changes published while nobody has the site open can leave stale pages in the cache.
- **Sanity Function (recommended for production):** `functions/invalidate-sync-tags` runs on every content change and calls `/api/revalidate` before the live event reaches browsers, so the cache is fresh even with no visitors.

To deploy the Function:

1. Generate a secret with `openssl rand -hex 32` and add it as `SANITY_REVALIDATE_SECRET` to the Vercel project and your `.env.local`.
2. Set `REVALIDATE_URL=https://<your-site>/api/revalidate` in `.env.local`.
3. Run `pnpm sanity blueprints init . --project-id <project-id> --stack-name <dataset>` once, then `pnpm sanity blueprints deploy`. A dataset can only have one sync tag invalidate function.
4. Add `SANITY_LIVE_WAIT_FOR_FUNCTION=true` to the Vercel project and redeploy. It's read at build time.

### How do I keep the types in sync with the schema?

Run `pnpm sanity:typegen` after changing a schema in `/schemas` or a GROQ query wrapped in `defineQuery`, and commit the updated `schema.json` and `sanity.types.ts`. Query results are typed from the generated `SanityQueries` map, so `pnpm type-check` catches components that no longer match the content model.

## Next steps

- [Creating a site builder with Next.js and Sanity CMS][blog-guide]
- [How to edit my content structure?][sanity-schema-types]
- [How to query content?][sanity-groq]
- [What is content modelling?][sanity-content-modelling]

[repo]: https://github.com/Tim-W-James/cms-site-builder
[repo-issues]: https://github.com/Tim-W-James/cms-site-builder/issues
[blog-guide]: https://timjames.dev/blog/creating-a-site-builder-with-nextjs-and-sanity-cms-1e61
[vercel-deploy]: https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FTim-W-James%2Fcms-site-builder&repository-name=cms-site-builder&project-name=cms-site-builder&integration-ids=oac_hb2LITYajhRQ0i4QznmKH7gx
[integration]: https://www.sanity.io/docs/vercel-integration
[`.env.local.example`]: .env.local.example
[nextjs]: https://github.com/vercel/next.js
[sanity-create]: https://www.sanity.io/get-started/create-project
[sanity-homepage]: https://www.sanity.io
[sanity-community]: https://slack.sanity.io/
[sanity-schema-types]: https://www.sanity.io/docs/schema-types
[sanity-github]: https://github.com/sanity-io/sanity/discussions
[sanity-groq]: https://www.sanity.io/docs/groq
[sanity-content-modelling]: https://www.sanity.io/docs/content-modelling
[localhost-3000]: http://localhost:3000
[localhost-3000-studio]: http://localhost:3000/studio
[vercel]: https://vercel.com
[vercel-github]: https://github.com/vercel/next.js/discussions
