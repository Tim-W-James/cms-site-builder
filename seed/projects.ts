import {
  button,
  heading,
  image,
  imageAsset,
  list,
  pageLink,
  paragraph,
  paragraphs,
  quote,
  type SeedDocument,
  seedIds,
  slug,
  style,
  webLink,
} from "./helpers.ts";

/** Portfolio projects, from a full case study to a short entry. */
export const projects: SeedDocument[] = [
  {
    _id: seedIds.harbour,
    _type: "project",
    title: "Harbour Stories",
    path: slug("harbour-stories"),
    summary:
      "A picture book about a small boat that sets out to find where the sun sleeps.",
    coverImage: image(
      "harbour-dawn",
      "Three sailing boats on a calm harbour as the sun rises behind hills",
    ),
    when: "2026",
    client: "Tern & Tide Press",
    tags: ["Books", "Coast"],
    link: webLink("https://example.com/harbour-stories"),
    content: [
      ...paragraphs(
        "Harbour Stories is a 32-page picture book for children aged three to seven. I illustrated every page, hand-lettered the cover and designed the endpapers.",
      ),
      heading("h2", "Finding the light"),
      ...paragraphs(
        "The whole story takes place in a single morning, so colour had to do the work of a clock. Each spread is a little warmer than the one before it.",
      ),
      quote("Every page turn feels like ten minutes of sunrise."),
      heading("h2", "What I made"),
      ...list(
        "bullet",
        "Cover, endpapers and 14 double-page spreads",
        "Hand-lettered title",
        "A set of four bookshop posters",
      ),
    ],
    details: [
      { _type: "projectDetail", label: "Author", value: "Imogen Vale" },
      {
        _type: "projectDetail",
        label: "Design",
        value: "Wren Alcott\nOtis Merrow",
      },
      {
        _type: "projectDetail",
        label: "Medium",
        value: "Gouache and digital collage",
      },
    ],
    sections: [
      {
        _type: "gallerySection",
        heading: "From the book",
        layout: "original",
        columns: 3,
        images: [
          {
            _type: "galleryImage",
            _sanityAsset: imageAsset("harbour-dawn"),
            alt: "Three sailing boats on a calm harbour at sunrise",
            caption: "The opening spread",
          },
          {
            _type: "galleryImage",
            _sanityAsset: imageAsset("lighthouse"),
            alt: "A striped lighthouse shining across the sea at night",
            caption: "The keeper waves goodnight",
          },
          {
            _type: "galleryImage",
            _sanityAsset: imageAsset("rooftops"),
            alt: "Colourful rooftops stacked up a hillside",
            caption: "Home again",
          },
        ],
        style: style("muted", "wide"),
      },
    ],
    seo: {
      _type: "seo",
      description:
        "Illustrations for Harbour Stories, a picture book about a small boat that sets out to find where the sun sleeps.",
    },
  },
  {
    _id: seedIds.nightWalks,
    _type: "project",
    title: "Night Walks",
    path: slug("night-walks"),
    summary:
      "Posters for a winter festival held outdoors, after dark, in the rain.",
    coverImage: image(
      "aurora-camp",
      "A glowing tent under a green and purple aurora",
    ),
    when: "Winter 2025",
    client: "Summit Arts Festival",
    tags: ["Posters", "Night"],
    content: paragraphs(
      "Five posters, one for each night of the festival. They share a skyline, so they join into a single panorama when they're hung side by side.",
      "The inks were chosen to stay readable under orange street lights, which is where most people saw them.",
    ),
    sections: [
      {
        _type: "gallerySection",
        heading: "Two of the five",
        layout: "square",
        columns: 2,
        images: [
          {
            _type: "galleryImage",
            _sanityAsset: imageAsset("aurora-camp"),
            alt: "A glowing tent under a green and purple aurora",
          },
          {
            _type: "galleryImage",
            _sanityAsset: imageAsset("mountain-dusk"),
            alt: "Snow-capped mountains at dusk behind a row of pines",
          },
        ],
        style: style("default", "normal"),
      },
    ],
  },
  {
    _id: seedIds.herbarium,
    _type: "project",
    title: "Island Herbarium",
    path: slug("island-herbarium"),
    summary: "Packaging for a range of teas, with a native plant on each tin.",
    coverImage: image(
      "botanical",
      "A leafy stem with three red flowers on a cream background",
    ),
    when: "2025",
    client: "Fernleaf Tea",
    tags: ["Packaging", "Plants"],
    content: [
      paragraph(
        "Twelve plants, drawn from life and simplified until they still read at the size of a thumbnail. There's more on how I work from plants in ",
        {
          text: "Keeping a sketchbook outdoors",
          link: pageLink(seedIds.sketchbook),
        },
        ".",
      ),
    ],
    details: [
      { _type: "projectDetail", label: "Medium", value: "Cut paper" },
      { _type: "projectDetail", label: "Size", value: "90 × 120 mm" },
    ],
  },
  {
    _id: seedIds.rooftops,
    _type: "project",
    title: "Rooftops",
    path: slug("rooftops"),
    summary: "Backgrounds and title cards for an animated short film.",
    coverImage: image("rooftops", "Colourful rooftops stacked up a hillside"),
    when: "2024",
    client: "Paper Lantern Films",
    tags: ["Animation", "Towns"],
    content: paragraphs(
      "A street that changes colour as its windows light up one at a time. I painted the backgrounds in layers so that the camera could move between the houses.",
    ),
    sections: [
      {
        _type: "videoSection",
        heading: "Watch a film",
        url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
        title: "Big Buck Bunny, an animated short film",
        shape: "widescreen",
        caption:
          "Example video: Big Buck Bunny © Blender Foundation, CC BY 3.0. Replace it with your own.",
        style: style("default", "normal"),
      },
    ],
  },
  {
    _id: seedIds.lighthouse,
    _type: "project",
    title: "The Keeper's Log",
    path: slug("keepers-log"),
    summary: "Chapter illustrations for a novel set on a remote lighthouse.",
    coverImage: image(
      "lighthouse",
      "A striped lighthouse shining across the sea at night",
    ),
    when: "2024",
    client: "Tern & Tide Press",
    tags: ["Books", "Coast", "Night"],
    content: paragraphs(
      "One small drawing opens each of the 22 chapters. The lamp is in all of them, though it's sometimes hard to find.",
    ),
  },
  {
    _id: seedIds.wren,
    _type: "project",
    title: "Blue Wren Mural",
    path: slug("blue-wren-mural"),
    summary: "A nine-metre mural for a primary school library.",
    coverImage: image("wren", "A blue wren perched on a leafy branch"),
    when: "2023",
    client: "Fern Valley Primary School",
    tags: ["Murals", "Plants"],
    content: paragraphs(
      "Painted over two weeks with help from 60 students, who each added a leaf.",
    ),
    sections: [
      {
        _type: "callToActionSection",
        heading: "Have a wall that needs a bird?",
        text: paragraphs(
          "Murals for schools, cafés and offices are booked a term ahead.",
        ),
        buttons: [button("See commissions", pageLink(seedIds.commissions))],
        style: style("primary", "narrow"),
      },
    ],
  },
];
