import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Layouts/Structure/Canvas",
  id: "organisms-reference-patterns-canvas",
  component: getFixture("Canvas").component,
  args: { ...{ zoom: 100 }, ...getFixture("Canvas").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    zoom: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "100" },
      },
    },
    onZoomChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((value: number) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((value: number) => void) | undefined" },
      },
    },
    onSearch: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((query: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((query: string) => void) | undefined" },
      },
    },
    onFullscreen: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-canvas",
    docs: { description: { component: "Canvas using the supplied children." } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Canvas" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Canvas",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: [],
      defaults: { zoom: "100" },
      imports:
        'import { Canvas } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Canvas><Text>Your morning commute</Text></Canvas>",
    },
  },
};
