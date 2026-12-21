import { toIsoDate } from "../lib/date.ts";
import {
  button,
  fileLink,
  heading,
  image,
  imageAsset,
  indexLink,
  list,
  pageLink,
  paragraph,
  paragraphs,
  type SeedDocument,
  type SeedSection,
  seedIds,
  slug,
  style,
  webLink,
} from "./helpers.ts";

const addDays = (date: Date, days: number) =>
  toIsoDate(
    new Date(date.getFullYear(), date.getMonth(), date.getDate() + days),
  );

const home: SeedDocument = {
  _id: "home",
  _type: "home",
  title: "Wren Alcott Illustration",
  sections: [
    {
      _type: "heroSection",
      heading: "Pictures of quiet places",
      subheading:
        "I'm Wren, an illustrator and printmaker in Hobart. I make picture books, posters and prints about the coast and the bush.",
      image: image(
        "harbour-dawn",
        "Three sailing boats on a calm harbour as the sun rises behind hills",
      ),
      moreImages: [
        image(
          "mountain-dusk",
          "Snow-capped mountains at dusk behind a row of pines",
        ),
        image("aurora-camp", "A glowing tent under a green and purple aurora"),
      ],
      buttons: [
        button("See my work", indexLink("projects")),
        button("Commission me", pageLink(seedIds.commissions), "outline"),
      ],
      layout: "overlay",
      isFullHeight: true,
      style: style("default", "normal"),
    },
    {
      _type: "cardGridSection",
      heading: "Recent work",
      source: "projects",
      count: 3,
      columns: 3,
      style: style("default", "wide"),
    },
    {
      _type: "imageTextSection",
      heading: "From the studio",
      text: [
        paragraph(
          "Everything starts with a sketchbook, a thermos and a long walk. Back at the desk, those drawings become ",
          { text: "books, posters and prints", mark: "strong" },
          ".",
        ),
        paragraph("Visitors are welcome from Tuesday to Saturday."),
      ],
      image: image(
        "studio",
        "A desk with brushes, a plant and prints pinned to the wall",
      ),
      imagePosition: "right",
      buttons: [button("About me", pageLink(seedIds.about), "outline")],
      style: style("muted", "normal"),
    },
    {
      _type: "cardGridSection",
      heading: "How we can work together",
      intro: paragraphs("Three ways to get a picture made."),
      source: "manual",
      cards: [
        {
          _type: "card",
          title: "Commissions",
          text: paragraphs("Covers, campaigns, packaging and murals."),
          image: image("wren", "A blue wren perched on a leafy branch"),
          link: pageLink(seedIds.commissions),
        },
        {
          _type: "card",
          title: "Prints",
          text: paragraphs("Small editions, signed and numbered."),
          image: image(
            "botanical",
            "A leafy stem with three red flowers on a cream background",
          ),
          link: pageLink(seedIds.prints),
        },
        {
          _type: "card",
          title: "Workshops",
          text: paragraphs("Drawing outdoors, for beginners and the rusty."),
          image: image(
            "pine-forest",
            "Layers of pine trees fading into morning mist",
          ),
          link: pageLink(seedIds.events),
        },
      ],
      columns: 3,
      style: style("default", "wide"),
    },
    {
      _type: "testimonialsSection",
      heading: "Kind words",
      testimonials: [
        {
          _type: "testimonial",
          quote:
            "Wren understood the story straight away. The first sketches were already better than what I'd imagined.",
          name: "Imogen Vale",
          role: "Author, Harbour Stories",
        },
        {
          _type: "testimonial",
          quote:
            "People were stealing our posters off the walls. We printed more, and they stole those too.",
          name: "Dorian Pell",
          role: "Director, Summit Arts Festival",
        },
        {
          _type: "testimonial",
          quote: "On time, on budget and a pleasure from start to finish.",
          name: "Saskia Wynn",
          role: "Founder, Fernleaf Tea",
        },
      ],
      style: style("muted", "wide"),
    },
    {
      _type: "logosSection",
      heading: "Clients",
      logos: [
        {
          _type: "logo",
          _sanityAsset: imageAsset("logo-tern"),
          alt: "Tern & Tide Press",
          url: "https://example.com/tern-and-tide",
        },
        {
          _type: "logo",
          _sanityAsset: imageAsset("logo-fern"),
          alt: "Fernleaf Tea",
          url: "https://example.com/fernleaf",
        },
        {
          _type: "logo",
          _sanityAsset: imageAsset("logo-tide"),
          alt: "Slack Water Swimming Club",
        },
        {
          _type: "logo",
          _sanityAsset: imageAsset("logo-summit"),
          alt: "Summit Arts Festival",
        },
      ],
      style: style("default", "normal"),
    },
    {
      _type: "cardGridSection",
      heading: "Latest from the blog",
      source: "posts",
      count: 3,
      columns: 3,
      style: style("default", "wide"),
    },
    {
      _type: "callToActionSection",
      heading: "Have a project in mind?",
      text: paragraphs("Tell me about it. I reply within two working days."),
      buttons: [
        button("Get in touch", pageLink(seedIds.contact)),
        button(
          "See prices",
          pageLink(seedIds.commissions, "packages"),
          "outline",
        ),
      ],
      style: style("primary", "narrow"),
    },
  ],
};

