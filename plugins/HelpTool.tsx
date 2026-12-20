import { Box, Card, Container, Heading, Stack, Text } from "@sanity/ui";
import type { ReactNode } from "react";
import { searchUpdateNote } from "@/schemas/objects/seo";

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

        <Section title="Colours and fonts">
          <Paragraph>
            Choose a theme in <strong>Branding</strong>. To change parts of it,
            open <strong>Custom colours</strong> or{" "}
            <strong>Custom fonts and text styles</strong> below the themes.
            Clear a box to go back to the theme's own look, or use{" "}
            <strong>Reset theme to defaults</strong> to start again.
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
            Replacing an uploaded file gives it a new web address. For a file
            you share elsewhere, such as a CV linked from LinkedIn, add it under{" "}
            <strong>Files</strong> instead. Its address stays the same however
            many times you replace the file.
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
