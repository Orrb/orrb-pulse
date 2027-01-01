import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Actions/ZoomControl",
  id: "organisms-reference-controls-zoomcontrol",
  component: getFixture("ZoomControl").component,
  args: {
    ...{ defaultValue: 100, min: 50, max: 200, step: 25 },
    ...getFixture("ZoomControl").props,
  },
  argTypes: {
    value: {
      control: "number",
      description: "Current value supplied to the component.",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    defaultValue: {
      control: "number",
      description: "Initial value for uncontrolled use.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "100" },
      },
    },
    min: {
      control: "number",
      description: "Smallest allowed value.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "50" },
      },
    },
    max: {
      control: "number",
      description: "Largest allowed value.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "200" },
      },
    },
    step: {
      control: "number",
      description: "Increment between values.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "25" },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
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
    onFit: {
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
    pulseDocId: "organisms-reference-controls-zoomcontrol",
    docs: {
      description: { component: "Zoom Control using the supplied value." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ZoomControl" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ZoomControl",
      fields: [{ name: "defaultValue", expression: "100" }],
      explicit: [],
      defaults: { defaultValue: "100", min: "50", max: "200", step: "25" },
      imports: 'import { ZoomControl } from "@orrb/pulse";',
      setup: "",
      code: "<ZoomControl />",
    },
  },
};
