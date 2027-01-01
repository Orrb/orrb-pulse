import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Overlays/BottomSheet",
  id: "mobile-overlays-bottomsheet",
  component: getFixture("BottomSheet").component,
  args: { ...{}, ...getFixture("BottomSheet").props },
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
    pulseDocId: "mobile-overlays-bottomsheet",
    docs: {
      description: {
        component:
          "Safe-area-aware mobile sheet with fixed heading/footer, scrollable body and native modal transitions.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="BottomSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "BottomSheet",
      fields: [
        { name: "open", expression: "true" },
        { name: "title", expression: '"Ride details"' },
        { name: "children", expression: "boxPreviewNode" },
        { name: "onClose", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { BottomSheet } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<BottomSheet\n  open\n  title="Ride details"\n  onClose={() => undefined}\n>\n  <Text>Example content</Text>\n</BottomSheet>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="BottomSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "BottomSheet",
      fields: [
        { name: "open", expression: "true" },
        { name: "title", expression: '"Ride details"' },
        { name: "children", expression: "boxPreviewNode" },
        { name: "onClose", expression: "()=>undefined" },
      ],
      explicit: ["open"],
      defaults: {},
      imports:
        'import { BottomSheet } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<BottomSheet\n  open\n  title="Ride details"\n  onClose={() => undefined}\n>\n  <Text>Example content</Text>\n</BottomSheet>',
    },
  },
};
export const Example2: Story = {
  name: "Compact height",
  args: { maxHeightRatio: 0.45 },
  render: (args) => <InteractiveExample name="BottomSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "BottomSheet",
      fields: [
        { name: "open", expression: "true" },
        { name: "title", expression: '"Ride details"' },
        { name: "children", expression: "boxPreviewNode" },
        { name: "onClose", expression: "()=>undefined" },
      ],
      explicit: ["maxHeightRatio"],
      defaults: {},
      imports:
        'import { BottomSheet } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<BottomSheet\n  open\n  title="Ride details"\n  onClose={() => undefined}\n  maxHeightRatio={0.45}\n>\n  <Text>Example content</Text>\n</BottomSheet>',
    },
  },
};
export const Example3: Story = {
  name: "No handle",
  args: { showHandle: false },
  render: (args) => <InteractiveExample name="BottomSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "BottomSheet",
      fields: [
        { name: "open", expression: "true" },
        { name: "title", expression: '"Ride details"' },
        { name: "children", expression: "boxPreviewNode" },
        { name: "onClose", expression: "()=>undefined" },
      ],
      explicit: ["showHandle"],
      defaults: {},
      imports:
        'import { BottomSheet } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<BottomSheet\n  open\n  title="Ride details"\n  onClose={() => undefined}\n  showHandle={false}\n>\n  <Text>Example content</Text>\n</BottomSheet>',
    },
  },
};
export const Example4: Story = {
  name: "Explicit close",
  args: { closeOnBackdrop: false },
  render: (args) => <InteractiveExample name="BottomSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "BottomSheet",
      fields: [
        { name: "open", expression: "true" },
        { name: "title", expression: '"Ride details"' },
        { name: "children", expression: "boxPreviewNode" },
        { name: "onClose", expression: "()=>undefined" },
      ],
      explicit: ["closeOnBackdrop"],
      defaults: {},
      imports:
        'import { BottomSheet } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<BottomSheet\n  open\n  title="Ride details"\n  onClose={() => undefined}\n  closeOnBackdrop={false}\n>\n  <Text>Example content</Text>\n</BottomSheet>',
    },
  },
};
export const Example5: Story = {
  name: "Instant transition",
  args: { animation: "none" },
  render: (args) => <InteractiveExample name="BottomSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "BottomSheet",
      fields: [
        { name: "open", expression: "true" },
        { name: "title", expression: '"Ride details"' },
        { name: "children", expression: "boxPreviewNode" },
        { name: "onClose", expression: "()=>undefined" },
      ],
      explicit: ["animation"],
      defaults: {},
      imports:
        'import { BottomSheet } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<BottomSheet\n  open\n  title="Ride details"\n  onClose={() => undefined}\n  animation="none"\n>\n  <Text>Example content</Text>\n</BottomSheet>',
    },
  },
};
export const Example6: Story = {
  name: "Fade",
  args: { animation: "fade" },
  render: (args) => <InteractiveExample name="BottomSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "BottomSheet",
      fields: [
        { name: "open", expression: "true" },
        { name: "title", expression: '"Ride details"' },
        { name: "children", expression: "boxPreviewNode" },
        { name: "onClose", expression: "()=>undefined" },
      ],
      explicit: ["animation"],
      defaults: {},
      imports:
        'import { BottomSheet } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<BottomSheet\n  open\n  title="Ride details"\n  onClose={() => undefined}\n  animation="fade"\n>\n  <Text>Example content</Text>\n</BottomSheet>',
    },
  },
};
export const Example7: Story = {
  name: "Hindi title",
  args: { title: "यात्रा का विवरण" },
  render: (args) => <InteractiveExample name="BottomSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "BottomSheet",
      fields: [
        { name: "open", expression: "true" },
        { name: "title", expression: '"Ride details"' },
        { name: "children", expression: "boxPreviewNode" },
        { name: "onClose", expression: "()=>undefined" },
      ],
      explicit: ["title"],
      defaults: {},
      imports:
        'import { BottomSheet } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<BottomSheet\n  open\n  title="यात्रा का विवरण"\n  onClose={() => undefined}\n>\n  <Text>Example content</Text>\n</BottomSheet>',
    },
  },
};
export const Example8: Story = {
  name: "Long title",
  args: {
    title:
      "Review the pickup location, route and safety information for your morning commute",
  },
  render: (args) => <InteractiveExample name="BottomSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "BottomSheet",
      fields: [
        { name: "open", expression: "true" },
        { name: "title", expression: '"Ride details"' },
        { name: "children", expression: "boxPreviewNode" },
        { name: "onClose", expression: "()=>undefined" },
      ],
      explicit: ["title"],
      defaults: {},
      imports:
        'import { BottomSheet } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<BottomSheet\n  open\n  title="Review the pickup location, route and safety information for your morning commute"\n  onClose={() => undefined}\n>\n  <Text>Example content</Text>\n</BottomSheet>',
    },
  },
};
