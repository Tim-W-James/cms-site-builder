import { Box, Flex, useMediaIndex } from "@sanity/ui";
import type { ActiveToolLayoutProps } from "sanity";
import { type RouterState, useRouterState } from "sanity/router";
import ContentOverview from "@/plugins/ContentOverview";

/** The first Sanity UI breakpoint index with room beside the list: 900px. */
const wideScreenIndex = 3;
const listWidth = 350;

const isNothingOpen = ({ panes, intent }: RouterState) =>
  !(intent || (Array.isArray(panes) && panes.length > 0));

const ContentLayout = (props: ActiveToolLayoutProps) => {
  const isWideScreen = useMediaIndex() >= wideScreenIndex;
  const isOverviewShown = useRouterState(isNothingOpen) && isWideScreen;
  return (
    <Flex height="fill">
      {/* Stays mounted as its width changes, so the list keeps its state */}
      <Box
        overflow="auto"
        style={{
          flex: isOverviewShown ? `0 0 ${listWidth}px` : "1 1 0%",
          minWidth: 0,
        }}
      >
        {props.renderDefault(props)}
      </Box>
      {isOverviewShown ? (
        <Box flex={1} style={{ minWidth: 0 }}>
          <ContentOverview />
        </Box>
      ) : null}
    </Flex>
  );
};

/** Fills the empty space beside the content list with an overview. */
const ContentToolLayout = (props: ActiveToolLayoutProps) =>
  props.activeTool.name === "structure" ? (
    <ContentLayout {...props} />
  ) : (
    props.renderDefault(props)
  );
export default ContentToolLayout;
