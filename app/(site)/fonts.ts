import {
  DM_Sans,
  Inter,
  Lora,
  Merriweather,
  Montserrat,
  Nunito,
  Playfair_Display,
  Poppins,
  Source_Sans_3,
  Space_Grotesk,
} from "next/font/google";
import type { FontKey } from "@/lib/theme/fontOptions";

// Each `variable` must match the font's `cssVariable` in `lib/theme/fontOptions.ts`.
// `preload: false` means only the font the theme uses is downloaded.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  preload: false,
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  preload: false,
});
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  preload: false,
});
const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  preload: false,
});
const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  preload: false,
  weight: ["300", "400", "500", "600", "700", "800"],
});
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  preload: false,
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  preload: false,
});
const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  preload: false,
});
const merriweather = Merriweather({
  subsets: ["latin"],
  variable: "--font-merriweather",
  preload: false,
});
const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  preload: false,
});

const fonts = {
  inter,
  dmSans,
  montserrat,
  nunito,
  poppins,
  sourceSans,
  spaceGrotesk,
  lora,
  merriweather,
  playfairDisplay,
} satisfies Record<FontKey, { variable: string }>;

/** Classes defining every font's CSS variable, for the `<html>` element. */
export const fontVariablesClassName = Object.values(fonts)
  .map(({ variable }) => variable)
  .join(" ");
