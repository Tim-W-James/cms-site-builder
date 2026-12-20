import { ResetIcon } from "@sanity/icons/Reset";
import { Box, Button, Dialog, Flex, Stack, Text } from "@sanity/ui";
import { useId, useState } from "react";
import { type ObjectInputProps, set } from "sanity";
import { defaultTheme } from "@/lib/theme/resolveTheme";

/** The theme's fields, with a button to put them all back to their defaults. */
const ThemeInput = (props: ObjectInputProps) => {
  const { onChange, readOnly, renderDefault, schemaType } = props;
  const dialogId = useId();
  const [isConfirming, setIsConfirming] = useState(false);
  const closeDialog = () => setIsConfirming(false);
  const reset = () => {
    onChange(set({ _type: schemaType.name, ...defaultTheme }));
    closeDialog();
  };

  return (
    <Stack gap={5}>
      <Box>
        <Button
          disabled={readOnly}
          fontSize={1}
          icon={ResetIcon}
          mode="ghost"
          onClick={() => setIsConfirming(true)}
          text="Reset theme to defaults"
          type="button"
        />
      </Box>
      {renderDefault(props)}
      {isConfirming ? (
        <Dialog
          footer={
            <Flex gap={2} justify="flex-end" padding={3}>
              <Button
                mode="bleed"
                onClick={closeDialog}
                text="Cancel"
                type="button"
              />
              <Button
                onClick={reset}
                text="Reset theme"
                tone="critical"
                type="button"
              />
            </Flex>
          }
          header="Reset theme to defaults?"
          id={dialogId}
          onClose={closeDialog}
          width={1}
        >
          <Box padding={4}>
            <Text as="p">
              This clears every custom colour, font and text style, removes the
              light and dark button, and goes back to the original theme in
              light mode. Your logo and browser tab icon stay the same. Visitors
              won't see the change until you publish.
            </Text>
          </Box>
        </Dialog>
      ) : null}
    </Stack>
  );
};
export default ThemeInput;
