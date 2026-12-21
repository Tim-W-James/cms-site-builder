import {
  fileAsset,
  imageAsset,
  indexLink,
  pageLink,
  type SeedDocument,
  seedIds,
  slug,
} from "./helpers.ts";

const weekdays = ["Tuesday", "Wednesday", "Thursday", "Friday"];

/** Site-wide documents: one of each, plus a file and a redirect. */
export const siteDocuments: SeedDocument[] = [
  {
    _id: "settings",
    _type: "settings",
    title: "Wren Alcott Illustration",
    language: "en-AU",
    description:
      "Illustration, picture books and limited edition prints inspired by the Tasmanian coast, made in a small Hobart studio.",
    footerText: "Example content: replace it with your own.",
    footerLinks: [
      { _type: "navLink", link: pageLink(seedIds.privacy) },
      {
        _type: "navLink",
        label: "Questions",
        link: pageLink(seedIds.commissions, "questions"),
      },
    ],
    isFooterSticky: true,
    email: "hello@example.com",
    // Reserved for fiction by the Australian regulator, as are the others here
    phone: "+61 491 570 006",
    address: {
      street: "12 Example Street",
      city: "Hobart",
      state: "TAS",
      postcode: "7000",
      country: "Australia",
    },
    openingHours: [
      {
        _type: "openingHoursEntry",
        days: weekdays,
        opens: "10:00",
        closes: "17:00",
      },
      {
        _type: "openingHoursEntry",
        days: ["Saturday"],
        opens: "10:00",
        closes: "14:30",
      },
    ],
    socialLinks: [
      {
        _type: "socialLink",
        platform: "instagram",
        url: "https://example.com/instagram",
      },
      {
        _type: "socialLink",
        platform: "behance",
        url: "https://example.com/behance",
      },
      {
        _type: "socialLink",
        platform: "website",
        label: "Newsletter",
        url: "https://example.com/newsletter",
      },
    ],
    ownerType: "localBusiness",
    ownerName: "Wren Alcott",
  },
  {
    _id: "branding",
    _type: "branding",
    favicon: { _type: "image", _sanityAsset: imageAsset("tab-icon") },
    theme: {
      _type: "theme",
      preset: "sunset",
      colorMode: "system",
      hasModeToggle: true,
    },
  },
  {
    _id: "navigation",
    _type: "navigation",
    items: [
      {
        _type: "navLink",
        label: "Home",
        link: pageLink("home"),
        icon: "home",
      },
      {
        _type: "navLink",
        label: "Portfolio",
        link: indexLink("projects"),
        icon: "images",
      },
      { _type: "navLink", link: pageLink(seedIds.prints), icon: "basket" },
      {
        _type: "navGroup",
        label: "Studio",
        icon: "users",
        links: [
          { _type: "navLink", link: pageLink(seedIds.about), icon: "user" },
          {
            _type: "navLink",
            link: pageLink(seedIds.events),
            icon: "calendar",
          },
          {
            _type: "navLink",
            label: "Blog",
            link: indexLink("blog"),
            icon: "book",
          },
        ],
      },
      {
        _type: "navLink",
        link: pageLink(seedIds.commissions),
        icon: "briefcase",
      },
      {
        _type: "navLink",
        link: pageLink(seedIds.contact),
        icon: "envelope",
        isButton: true,
      },
    ],
    layout: "standard",
    smallScreenLayout: "button",
    isFullWidth: true,
    isOverBanner: true,
    isSticky: true,
    isHidden: false,
  },
  {
    _id: "announcement",
    _type: "announcement",
    isEnabled: true,
    message: "Three new prints are in the shop.",
    links: [
      {
        _type: "navLink",
        label: "See the prints",
        link: pageLink(seedIds.prints),
      },
    ],
    isDismissible: true,
    background: "primary",
  },
  {
    _id: "projectOrder",
    _type: "projectOrder",
    projects: [seedIds.harbour, seedIds.nightWalks, seedIds.herbarium].map(
      (id) => ({ _type: "reference", _ref: id, _weak: true }),
    ),
    imageShape: "cropped",
  },
  {
    _id: seedIds.commissionGuide,
    _type: "sharedFile",
    title: "Commission guide",
    name: slug("commission-guide"),
    file: { _type: "file", _sanityAsset: fileAsset("commission-guide.pdf") },
  },
  {
    _id: "redirect-portfolio",
    _type: "redirect",
    from: "portfolio",
    to: indexLink("projects"),
    isPermanent: true,
  },
];
