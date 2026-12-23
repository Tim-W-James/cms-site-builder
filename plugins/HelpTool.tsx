import { Box, Card, Container, Heading, Stack, Text } from "@sanity/ui";
import type { ReactNode } from "react";
import PlaceholderChecklist from "@/plugins/PlaceholderChecklist";
import { searchUpdateNote } from "@/schemas/objects/seo";
import { siteConfig } from "@/site.config";

const Section = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <Card border padding={4} radius={2}>
    <Stack gap={3}>
      <Heading as="h2" size={1}>
        {title}
      </Heading>
      {children}
    </Stack>
  </Card>
);

const Paragraph = ({ children }: { children: ReactNode }) => (
  <Text as="p" size={2}>
    {children}
  </Text>
);

const ExternalLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => (
  <a href={href} rel="noopener noreferrer" target="_blank">
    {children}
  </a>
);

const addPageSteps = [
  "In All content, open Pages and create a new page.",
  "Give it a title. Its web address fills in automatically.",
  "Add sections such as a Banner, Text or Cards under Page content.",
  "Publish the page.",
  "To show it at the top of every page, add a link to it in Menu and publish the menu too.",
];

/** A short guide to editing the website, written for non-technical editors. */
const HelpTool = () => (
  <Box overflow="auto" padding={4} style={{ height: "100%" }}>
    <Container width={2}>
      <Stack gap={4}>
        <Heading as="h1" size={3}>
          How to edit your website
        </Heading>

        <PlaceholderChecklist />

        <Section title="Making changes">
          <Paragraph>
            Open <strong>Edit website</strong> to see your site as visitors do.
            Click any text or image to edit it. Use <strong>All content</strong>{" "}
            for a list of every page, the menu, your branding and settings.
          </Paragraph>
        </Section>

        <Section title="Drafts and publishing">
          <Paragraph>
            Your edits are saved automatically as a draft. Visitors only see
            them after you press <strong>Publish</strong>, and then the website
            updates straight away. Until then you can undo changes from the
            document's menu.
          </Paragraph>
          <Paragraph>
            To publish everything at once, press <strong>Publish all</strong> at
            the top of the Studio. You'll see a list of what's about to go live
            first. Anything with a problem to fix stays a draft.
          </Paragraph>
        </Section>

        <Section title="Adding a page">
          <Stack as="ol" gap={3} style={{ margin: 0, paddingLeft: "1.25em" }}>
            {addPageSteps.map((step) => (
              <Text as="li" key={step} size={2}>
                {step}
              </Text>
            ))}
          </Stack>
        </Section>

        {siteConfig.modules.projects.enabled ? (
          <Section title="Choosing which projects come first">
            <Paragraph>
              Open <strong>{siteConfig.modules.projects.title} page</strong>,
              add the projects you want at the top and drag them into place. The
              rest follow, newest first. You can also choose there whether cover
              images keep their original proportions.
            </Paragraph>
            <Paragraph>
              To feature particular projects or blog posts on a page, add a{" "}
              <strong>Cards</strong> section and choose{" "}
              <strong>Posts and projects I choose</strong>.
            </Paragraph>
          </Section>
        ) : null}

        {siteConfig.modules.projects.enabled ? (
          <Section title="Showing off a project">
            <Paragraph>
              Use <strong>Credits and details</strong> for facts such as the
              director, materials or location. For galleries and videos that run
              wider than the text, add sections under{" "}
              <strong>More content</strong>.
            </Paragraph>
            <Paragraph>
              Tags become categories visitors can filter by, e.g. Weddings or
              Short films, so use the same few tags across your projects.
            </Paragraph>
          </Section>
        ) : null}

        <Section title="Videos">
          <Paragraph>
            Put the video on YouTube or Vimeo first, then paste its address. For
            an unlisted Vimeo video, use the link from Vimeo's Share button. Add
            a <strong>Cover image</strong> for Vimeo videos, and choose the{" "}
            <strong>Shape</strong> that matches the video.
          </Paragraph>
        </Section>

        <Section title="Moving banners">
          <Paragraph>
            In a <strong>Banner</strong> with text over an image, add{" "}
            <strong>Slideshow images</strong> or a short silent{" "}
            <strong>Background video</strong>. Visitors can pause it, and those
            who ask their device for less movement see the image instead.
          </Paragraph>
        </Section>

        <Section title="Events">
          <Paragraph>
            Add an <strong>Events</strong> section for exhibitions, screenings
            or performances. Enter them in any order; the next one is shown
            first, and each moves to Past events the day after it ends.
          </Paragraph>
        </Section>

        <Section title="Artwork details">
          <Paragraph>
            Open an image in a gallery and expand{" "}
            <strong>Artwork details</strong> to add its title, medium, size and
            whether it's available.
          </Paragraph>
        </Section>

        <Section title="Hiding part of a page">
          <Paragraph>
            To take a section off a page for a while, open it, turn on{" "}
            <strong>Hide this section</strong> and publish. Its content stays in
            the Studio, ready to show again.
          </Paragraph>
        </Section>

        <Section title="Linking to part of a page">
          <Paragraph>
            Open the section you want to link to and fill in its{" "}
            <strong>Link name</strong>, e.g. "pricing". Then add a link to the
            page in the menu, a button or text, and enter the same name under{" "}
            <strong>Section</strong>. This suits one-page websites, where the
            menu moves visitors down the page.
          </Paragraph>
          <Paragraph>
            Headings in a blog post, project or Text section can be linked to as
            well. Turn on <strong>Show copy link buttons</strong> and publish,
            then copy the link from beside the heading on your website. For
            links within your website, use the part after # as the{" "}
            <strong>Section</strong>. Rewording a heading changes its link.
          </Paragraph>
        </Section>

        <Section title="Maps, forms, bookings and music">
          <Paragraph>
            Add a <strong>Map, form or booking</strong> section to show
            something from another service. Set it up there first, e.g. a
            contact form in Google Forms or Tally, then paste its link into the
            section. Replies and bookings go to that service, not to this
            website.
          </Paragraph>
          <Paragraph>
            For Google Maps, find your place, choose Share, then{" "}
            <strong>Embed a map</strong>, and paste the HTML it gives you. For
            Bandcamp, choose Share/Embed and paste the embed code.
          </Paragraph>
        </Section>

        <Section title="Contact details and footer">
          <Paragraph>
            Add your email, phone, address, opening hours and social media in{" "}
            <strong>Settings</strong>, under Contact & social. You can choose
            where to show each one: at the bottom of every page, above the menu,
            both or neither. Links for the bottom of every page, such as a
            privacy policy, are there too, under General.
          </Paragraph>
        </Section>

        <Section title="Colours and fonts">
          <Paragraph>
            Choose a theme in <strong>Branding</strong>. To change parts of it,
            open <strong>Custom colours</strong> or{" "}
            <strong>Custom fonts and text styles</strong> below the themes.
            Clear a box to go back to the theme's own look, or use{" "}
            <strong>Reset theme to defaults</strong> to start again.
          </Paragraph>
          <Paragraph>
            <strong>Readability</strong>, above the themes, shows whether your
            colours are easy to read everywhere they're used. If something is
            hard to read, make the text darker or its background lighter, or the
            other way around in dark mode.
          </Paragraph>
          <Paragraph>
            You can also let visitors switch between light and dark colours with
            a button in the menu.
          </Paragraph>
        </Section>

        <Section title="Announcements">
          <Paragraph>
            Use <strong>Announcement</strong> for a strip across the top of
            every page, such as a sale, an event or holiday opening hours. Set
            when it should start and stop, and it will appear and disappear by
            itself.
          </Paragraph>
        </Section>

        <Section title="Search engines and sharing">
          <Paragraph>{searchUpdateNote}</Paragraph>
          <Paragraph>
            Google may also show different text from your description if it
            thinks it suits a search better.
          </Paragraph>
          <Paragraph>
            Sites like LinkedIn and Facebook keep link previews for a few days.
            To refresh one sooner, paste the page's address into the{" "}
            <ExternalLink href="https://www.linkedin.com/post-inspector/">
              LinkedIn Post Inspector
            </ExternalLink>{" "}
            or the{" "}
            <ExternalLink href="https://developers.facebook.com/tools/debug/">
              Facebook Sharing Debugger
            </ExternalLink>
            .
          </Paragraph>
        </Section>

        <Section title="Things that affect links">
          <Paragraph>
            When you change a published page's web address, visitors using the
            old address are sent to the new one automatically. Deleting a page
            breaks links to it from other websites, bookmarks and search
            results.
          </Paragraph>
        </Section>

        <Section title="Sharing files">
          <Paragraph>
            Keep files you link to, such as a CV or price list, under{" "}
            <strong>Files</strong>. Each has a web address that stays the same
            however many times you replace the file, so links from your menu,
            your pages and other websites like LinkedIn keep working.
          </Paragraph>
        </Section>

        <Section title="Advanced mode">
          <Paragraph>
            The <strong>Advanced</strong> switch at the top shows developer
            tools and extra options, such as redirects and hiding pages from
            search engines. It only changes what you see in this browser.
          </Paragraph>
        </Section>
      </Stack>
    </Container>
  </Box>
);
export default HelpTool;
