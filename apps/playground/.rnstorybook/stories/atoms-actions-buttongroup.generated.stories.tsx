import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Actions/ButtonGroup",
  id: "atoms-actions-buttongroup",
  component: getFixture("ButtonGroup").component,
  args: { ...{}, ...getFixture("ButtonGroup").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "atoms-actions-buttongroup",
    docs: {
      description: { component: "Button Group using the supplied children." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ButtonGroup" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ButtonGroup",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: [],
      defaults: {},
      imports:
        'import { ButtonGroup } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<ButtonGroup><Text>Your morning commute</Text></ButtonGroup>",
    },
  },
};
