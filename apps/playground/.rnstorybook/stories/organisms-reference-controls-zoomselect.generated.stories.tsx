import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Actions/ZoomSelect",
  id: "organisms-reference-controls-zoomselect",
  component: getFixture("ZoomSelect").component,
  args: { ...{}, ...getFixture("ZoomSelect").props },
  argTypes: {
    value: {
      control: "number",
      description: "Current value supplied to the component.",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(value: number) => void", required: true },
      table: {
        category: "Events",
        type: { summary: "(value: number) => void" },
      },
    },
    options: {
      control: false,
      description: "",
      type: { name: "other", value: "number[] | undefined", required: false },
      table: {
        type: { summary: "number[] | undefined" },
        defaultValue: { summary: "[50, 75, 100, 125, 150, 200]" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-controls-zoomselect",
    docs: {
      description: {
        component: "Zoom Select using the supplied value, options.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ZoomSelect" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ZoomSelect",
      fields: [
        { name: "value", expression: "100" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { options: "[50, 75, 100, 125, 150, 200]" },
      imports: 'import { ZoomSelect } from "@orrb/pulse";',
      setup: "",
      code: "<ZoomSelect value={100} onChange={() => undefined} />",
    },
  },
};
