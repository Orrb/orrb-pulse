import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Location/MapControls",
  id: "organisms-additions-mapcontrols",
  component: getFixture("MapControls").component,
  args: { ...{}, ...getFixture("MapControls").props },
  argTypes: {
    onZoomIn: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    onZoomOut: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    onCenter: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-additions-mapcontrols",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MapControls" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MapControls",
      fields: [
        { name: "onZoomIn", expression: "() => undefined" },
        { name: "onZoomOut", expression: "() => undefined" },
        { name: "onCenter", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { MapControls } from "@orrb/pulse";',
      setup: "",
      code: "<MapControls\n  onZoomIn={() => undefined}\n  onZoomOut={() => undefined}\n  onCenter={() => undefined}\n/>",
    },
  },
};
