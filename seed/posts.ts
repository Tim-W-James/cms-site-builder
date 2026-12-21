import {
  fileAsset,
  heading,
  image,
  imageAsset,
  list,
  pageLink,
  paragraph,
  paragraphs,
  quote,
  richParagraph,
  type SeedDocument,
  seedIds,
  slug,
} from "./helpers.ts";

const articles: SeedDocument[] = [
  {
    _id: seedIds.sketchbook,
    _type: "post",
    title: "Keeping a sketchbook outdoors",
    path: slug("keeping-a-sketchbook"),
    publishedAt: "2026-11-18",
    excerpt:
      "What I carry, how I choose a spot, and why most of the pages are meant to be bad.",
    coverImage: image(
      "pine-forest",
      "Layers of pine trees fading into morning mist",
    ),
    tags: ["Process", "Sketchbooks"],
    hasHeadingLinks: true,
    content: [
      paragraph(
        "Almost every finished piece on this website started as a ",
        { text: "ten-minute drawing", mark: "strong" },
        " made outside. It's usually smudged, often damp and ",
        { text: "never", mark: "em" },
        " something I'd frame.",
      ),
      heading("h2", "What I carry"),
      ...list(
        "bullet",
        "A pocket sketchbook with heavy paper",
        "Two pencils and one waterproof pen",
        "A travel palette with six colours",
        "A bulldog clip, for the wind",
      ),
      heading("h2", "Choosing a spot"),
      {
        _type: "imageBlock",
        image: { _type: "image", _sanityAsset: imageAsset("mountain-dusk") },
        alt: "Snow-capped mountains at dusk behind a row of pines",
        caption: "Painted from a car park, as many of the best ones are",
        size: "medium",
        alignment: "wrapLeft",
      },
      ...paragraphs(
        "I look for three layers: something close, something in the middle and something far away. If I can squint and still tell them apart, there's a picture in it.",
      ),
      richParagraph(
        "It helps to check the ",
        {
          text: "values",
          tooltip: "How light or dark each part is, ignoring its colour",
        },
        " before anything else.",
      ),
      ...paragraphs(
        "Then I set a timer. Ten minutes is long enough to notice things and too short to fuss over them.",
      ),
      quote("A sketchbook is a place to look, not a place to perform."),
      heading("h2", "A simple routine"),
      ...list(
        "number",
        "Draw the biggest shapes first",
        "Add the darkest darks",
        "Write down the colours you can't mix",
        "Stop when the timer rings",
      ),
      richParagraph(
        "The aim is ",
        { text: "a finished drawing", mark: "strike-through" },
        " a full page. If you'd like to try it with company, come along to ",
        { text: "a workshop", link: pageLink(seedIds.events) },
        " ",
        {
          icon: "calendar",
          tooltip: "See upcoming events",
          link: pageLink(seedIds.events),
        },
      ),
    ],
    seo: {
      _type: "seo",
      description:
        "An illustrator's guide to drawing outdoors: what to carry, how to choose a spot and a simple ten-minute routine.",
    },
  },
  {
    _id: "seed-post-making-harbour-stories",
    _type: "post",
    title: "Making Harbour Stories",
    path: slug("making-harbour-stories"),
    publishedAt: "2026-09-02",
    excerpt:
      "From a scribble on a ferry ticket to a finished picture book, in four stages.",
    coverImage: image(
      "harbour-dawn",
      "Three sailing boats on a calm harbour as the sun rises behind hills",
    ),
    tags: ["Process", "Books"],
    content: [
      paragraph(
        { text: "Harbour Stories", link: pageLink(seedIds.harbour) },
        " took 14 months from the first scribble to the finished book. Here's where the time went.",
      ),
      heading("h3", "Thumbnails"),
      ...paragraphs(
        "Every spread starts as a drawing the size of a postage stamp. If it doesn't work that small, no amount of detail will save it.",
      ),
      heading("h3", "Colour"),
      ...paragraphs(
        "I painted one long strip that ran from night to mid-morning, then cut it into 14 pieces. Each piece became the palette for a spread.",
      ),
      {
        _type: "galleryBlock",
        layout: "square",
        columns: 3,
        images: [
          {
            _type: "galleryImage",
            _sanityAsset: imageAsset("lighthouse"),
            alt: "A striped lighthouse shining across the sea at night",
            caption: "Night",
          },
          {
            _type: "galleryImage",
            _sanityAsset: imageAsset("harbour-dawn"),
            alt: "Three sailing boats on a calm harbour at sunrise",
            caption: "Dawn",
          },
          {
            _type: "galleryImage",
            _sanityAsset: imageAsset("rooftops"),
            alt: "Colourful rooftops stacked up a hillside",
            caption: "Morning",
          },
        ],
      },
    ],
  },
  {
    _id: "seed-post-how-commissions-work",
    _type: "post",
    title: "How a commission works",
    path: slug("how-a-commission-works"),
    publishedAt: "2026-06-24",
    excerpt:
      "What happens between your first email and the finished artwork, and how to get the best result.",
    coverImage: image(
      "studio",
      "A desk with brushes, a plant and prints pinned to the wall",
    ),
    tags: ["Commissions"],
    content: [
      ...paragraphs(
        "The best briefs I get are short. Tell me who the picture is for, where they'll see it and how you'd like them to feel.",
      ),
      heading("h2", "The steps"),
      ...list(
        "number",
        "We have a short call, and I send a quote",
        "You choose one of three rough sketches",
        "I make the artwork, with two rounds of changes",
        "You get print and web files",
      ),
      heading("h2", "The guide"),
      ...paragraphs("Prices and timing are all in here."),
      {
        _type: "fileBlock",
        file: {
          _type: "file",
          _sanityAsset: fileAsset("commission-guide.pdf"),
        },
        title: "Commission guide",
        showPreview: true,
      },
    ],
  },
  {
    _id: "seed-post-scans-for-the-web",
    _type: "post",
    title: "Getting scans ready for the web",
    path: slug("scans-for-the-web"),
    publishedAt: "2026-05-13",
    excerpt:
      "How I turn a folder of enormous scans into pictures that load quickly.",
    coverImage: image(
      "studio",
      "A desk with brushes, a plant and prints pinned to the wall",
    ),
    tags: ["Process"],
    hasHeadingLinks: true,
    content: [
      richParagraph(
        "My scanner saves huge ",
        { text: ".png", mark: "code" },
        " files, which are perfect for printing and far too slow for a website.",
      ),
      heading("h2", "Shrinking a whole folder"),
      richParagraph(
        "I use a free tool called ImageMagick. This makes a smaller copy of every scan and leaves the originals alone.",
      ),
      {
        _type: "codeBlock",
        language: "bash",
        hasCopyButton: true,
        code: `# Save a web-sized copy of each scan
mkdir -p web
for scan in *.png; do
  magick "$scan" -resize 2000x -quality 82 "web/\${scan%.png}.jpg"
done`,
      },
      heading("h2", "Checking the colours"),
      ...paragraphs(
        "Compare a few copies with the originals before you upload them. Reds shift first, so I start with the waratahs.",
      ),
    ],
  },
  {
    _id: "seed-post-films-for-painters",
    _type: "post",
    title: "What animation taught me about backgrounds",
    path: slug("animation-and-backgrounds"),
    publishedAt: "2026-04-09",
    excerpt:
      "Watch an animated film with the sound off and look behind the characters.",
    coverImage: image("rooftops", "Colourful rooftops stacked up a hillside"),
    tags: ["Animation", "Process"],
    content: [
      ...paragraphs(
        "A good background tells you the time, the weather and the mood before anyone moves. Then it gets out of the way.",
      ),
      {
        _type: "videoBlock",
        url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
        title: "Big Buck Bunny, an animated short film",
        shape: "widescreen",
        caption:
          "Example video: Big Buck Bunny © Blender Foundation, CC BY 3.0",
      },
      ...paragraphs(
        "Notice how the far trees are paler and softer than the near ones. It's the same trick I use in prints.",
      ),
    ],
  },
];