const about: SeedDocument = {
  _id: seedIds.about,
  _type: "page",
  title: "About",
  path: slug("about"),
  sections: [
    {
      _type: "richTextSection",
      content: [
        {
          _type: "imageBlock",
          image: { _type: "image", _sanityAsset: imageAsset("portrait") },
          alt: "Illustrated portrait of Wren, with long brown hair and round red glasses",
          size: "small",
          alignment: "wrapLeft",
        },
        ...paragraphs(
          "I'm an illustrator and printmaker working from a small studio in Hobart. I grew up on the coast, and most of my pictures still have water in them somewhere.",
          "I've illustrated two books, painted a nine-metre bird and drawn more pine trees than I can count. I work in gouache, cut paper and pixels, often all at once.",
        ),
        paragraph("You can see the results in ", {
          text: "my portfolio",
          link: indexLink("projects"),
        }),
      ],
      style: style("default", "narrow"),
    },
    {
      _type: "timelineSection",
      heading: "Experience",
      entries: [
        {
          _type: "timelineEntry",
          title: "Illustrator and printmaker",
          organisation: "Self-employed, Hobart",
          period: "2021 – present",
          description: paragraphs("Books, posters, packaging and murals."),
        },
        {
          _type: "timelineEntry",
          title: "Background artist",
          organisation: "Paper Lantern Films, Melbourne",
          period: "2018 – 2021",
          description: paragraphs("Painted backgrounds for three short films."),
        },
        {
          _type: "timelineEntry",
          title: "Bachelor of Fine Arts",
          organisation: "Southern School of Art",
          period: "2015 – 2017",
        },
      ],
      style: style("muted", "narrow"),
    },
    {
      _type: "creditsSection",
      heading: "Selected exhibitions",
      groups: [
        {
          _type: "creditGroup",
          title: "Solo",
          credits: [
            {
              _type: "credit",
              title: "Slack Water",
              role: "Prints and drawings",
              company: "Example Gallery, Hobart",
              year: "2026",
            },
            {
              _type: "credit",
              title: "Small Weather",
              role: "Works on paper",
              company: "The Boatshed, Launceston",
              year: "2024",
            },
          ],
        },
        {
          _type: "creditGroup",
          title: "Group",
          credits: [
            {
              _type: "credit",
              title: "Printmakers of the South",
              company: "Harbour Hall, Hobart",
              year: "2025",
            },
            {
              _type: "credit",
              title: "Paper, Scissors",
              company: "Lantern House, Melbourne",
              year: "2022",
            },
          ],
        },
      ],
      style: style("default", "normal"),
    },
    {
      _type: "pressSection",
      heading: "Press and awards",
      items: [
        {
          _type: "pressItem",
          name: "The Example Review",
          detail: "July 2026",
          quote: "A picture book that makes you want to get up early.",
          url: "https://example.com/review",
        },
        {
          _type: "pressItem",
          name: "Picture Book of the Year",
          detail: "Shortlisted, Example Book Awards 2026",
          image: image("logo-summit", "Example Book Awards"),
        },
      ],
      style: style("muted", "normal"),
    },
    {
      _type: "peopleSection",
      heading: "The studio",
      people: [
        {
          _type: "person",
          name: "Wren Alcott",
          role: "Illustrator",
          photo: image(
            "portrait",
            "Illustrated portrait of Wren, with long brown hair and round red glasses",
          ),
          bio: paragraphs("Draws the pictures and drinks the tea."),
          email: "wren@example.com",
        },
        {
          _type: "person",
          name: "Otis Merrow",
          role: "Studio manager",
          bio: paragraphs("Looks after orders, schedules and the press."),
          email: "otis@example.com",
          phone: "+61 491 570 156",
        },
        {
          _type: "person",
          name: "Lena Marsh",
          role: "Agent, Example Artists",
          bio: paragraphs("Contact Lena about books and licensing."),
          email: "lena@example.com",
          url: "https://example.com/artists",
        },
      ],
      columns: 3,
      style: style("default", "normal"),
    },
  ],
  seo: {
    _type: "seo",
    description:
      "Meet Wren Alcott, an illustrator and printmaker in Hobart who makes picture books, posters and prints about the coast.",
  },
};

