import { Box, Card, Flex, Switch, Text } from "@sanity/ui";
import { useId } from "react";
import type { NavbarProps } from "sanity";
import { isAdvancedMode, setAdvancedMode } from "@/plugins/advancedMode";

/** The default Studio navbar with an "Advanced" switch beside it. */
const AdvancedModeNavbar = (props: NavbarProps) => {
  const switchId = useId();
  const isEnabled = isAdvancedMode();
  return (
    <Flex align="center">
      <Box flex={1}>{props.renderDefault(props)}</Box>
      <Card borderBottom paddingX={3} style={{ alignSelf: "stretch" }}>
        <Flex align="center" gap={2} style={{ height: "100%" }}>
          <Switch
            checked={isEnabled}
            id={switchId}
            onChange={() => setAdvancedMode(!isEnabled)}
          />
          <Text
            as="label"
            htmlFor={switchId}
            size={1}
            title="Shows developer tools and extra options, such as custom colours and search engine settings."
          >
            Advanced
          </Text>
        </Flex>
      </Card>
    </Flex>
  );
};
export default AdvancedModeNavbar;