/** Short monthly posts, which also give the blog a second page. */
const printsOfTheMonth = [
  {
    month: "October",
    date: "2026-10-01",
    print: "Blue Wren",
    image: image("wren", "A blue wren perched on a leafy branch"),
    note: "He visits the studio window most mornings and has never once sat still.",
  },
  {
    month: "September",
    date: "2026-09-01",
    print: "Waratah",
    image: image(
      "botanical",
      "A leafy stem with three red flowers on a cream background",
    ),
    note: "The first print from the Island Herbarium series, in five colours.",
  },
  {
    month: "August",
    date: "2026-08-01",
    print: "Camp at Cold Creek",
    image: image(
      "aurora-camp",
      "A glowing tent under a green and purple aurora",
    ),
    note: "The aurora lasted eight minutes. The print took eight weeks.",
  },
  {
    month: "July",
    date: "2026-07-01",
    print: "Two Peaks",
    image: image(
      "mountain-dusk",
      "Snow-capped mountains at dusk behind a row of pines",
    ),
    note: "The purple is three thin layers, which is why no two copies match.",
  },
  {
    month: "June",
    date: "2026-06-01",
    print: "The Keeper",
    image: image(
      "lighthouse",
      "A striped lighthouse shining across the sea at night",
    ),
    note: "For the longest nights of the year, the brightest lamp I could mix.",
  },
  {
    month: "May",
    date: "2026-05-01",
    print: "Morning Pines",
    image: image(
      "pine-forest",
      "Layers of pine trees fading into morning mist",
    ),
    note: "Four greens, from nearly black to nearly nothing.",
  },
  {
    month: "April",
    date: "2026-04-01",
    print: "Hill Street",
    image: image("rooftops", "Colourful rooftops stacked up a hillside"),
    note: "Every lit window is someone I know.",
  },
  {
    month: "March",
    date: "2026-03-01",
    print: "Slack Water",
    image: image(
      "harbour-dawn",
      "Three sailing boats on a calm harbour as the sun rises behind hills",
    ),
    note: "The few still minutes between the tide going out and coming in.",
  },
  {
    month: "February",
    date: "2026-02-01",
    print: "The Desk",
    image: image(
      "studio",
      "A desk with brushes, a plant and prints pinned to the wall",
    ),
    note: "A tidy version of the studio, drawn entirely from imagination.",
  },
].map(
  ({ month, date, print, image: coverImage, note }): SeedDocument => ({
    _id: `seed-post-print-${month.toLowerCase()}`,
    _type: "post",
    title: `Print of the month: ${print}`,
    path: slug(`print-of-the-month-${month.toLowerCase()}`),
    publishedAt: date,
    excerpt: note,
    coverImage,
    tags: ["Prints"],
    content: [
      paragraph(note),
      paragraph(
        `${print} is the print of the month for ${month}. `,
        { text: "See all the prints", link: pageLink(seedIds.prints) },
        ".",
      ),
    ],
  }),
);

export const posts = [...articles, ...printsOfTheMonth];