const commissions: SeedDocument = {
  _id: seedIds.commissions,
  _type: "page",
  title: "Commissions",
  path: slug("commissions"),
  sections: [
    {
      _type: "heroSection",
      heading: "Commission an illustration",
      subheading:
        "For books, brands, festivals and the occasional very large wall.",
      image: image("wren", "A blue wren perched on a leafy branch"),
      buttons: [
        button("See packages", pageLink(seedIds.commissions, "packages")),
        button(
          "Download the guide",
          fileLink(seedIds.commissionGuide),
          "outline",
        ),
      ],
      layout: "split",
      style: style("default", "normal"),
    },
    {
      _type: "pricingSection",
      anchor: "packages",
      heading: "Packages",
      intro: paragraphs("Every package includes files for print and web."),
      plans: [
        {
          _type: "plan",
          name: "Spot illustration",
          price: "From $280",
          period: "incl. GST",
          description: "One small drawing for an article, menu or card.",
          features: ["Two rough sketches", "One round of changes"],
          buttons: [button("Enquire", pageLink(seedIds.contact), "outline")],
        },
        {
          _type: "plan",
          name: "Full page",
          badge: "Most popular",
          price: "From $750",
          period: "incl. GST",
          description: "A detailed scene for a cover, poster or feature.",
          features: [
            "Three rough sketches",
            "Two rounds of changes",
            "A signed print of the artwork",
          ],
          buttons: [button("Enquire", pageLink(seedIds.contact))],
        },
        {
          _type: "plan",
          name: "Book or campaign",
          price: "From $3,200",
          period: "incl. GST",
          description: "A cover and a set of matching illustrations.",
          features: [
            "Character and colour studies",
            "Two rounds of changes for each piece",
            "Hand lettering",
          ],
          buttons: [button("Enquire", pageLink(seedIds.contact), "outline")],
        },
      ],
      style: style("muted", "wide"),
    },
    {
      _type: "faqSection",
      anchor: "questions",
      heading: "Questions and answers",
      items: [
        {
          _type: "faqItem",
          question: "How long does a commission take?",
          answer: paragraphs(
            "Two to three weeks for a single illustration, and three months or more for a book.",
          ),
        },
        {
          _type: "faqItem",
          question: "Do I own the artwork?",
          answer: paragraphs(
            "You get a licence for the uses we agree on, and I keep the copyright. Full ownership can be arranged.",
          ),
        },
        {
          _type: "faqItem",
          question: "Can I commission a gift?",
          answer: [
            paragraph(
              "Yes. Allow four weeks, or choose one of ",
              { text: "the prints", link: pageLink(seedIds.prints) },
              " if you need something sooner.",
            ),
          ],
        },
      ],
      style: style("default", "narrow"),
    },
    {
      _type: "cardGridSection",
      heading: "Commissioned work",
      source: "chosen",
      chosen: [seedIds.nightWalks, seedIds.herbarium, seedIds.wren].map(
        (id) => ({ _type: "reference", _ref: id }),
      ),
      columns: 3,
      style: style("muted", "wide"),
    },
  ],
  seo: {
    _type: "seo",
    description:
      "Commission an illustration for your book, brand or event. See packages, prices and answers to common questions.",
  },
};

