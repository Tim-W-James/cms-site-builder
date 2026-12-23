import {
  button,
  heading,
  list,
  pageLink,
  paragraph,
  paragraphs,
  type SeedDocument,
  seedIds,
  slug,
  style,
} from "./helpers.ts";
import { starterPlaceholders } from "./starterPlaceholders.ts";

/** The demo's ids for the same pages, so `--replace` swaps one for the other. */
const starterIds = {
  about: seedIds.about,
  contact: seedIds.contact,
  privacy: seedIds.privacy,
} as const;

const settings: SeedDocument = {
  _id: "settings",
  _type: "settings",
  title: starterPlaceholders.siteTitle,
  language: "en",
  description: starterPlaceholders.siteDescription,
  footerLinks: [{ _type: "navLink", link: pageLink(starterIds.privacy) }],
  email: starterPlaceholders.email,
  ownerType: "person",
  isFooterSticky: true,
};

const navigation: SeedDocument = {
  _id: "navigation",
  _type: "navigation",
  items: [
    { _type: "navLink", label: "Home", link: pageLink("home") },
    { _type: "navLink", link: pageLink(starterIds.about) },
    { _type: "navLink", link: pageLink(starterIds.contact) },
  ],
  layout: "standard",
  smallScreenLayout: "button",
  isSticky: true,
};

const branding: SeedDocument = {
  _id: "branding",
  _type: "branding",
  theme: {
    _type: "theme",
    preset: "classic",
    colorMode: "light",
    hasModeToggle: false,
  },
};

const announcement: SeedDocument = {
  _id: "announcement",
  _type: "announcement",
  isEnabled: false,
  message: starterPlaceholders.announcement,
  isDismissible: true,
};

const projectOrder: SeedDocument = {
  _id: "projectOrder",
  _type: "projectOrder",
  imageShape: "cropped",
};

const home: SeedDocument = {
  _id: "home",
  _type: "home",
  title: starterPlaceholders.siteTitle,
  sections: [
    {
      _type: "heroSection",
      heading: "Welcome",
      subheading: starterPlaceholders.homeIntro,
      buttons: [
        button("Get in touch", pageLink(starterIds.contact)),
        button("About", pageLink(starterIds.about), "outline"),
      ],
      layout: "centered",
      style: style("default", "normal"),
    },
    {
      _type: "richTextSection",
      content: [
        heading("h2", "What I do"),
        ...paragraphs(starterPlaceholders.homeServices),
      ],
      style: style("muted", "narrow"),
    },
    {
      _type: "callToActionSection",
      heading: "Ready to start?",
      text: paragraphs(starterPlaceholders.homeCallToAction),
      buttons: [button("Contact me", pageLink(starterIds.contact))],
      style: style("primary", "narrow"),
    },
  ],
};

const about: SeedDocument = {
  _id: starterIds.about,
  _type: "page",
  title: "About",
  path: slug("about"),
  sections: [
    {
      _type: "richTextSection",
      content: [
        paragraph(starterPlaceholders.aboutIntro),
        heading("h2", "How I work"),
        ...paragraphs(starterPlaceholders.aboutProcess),
      ],
      style: style("default", "narrow"),
    },
  ],
};

const contact: SeedDocument = {
  _id: starterIds.contact,
  _type: "page",
  title: "Contact",
  path: slug("contact"),
  sections: [
    {
      _type: "contactSection",
      heading: "Get in touch",
      intro: paragraphs(starterPlaceholders.contactIntro),
      style: style("default", "narrow"),
    },
  ],
};

const privacy: SeedDocument = {
  _id: starterIds.privacy,
  _type: "page",
  title: "Privacy",
  path: slug("privacy"),
  sections: [
    {
      _type: "richTextSection",
      content: [
        ...paragraphs(starterPlaceholders.privacyIntro),
        heading("h2", "What to cover"),
        ...list(
          "bullet",
          starterPlaceholders.privacyCollection,
          starterPlaceholders.privacyPurpose,
          starterPlaceholders.privacyRequests,
        ),
      ],
      style: style("default", "narrow"),
    },
  ],
  seo: {
    _type: "seo",
    description: "How this website handles your personal information.",
  },
};

/**
 * A minimal website to start a client from: every singleton, with the Home
 * Page and About, Contact and Privacy pages. It works with the blog and
 * portfolio switched off.
 */
export const starterDocuments: SeedDocument[] = [
  settings,
  branding,
  navigation,
  announcement,
  projectOrder,
  home,
  about,
  contact,
  privacy,
];
