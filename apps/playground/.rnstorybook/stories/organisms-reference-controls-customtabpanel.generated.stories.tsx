import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/CustomTabPanel",
  id: "organisms-reference-controls-customtabpanel",
  component: getFixture("CustomTabPanel").component,
  args: { ...{}, ...getFixture("CustomTabPanel").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    value: {
      control: false,
      description: "Current value supplied to the component.",
      type: { name: "other", value: "string | number", required: true },
      table: { type: { summary: "string | number" } },
    },
    index: {
      control: false,
      description: "",
      type: { name: "other", value: "string | number", required: true },
      table: { type: { summary: "string | number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-controls-customtabpanel",
    docs: {
      description: {
        component: "Custom Tab Panel using the supplied value, children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CustomTabPanel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CustomTabPanel",
      fields: [
        { name: "value", expression: "0" },
        { name: "index", expression: "0" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { CustomTabPanel } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<CustomTabPanel value={0} index={0}><Text>Your morning commute</Text></CustomTabPanel>",
    },
  },
};