const prints: SeedDocument = {
  _id: seedIds.prints,
  _type: "page",
  title: "Prints",
  path: slug("prints"),
  sections: [
    {
      _type: "gallerySection",
      heading: "Limited editions",
      intro: paragraphs(
        "Screen prints on cotton paper, signed and numbered. Click one to see it larger.",
      ),
      layout: "original",
      columns: 3,
      images: [
        {
          _type: "galleryImage",
          _sanityAsset: imageAsset("lighthouse"),
          alt: "A striped lighthouse shining across the sea at night",
          title: "The Keeper",
          medium: "Screen print, 2026",
          dimensions: "45 × 60 cm",
          availability: "available",
        },
        {
          _type: "galleryImage",
          _sanityAsset: imageAsset("mountain-dusk"),
          alt: "Snow-capped mountains at dusk behind a row of pines",
          title: "Two Peaks",
          medium: "Screen print, 2026",
          dimensions: "60 × 45 cm",
          availability: "reserved",
        },
        {
          _type: "galleryImage",
          _sanityAsset: imageAsset("botanical"),
          alt: "A leafy stem with three red flowers on a cream background",
          title: "Waratah",
          medium: "Screen print, 2026",
          dimensions: "40 × 50 cm",
          availability: "available",
        },
        {
          _type: "galleryImage",
          _sanityAsset: imageAsset("wren"),
          alt: "A blue wren perched on a leafy branch",
          title: "Blue Wren",
          medium: "Screen print, 2026",
          dimensions: "40 × 30 cm",
          availability: "sold",
        },
        {
          _type: "galleryImage",
          _sanityAsset: imageAsset("pine-forest"),
          alt: "Layers of pine trees fading into morning mist",
          title: "Morning Pines",
          medium: "Screen print, 2026",
          dimensions: "45 × 60 cm",
          availability: "available",
        },
      ],
      style: style("default", "wide"),
    },
    {
      _type: "priceListSection",
      heading: "Prices",
      intro: paragraphs("Postage within Australia is included."),
      items: [
        {
          _type: "priceListItem",
          name: "Small print",
          price: "$90",
          description: "Up to 40 × 50 cm, in an edition of 100.",
        },
        {
          _type: "priceListItem",
          name: "Large print",
          price: "$160",
          description: "Up to 45 × 60 cm, in an edition of 50.",
        },
        { _type: "priceListItem", name: "Framing", price: "From $120" },
      ],
      style: style("muted", "narrow"),
    },
    {
      _type: "callToActionSection",
      heading: "Want one?",
      text: paragraphs("Email the studio with the name of the print."),
      buttons: [button("Contact the studio", pageLink(seedIds.contact))],
      style: style("primary", "narrow"),
    },
  ],
  seo: {
    _type: "seo",
    description:
      "Limited edition screen prints of the Tasmanian coast and bush, signed and numbered by Wren Alcott.",
  },
};

