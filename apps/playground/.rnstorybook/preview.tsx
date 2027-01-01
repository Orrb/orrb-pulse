import React from "react";
import {
  formatUsage,
  type UsageField,
} from "../story-fixtures/usage-format.mjs";
import { ScrollView, View } from "react-native";
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from "react-native-safe-area-context";
import {
  PulseThemeProvider,
  type PulseLocale,
  useTheme,
  HStack,
  Button,
  Accordion,
  CodeSnippet,
} from "@orrb/pulse";
import type { Preview } from "@storybook/react-native";
import type { ColorMode, VisualStyle } from "@orrb/pulse-designkit";
function Canvas({ children }: React.PropsWithChildren) {
  const { palette } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 16, gap: 12, flexGrow: 1 }}
      >
        {children}
      </ScrollView>
    </View>
  );
}
function ThemeStory({
  children,
  code,
}: React.PropsWithChildren<{
  code?: string;
}>) {
  const [mode, setMode] = React.useState<ColorMode>("light"),
    [style, setStyle] = React.useState<VisualStyle>("standard");
  const [reduced, setReduced] = React.useState(false);
  const [solid, setSolid] = React.useState(false);
  const [legacy, setLegacy] = React.useState(false);
  const [locale, setLocale] = React.useState<PulseLocale>("en-IN");
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <PulseThemeProvider
        themeFamily={legacy ? "legacy" : "obsidian"}
        colorMode={mode}
        visualStyle={style}
        locale={locale}
        reducedMotion={reduced ? true : undefined}
        reducedTransparency={solid ? true : undefined}
      >
        <HStack gap={4} style={{ padding: 6, flexWrap: "wrap" }}>
          <Button
            label={legacy ? "Compatibility" : "ORRB Pulse"}
            variant="outline"
            onPress={() => setLegacy((v) => !v)}
          />
          <Button
            label={mode === "light" ? "Dark" : "Light"}
            onPress={() => setMode((v) => (v === "light" ? "dark" : "light"))}
            variant="outline"
          />
          <Button
            label={style === "standard" ? "Glass" : "Standard"}
            onPress={() =>
              setStyle((v) => (v === "standard" ? "glass" : "standard"))
            }
            variant="outline"
          />
          <Button
            label={locale === "en-IN" ? "English" : "हिन्दी"}
            variant="outline"
            onPress={() =>
              setLocale((v) => (v === "en-IN" ? "hi-IN" : "en-IN"))
            }
          />
          <Button
            label={reduced ? "Motion: reduced" : "Motion: system"}
            variant="outline"
            onPress={() => setReduced((v) => !v)}
          />
          <Button
            label={solid ? "Solid surfaces" : "System transparency"}
            variant="outline"
            onPress={() => setSolid((v) => !v)}
          />
        </HStack>
        <Canvas>
          {children}
          {code && (
            <Accordion title="Usage code">
              <CodeSnippet code={code} language="tsx" />
            </Accordion>
          )}
        </Canvas>
      </PulseThemeProvider>
    </SafeAreaProvider>
  );
}
const preview: Preview = {
  decorators: [
    (Story, ctx) => {
      const usage = ctx.parameters?.pulseUsage as
        | {
            name: string;
            fields: UsageField[];
            defaults: Record<string, string>;
            explicit: string[];
            imports: string;
            setup: string;
          }
        | undefined;
      return (
        <ThemeStory
          code={
            usage
              ? [
                  usage.imports,
                  usage.setup,
                  formatUsage(
                    usage.name,
                    usage.fields,
                    ctx.args,
                    usage.defaults,
                    usage.explicit,
                  ),
                ]
                  .filter(Boolean)
                  .join("\n\n")
              : ctx.parameters?.docs?.source?.code
          }
        >
          <Story />
        </ThemeStory>
      );
    },
  ],
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/ } },
  },
};
export default preview;
