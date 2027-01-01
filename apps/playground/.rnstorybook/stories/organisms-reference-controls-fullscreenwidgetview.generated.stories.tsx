import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/FullscreenWidgetView",
  id: "organisms-reference-controls-fullscreenwidgetview",
  component: getFixture("FullscreenWidgetView").component,
  args: { ...{}, ...getFixture("FullscreenWidgetView").props },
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
    footer: {
      control: false,
      description: "",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-controls-fullscreenwidgetview",
    docs: {
      description: {
        component: "Fullscreen Widget View using the supplied title, children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="FullscreenWidgetView" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "FullscreenWidgetView",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "title", expression: '"Example sheet"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { FullscreenWidgetView } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<FullscreenWidgetView\n  open\n  onClose={() => undefined}\n  title="Example sheet"\n>\n  <Text>Your morning commute</Text>\n</FullscreenWidgetView>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => (
    <InteractiveExample name="FullscreenWidgetView" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "FullscreenWidgetView",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "title", expression: '"Example sheet"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["open"],
      defaults: {},
      imports:
        'import { FullscreenWidgetView } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<FullscreenWidgetView\n  open\n  onClose={() => undefined}\n  title="Example sheet"\n>\n  <Text>Your morning commute</Text>\n</FullscreenWidgetView>',
    },
  },
};
