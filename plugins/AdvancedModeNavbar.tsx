import { Box, Card, Flex, Switch, Text } from "@sanity/ui";
import { useId } from "react";
import type { NavbarProps } from "sanity";
import { isAdvancedMode, setAdvancedMode } from "@/plugins/advancedMode";
import PublishAllButton from "@/plugins/publishAll/PublishAllButton";

/** The default Studio navbar with "Publish all" and an "Advanced" switch. */
const AdvancedModeNavbar = (props: NavbarProps) => {
  const switchId = useId();
  const isEnabled = isAdvancedMode();
  return (
    <Flex align="center">
      <Box flex={1}>{props.renderDefault(props)}</Box>
      <Card borderBottom paddingX={3} style={{ alignSelf: "stretch" }}>
        <Flex align="center" gap={2} style={{ height: "100%" }}>
          <PublishAllButton />
          <Switch
            checked={isEnabled}
            id={switchId}
            onChange={() => setAdvancedMode(!isEnabled)}
          />
          <Text
            as="label"
            htmlFor={switchId}
            size={1}
            title="Shows developer tools and extra options, such as redirects and search engine settings."
          >
            Advanced
          </Text>
        </Flex>
      </Card>
    </Flex>
  );
};
export default AdvancedModeNavbar;