const buildEvents = (today: Date): SeedDocument => ({
  _id: seedIds.events,
  _type: "page",
  title: "Events and workshops",
  path: slug("events"),
  sections: [
    {
      _type: "eventsSection",
      heading: "What's on",
      events: [
        {
          _type: "event",
          title: "Drawing outdoors",
          startsOn: addDays(today, 21),
          time: "10 am – 1 pm",
          venue: "Royal Example Gardens, Hobart",
          description:
            "A relaxed morning workshop for beginners. All materials are provided.",
          buttons: [
            button("Book a place", webLink("https://example.com/book")),
          ],
        },
        {
          _type: "event",
          title: "Slack Water",
          startsOn: addDays(today, 60),
          endsOn: addDays(today, 81),
          time: "Tuesday to Sunday, 10 am – 5 pm",
          venue: "Example Gallery, Hobart",
          description: "An exhibition of new prints and drawings.",
        },
        {
          _type: "event",
          title: "Open studio",
          startsOn: addDays(today, -35),
          time: "From 11 am",
          venue: "12 Example Street, Hobart",
        },
        {
          _type: "event",
          title: "Harbour Stories book launch",
          startsOn: addDays(today, -120),
          time: "6 pm",
          venue: "Example Books, Hobart",
        },
      ],
      isPastHidden: false,
      style: style("default", "narrow"),
    },
    {
      _type: "imageTextSection",
      heading: "Workshops for groups",
      text: paragraphs(
        "I also run workshops for schools, libraries and teams of up to 20 people.",
      ),
      image: image(
        "pine-forest",
        "Layers of pine trees fading into morning mist",
      ),
      imagePosition: "left",
      buttons: [button("Ask about a workshop", pageLink(seedIds.contact))],
      style: style("muted", "normal"),
    },
  ],
  seo: {
    _type: "seo",
    description:
      "Upcoming drawing workshops, exhibitions and open studio days with illustrator Wren Alcott in Hobart.",
  },
});

const contactSections: SeedSection[] = [
  {
    _type: "contactSection",
    heading: "Say hello",
    intro: paragraphs("Email is best. I reply within two working days."),
    style: style("default", "narrow"),
  },
  {
    _type: "richTextSection",
    isHidden: true,
    content: [
      heading("h2", "Holiday closure"),
      ...paragraphs(
        "An example of a hidden section. Turn off “Hide this section” when the studio is closed.",
      ),
    ],
    style: style("primary", "narrow"),
  },
  {
    _type: "embedSection",
    heading: "Find the studio",
    code: "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sHobart+Tasmania!6i13",
    title: "Map of Hobart",
    height: "medium",
    style: style("muted", "normal"),
  },
];

const contact: SeedDocument = {
  _id: seedIds.contact,
  _type: "page",
  title: "Contact",
  path: slug("contact"),
  sections: contactSections,
  seo: {
    _type: "seo",
    description:
      "Contact Wren Alcott about commissions, prints and workshops, or visit the studio in Hobart.",
  },
};

const privacy: SeedDocument = {
  _id: seedIds.privacy,
  _type: "page",
  title: "Privacy",
  path: slug("privacy"),
  sections: [
    {
      _type: "richTextSection",
      content: [
        ...paragraphs(
          "This is example text, not legal advice. Replace it with your own privacy policy.",
        ),
        heading("h2", "What to cover"),
        ...list(
          "bullet",
          "What you collect, such as names and email addresses",
          "Why you collect it and how long you keep it",
          "How people can ask to see or delete their details",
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

/** The home page and every other page, with events dated around `today`. */
export const buildPages = (today: Date): SeedDocument[] => [
  home,
  about,
  commissions,
  prints,
  buildEvents(today),
  contact,
  privacy,
];
