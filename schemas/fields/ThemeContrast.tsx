import { Box, Card, Flex, Stack, Text } from "@sanity/ui";
import {
  type ContrastCheck,
  formatContrast,
  themeContrastChecks,
} from "@/lib/theme/contrastChecks";
import type { ResolvedTheme } from "@/lib/theme/resolveTheme";

const modeTitles = { light: "Light mode", dark: "Dark mode" } as const;

const CheckRow = ({
  check: { title, surface, colour, background, contrast, isReadable },
}: {
  check: ContrastCheck;
}) => (
  <Flex align="center" as="li" gap={3}>
    <span
      aria-hidden="true"
      style={{
        background,
        border: "1px solid rgb(128 128 128 / 0.4)",
        borderRadius: 3,
        color: colour,
        padding: "4px 8px",
      }}
    >
      Aa
    </span>
    <Box flex={1}>
      <Text size={1}>
        {title} on {surface}
      </Text>
    </Box>
    <Text size={1} weight={isReadable ? "regular" : "semibold"}>
      {isReadable ? "Easy to read" : "Hard to read"} ({formatContrast(contrast)}
      )
    </Text>
  </Flex>
);

/** How readable the theme's text is in each place it appears, with samples. */
const ThemeContrast = ({ theme }: { theme: ResolvedTheme }) => {
  const modes = themeContrastChecks(theme);
  const checks = modes.flatMap((mode) => mode.checks);
  const failedCount = checks.filter(({ isReadable }) => !isReadable).length;
  return (
    <Card
      border
      padding={3}
      radius={2}
      tone={failedCount > 0 ? "caution" : "positive"}
    >
      <details>
        <summary style={{ cursor: "pointer" }}>
          <Text size={1} style={{ display: "inline-block" }} weight="semibold">
            {failedCount > 0
              ? `Readability: ${failedCount} of ${checks.length} colour combinations are hard to read`
              : "Readability: all colour combinations are easy to read"}
          </Text>
        </summary>
        <Stack gap={4} paddingTop={4}>
          <Text muted size={1}>
            Compares each text colour with what's behind it. Aim for a contrast
            of at least 4.5:1, so visitors with low vision can read it. Text
            over a banner image isn't checked.
          </Text>
          {modes.map(({ mode, checks: modeChecks }) => (
            <Stack gap={3} key={mode}>
              <Text as="h3" size={1} weight="semibold">
                {modeTitles[mode]}
              </Text>
              <Stack as="ul" gap={2} style={{ margin: 0, padding: 0 }}>
                {modeChecks.map((check) => (
                  <CheckRow
                    check={check}
                    key={`${check.title} ${check.surface}`}
                  />
                ))}
              </Stack>
            </Stack>
          ))}
        </Stack>
      </details>
    </Card>
  );
};
export default ThemeContrast;
