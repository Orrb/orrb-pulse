import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
import { iconOptions, iconMapping } from "../../story-fixtures/icon-control";
const meta = {
  title: "Molecules/Cards/CardMedia",
  id: "organisms-card-cardmedia",
  component: getFixture("CardMedia").component,
  args: { ...{ aspectRatio: 1.6 }, ...getFixture("CardMedia").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    aspectRatio: {
      control: "number",
      description: "Width divided by height.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "1.6" },
      },
    },
    leading: {
      control: "select",
      options: iconOptions,
      mapping: iconMapping,
      description: "Overlay content pinned to the top-left edge.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    trailing: {
      control: "select",
      options: iconOptions,
      mapping: iconMapping,
      description: "Overlay content pinned to the top-right edge.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-card-cardmedia",
    docs: {
      description: { component: "Card Media using the supplied children." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CardMedia" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CardMedia",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: [],
      defaults: { aspectRatio: "1.6" },
      imports:
        'import { CardMedia } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<CardMedia><Text>Your morning commute</Text></CardMedia>",
    },
  },
};
