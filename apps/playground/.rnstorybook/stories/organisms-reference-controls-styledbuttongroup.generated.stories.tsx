import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Actions/StyledButtonGroup",
  id: "organisms-reference-controls-styledbuttongroup",
  component: getFixture("StyledButtonGroup").component,
  args: { ...{ vertical: false }, ...getFixture("StyledButtonGroup").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    vertical: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-controls-styledbuttongroup",
    docs: {
      description: {
        component: "Styled Button Group using the supplied children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="StyledButtonGroup" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StyledButtonGroup",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: [],
      defaults: { vertical: "false" },
      imports:
        'import { StyledButtonGroup } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<StyledButtonGroup><Text>Your morning commute</Text></StyledButtonGroup>",
    },
  },
};
