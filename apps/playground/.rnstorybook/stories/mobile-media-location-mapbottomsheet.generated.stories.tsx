import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Location/MapBottomSheet",
  id: "mobile-media-location-mapbottomsheet",
  component: getFixture("MapBottomSheet").component,
  args: { ...{}, ...getFixture("MapBottomSheet").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    open: {
      control: "boolean",
      description: "Current open state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    onClose: {
      control: false,
      description: "Called when the component requests dismissal.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    dismissible: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    fullScreen: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    maxHeightRatio: {
      control: "number",
      description:
        "Maximum panel height as a fraction of the viewport (0.25–1).",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    maxWidth: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    showHandle: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    closeOnBackdrop: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    animation: {
      control: "select",
      options: ["none", "slide", "fade"],
      description: "",
      type: { name: "enum", value: ["none", "slide", "fade"], required: false },
      table: { type: { summary: '"none" | "slide" | "fade" | undefined' } },
    },
    footer: {
      control: false,
      description: "",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    contentStyle: {
      control: false,
      description: "",
      type: { name: "other", value: "StyleProp<ViewStyle>", required: false },
      table: { type: { summary: "StyleProp<ViewStyle>" } },
    },
    accessibilityLabel: {
      control: "text",
      description: "Accessible name announced by assistive technology.",
      type: { name: "string", required: false },
      table: {
        category: "Accessibility",
        type: { summary: "string | undefined" },
      },
    },
    testID: {
      control: "text",
      description: "Identifier for automated tests.",
      type: { name: "string", required: false },
      table: { category: "Advanced", type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-media-location-mapbottomsheet",
    docs: {
      description: {
        component:
          "Compatibility name for BottomSheet. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MapBottomSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MapBottomSheet",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { MapBottomSheet } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<MapBottomSheet\n  open={false}\n  onClose={() => undefined}\n  title="Your upcoming commute"\n>\n  <Text>Your morning commute</Text>\n</MapBottomSheet>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="MapBottomSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MapBottomSheet",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["open"],
      defaults: {},
      imports:
        'import { MapBottomSheet } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<MapBottomSheet\n  open\n  onClose={() => undefined}\n  title="Your upcoming commute"\n>\n  <Text>Your morning commute</Text>\n</MapBottomSheet>',
    },
  },
};
