import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Lists/CarouselPagination",
  id: "molecules-display-carouselpagination",
  component: getFixture("CarouselPagination").component,
  args: { ...{}, ...getFixture("CarouselPagination").props },
  argTypes: {
    count: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    index: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-carouselpagination",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="CarouselPagination" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CarouselPagination",
      fields: [
        { name: "count", expression: "3" },
        { name: "index", expression: "0" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { CarouselPagination } from "@orrb/pulse";',
      setup: "",
      code: "<CarouselPagination count={3} index={0} />",
    },
  },
};
export const Example1: Story = {
  name: "Long pagination",
  args: { count: 25, index: 12 },
  render: (args) => (
    <InteractiveExample name="CarouselPagination" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CarouselPagination",
      fields: [
        { name: "count", expression: "3" },
        { name: "index", expression: "0" },
      ],
      explicit: ["count", "index"],
      defaults: {},
      imports: 'import { CarouselPagination } from "@orrb/pulse";',
      setup: "",
      code: "<CarouselPagination count={25} index={12} />",
    },
  },
};
