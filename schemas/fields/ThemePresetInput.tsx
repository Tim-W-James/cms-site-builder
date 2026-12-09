import { Box, Card, Flex, Grid, Stack, Text } from "@sanity/ui";
import { type StringInputProps, set } from "sanity";
import { fontTitle } from "@/lib/theme/fontOptions";
import { type ThemePreset, themePresets } from "@/lib/theme/presets";

const Swatch = ({ colour }: { colour: string }) => (
  <Box
    style={{
      background: colour,
      border: "1px solid rgb(0 0 0 / 0.15)",
      borderRadius: "50%",
      height: 20,
      width: 20,
    }}
  />
);

const PresetCard = ({
  preset,
  isSelected,
  onSelect,
}: {
  preset: ThemePreset;
  isSelected: boolean;
  onSelect: () => void;
}) => (
  <Card
    aria-pressed={isSelected}
    as="button"
    border
    onClick={onSelect}
    padding={3}
    radius={2}
    selected={isSelected}
    tone={isSelected ? "primary" : "default"}
    type="button"
  >
    <Stack gap={3}>
      <Flex gap={1}>
        <Swatch colour={preset.light.primary} />
        <Swatch colour={preset.light.foreground} />
        <Swatch colour={preset.light.background} />
        <Swatch colour={preset.dark.background} />
      </Flex>
      <Text weight="semibold">{preset.title}</Text>
      <Text muted size={1}>
        {fontTitle(preset.fonts.heading)}
        {preset.fonts.heading === preset.fonts.body
          ? ""
          : ` & ${fontTitle(preset.fonts.body)}`}
      </Text>
    </Stack>
  </Card>
);

/** Shows each theme preset as a card with colour swatches and font names. */
const ThemePresetInput = ({ value, onChange }: StringInputProps) => (
  <Grid gap={2} gridTemplateColumns={[1, 2, 3]}>
    {themePresets.map((preset) => (
      <PresetCard
        isSelected={preset.value === value}
        key={preset.value}
        onSelect={() => onChange(set(preset.value))}
        preset={preset}
      />
    ))}
  </Grid>
);
export default ThemePresetInput;
