import { Image } from "next-sanity/image";
import Navigation, { type MenuLayout } from "@/components/navigation/Nav";
import ScrollAwareHeader from "@/components/navigation/ScrollAwareHeader";
import TabBar from "@/components/navigation/TabBar";
import { publicEnv } from "@/lib/env/public";
import { toNavEntries } from "@/lib/navigation";
import type {
  Branding,
  Navigation as NavigationData,
} from "@/lib/sanity/queries";

/** How the header sits in the page frame set up by the site layout. */
const placementClassNames: Partial<Record<MenuLayout, string>> = {
  side: "lg:sticky lg:top-0 lg:row-span-full lg:h-dvh lg:self-start lg:overflow-y-auto lg:border-r",
  hero: "z-20 bg-background over-hero:col-start-1 over-hero:row-span-full over-hero:self-start overlaid:surface-overlay",
};

/**
 * Wherever the menu expands in place, a sticky header scrolls so that a long
 * menu stays reachable. Wide rows can't, as that would clip their dropdowns.
 */
const stickyClassName = (layout: MenuLayout) =>
  `sticky top-0 z-20 bg-background ${
    layout === "button"
      ? "max-h-dvh overflow-y-auto"
      : "max-lg:max-h-dvh max-lg:overflow-y-auto"
  }`;

/** The logo and menu, plus the tab bar when small screens use one. */
const Header = ({
  siteTitle,
  logo,
  navigation,
  layout,
  hasModeToggle,
}: {
  siteTitle: string;
  logo: Branding["logo"];
  navigation: NavigationData;
  layout: MenuLayout;
  hasModeToggle: boolean;
}) => {
  const entries = toNavEntries(navigation);
  const hasTabBar =
    navigation.smallScreenLayout === "tabs" && entries.length > 0;
  // Without stickiness, a header over the banner scrolls away unchanged
  const HeaderElement =
    layout === "hero" && navigation.isSticky ? ScrollAwareHeader : "header";
  return (
    <>
      <HeaderElement
        className={`${placementClassNames[layout] ?? ""} ${navigation.isSticky ? stickyClassName(layout) : ""}`}
      >
        <Navigation
          brand={
            logo?.asset ? (
              <Image
                alt={siteTitle}
                className="h-10 w-auto"
                dataset={publicEnv.dataset}
                // Width is derived from the asset's aspect ratio
                height={40}
                loading="eager"
                projectId={publicEnv.projectId}
                src={logo}
              />
            ) : (
              siteTitle
            )
          }
          entries={entries}
          hasModeToggle={hasModeToggle}
          hasTabBar={hasTabBar}
          layout={layout}
        />
      </HeaderElement>
      {hasTabBar ? <TabBar entries={entries} /> : null}
    </>
  );
};
export default Header;
