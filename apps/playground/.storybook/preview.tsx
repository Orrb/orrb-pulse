import { DeviceDiagnostics } from "../workbench/diagnostics";
import { devices, fluid, simulatedSafeArea } from "../workbench/model";
import React from "react";
import { emitTransformCode, useArgs, useEffect } from "storybook/preview-api";
import { action } from "storybook/actions";
import { StoryBridgeContext } from "../story-fixtures/story-bridge";
import { documentationTheme } from "./theme";
import { ComponentDocs } from "./component-docs";
import {
  formatUsage,
  type UsageField,
} from "../story-fixtures/usage-format.mjs";
import { View, ScrollView } from "react-native";
import type { Preview } from "@storybook/react-native-web-vite";
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from "react-native-safe-area-context";
import { PulseThemeProvider, useTheme, type PulseLocale } from "@orrb/pulse";
import type { ColorMode, VisualStyle } from "@orrb/pulse-designkit";
function Background({
  children,
  wide,
  compact = false,
}: React.PropsWithChildren<{ wide?: boolean; compact?: boolean }>) {
  const { palette, visualStyle } = useTheme();
  return (
    <View
      style={{
        minHeight: compact ? 164 : 240,
        backgroundColor: palette.background,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {visualStyle === "glass" && (
        <>
          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              width: 240,
              height: 240,
              borderRadius: 120,
              top: -40,
              right: -60,
              backgroundColor: palette.info,
              opacity: 0.18,
            }}
          />
          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              width: 180,
              height: 180,
              borderRadius: 90,
              bottom: -40,
              left: -40,
              backgroundColor: palette.success,
              opacity: 0.14,
            }}
          />
        </>
      )}
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          padding: compact ? 28 : 20,
          gap: 16,
          ...(compact ? { flexGrow: 1, justifyContent: "center" } : {}),
        }}
      >
        <View
          style={{
            width: "100%",
            maxWidth: wide ? undefined : 440,
            alignSelf: "center",
          }}
        >
          {children}
        </View>
      </ScrollView>
    </View>
  );
}
const preview: Preview = {
  tags: ["autodocs"],
  globalTypes: {
    themeFamily: {
      description: "Design tokens",
      toolbar: {
        icon: "paintbrush",
        items: [
          { value: "obsidian", title: "ORRB Pulse" },
          { value: "legacy", title: "Compatibility" },
        ],
        dynamicTitle: true,
      },
    },
    qaGrid: { description: "QA grid" },
    qaColumns: { description: "QA columns" },
    qaSafe: { description: "QA safe-area guides" },
    qaInspect: { description: "QA bounding box inspection" },
    qaScan: { description: "QA diagnostic scan" },
    appearance: {
      description: "Color mode",
      toolbar: {
        icon: "circlehollow",
        items: ["light", "dark", "system"],
        dynamicTitle: true,
      },
    },
    material: {
      description: "Surface material",
      toolbar: {
        icon: "paintbrush",
        items: ["standard", "glass"],
        dynamicTitle: true,
      },
    },
    locale: {
      description: "Preview language",
      toolbar: {
        icon: "globe",
        items: [
          { value: "en-IN", title: "English" },
          { value: "hi-IN", title: "Hindi" },
        ],
        dynamicTitle: true,
      },
    },
    motion: {
      description: "Motion",
      toolbar: {
        icon: "transfer",
        items: [
          { value: "system", title: "System motion" },
          { value: "off", title: "Reduced motion" },
        ],
        dynamicTitle: true,
      },
    },
    transparency: {
      description: "Transparency",
      toolbar: {
        icon: "contrast",
        items: [
          { value: "system", title: "System transparency" },
          { value: "off", title: "Solid surfaces" },
        ],
        dynamicTitle: true,
      },
    },
    canvas: {
      description: "Preview width",
      toolbar: {
        icon: "mobile",
        items: [
          { value: "mobile", title: "Mobile canvas" },
          { value: "wide", title: "Full width" },
        ],
        dynamicTitle: true,
      },
    },
    accent: {
      description: "Accent",
      toolbar: {
        icon: "mirror",
        items: [
          { value: "neutral", title: "Neutral" },
          { value: "#126D65", title: "Teal" },
          { value: "#28599B", title: "Blue" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    themeFamily: "obsidian",
    appearance: "light",
    locale: "en-IN",
    material: "standard",
    motion: "system",
    transparency: "system",
    accent: "neutral",
    canvas: "wide",
    viewport: { value: fluid, isRotated: false },
    qaGrid: false,
    qaColumns: false,
    qaSafe: false,
    qaInspect: false,
    qaScan: false,
  },
  decorators: [
    (Story, ctx) => {
      const [, updateArgs] = useArgs();
      // The default snippet runtime does not emit code for shared render functions.
      useEffect(() => {
        if (ctx.parameters.pulseUsage) void emitTransformCode(ctx.id, ctx);
      }, [ctx.unmappedArgs]);
      const update = React.useRef(updateArgs);
      update.current = updateArgs;
      const bridge = React.useMemo(
        () => ({
          update: (args: Record<string, unknown>) => update.current(args),
          log: (name: string, values: unknown[]) => action(name)(...values),
        }),
        [],
      );
      return (
        <StoryBridgeContext.Provider key={ctx.id} value={bridge}>
          <Story />
        </StoryBridgeContext.Provider>
      );
    },
    (Story, ctx) => {
      const viewportKey =
        typeof ctx.globals.viewport === "string"
          ? ctx.globals.viewport
          : ctx.globals.viewport?.value;
      const simulated = simulatedSafeArea(viewportKey);
      const compact = ctx.viewMode === "docs";
      return (
        <SafeAreaProvider initialMetrics={initialWindowMetrics}>
          <PulseThemeProvider
            themeFamily={
              ctx.globals.themeFamily === "legacy" ? "legacy" : "obsidian"
            }
            colorMode={ctx.globals.appearance as ColorMode}
            visualStyle={ctx.globals.material as VisualStyle}
            locale={ctx.globals.locale as PulseLocale}
            reducedMotion={ctx.globals.motion === "off" ? true : undefined}
            reducedTransparency={
              ctx.globals.transparency === "off" ? true : undefined
            }
            accent={
              ctx.globals.accent === "neutral" ? undefined : ctx.globals.accent
            }
          >
            <DeviceDiagnostics
              storyId={ctx.id}
              options={{
                grid: !!ctx.globals.qaGrid,
                columns: !!ctx.globals.qaColumns,
                safe: !!ctx.globals.qaSafe,
                scan: !!ctx.globals.qaScan,
                inspect: !!ctx.globals.qaInspect,
              }}
              insets={simulated}
              compact={compact}
            >
              {ctx.id.startsWith("foundations-theme-pulsethemeprovider--") ? (
                // This story owns its root surface. Avoid a legacy-colored gutter.
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    minHeight: compact ? 0 : "100vh",
                    minWidth: 0,
                  }}
                >
                  <Story />
                </div>
              ) : (
                <Background
                  compact={compact}
                  wide={
                    !compact &&
                    (ctx.globals.canvas === "wide" ||
                      Boolean(viewportKey && viewportKey !== fluid))
                  }
                >
                  <Story />
                </Background>
              )}
            </DeviceDiagnostics>
          </PulseThemeProvider>
        </SafeAreaProvider>
      );
    },
  ],
  parameters: {
    layout: "fullscreen",
    viewport: { options: devices },
    controls: { expanded: true, sort: "none" },
    // The theme toolbar paints the canvas, so a second background picker would do nothing.
    backgrounds: { disabled: true },
    docs: {
      theme: documentationTheme,
      page: ComponentDocs,
      canvas: {
        sourceState: "hidden",
        layout: "fullscreen",
        withToolbar: true,
      },
      controls: { sort: "none" },
      source: {
        type: "dynamic",
        language: "tsx",
        transform: (
          original: string,
          context: {
            parameters: Record<string, unknown>;
            args: Record<string, unknown>;
            unmappedArgs?: Record<string, unknown>;
            argTypes?: Record<string, { mapping?: unknown }>;
          },
        ) => {
          const usage = context.parameters.pulseUsage as
            | {
                name: string;
                fields: UsageField[];
                defaults: Record<string, string>;
                explicit: string[];
                imports?: string;
                setup?: string;
              }
            | undefined;
          if (!usage) return original;
          const args = { ...context.args };
          // Docs pass the selected option name; stories pass the mapped element.
          for (const key of Object.keys(args)) {
            const icon = context.unmappedArgs?.[key] ?? args[key];
            if (!context.argTypes?.[key]?.mapping || typeof icon !== "string")
              continue;
            args[key] =
              icon === "none" ? undefined : { jsx: `<Icon name="${icon}" />` };
          }
          const code = formatUsage(
            usage.name,
            usage.fields,
            args,
            usage.defaults,
            usage.explicit,
          );
          const icon = 'import { Icon } from "@orrb/pulse-icons";';
          const imports =
            code.includes("<Icon ") && !usage.imports?.includes("{ Icon }")
              ? [usage.imports, icon].filter(Boolean).join("\n")
              : usage.imports;
          return [imports, usage.setup, code].filter(Boolean).join("\n\n");
        },
      },
    },
  },
};
export default preview;
