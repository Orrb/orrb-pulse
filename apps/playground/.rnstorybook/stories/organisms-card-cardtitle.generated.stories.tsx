import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/CardTitle",
  id: "organisms-card-cardtitle",
  component: getFixture("CardTitle").component,
  args: { ...{}, ...getFixture("CardTitle").props },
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
    pulseDocId: "organisms-card-cardtitle",
    docs: {
      description: { component: "Card Title using the supplied children." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CardTitle" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CardTitle",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: [],
      defaults: {},
      imports:
        'import { CardTitle } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<CardTitle><Text>Your morning commute</Text></CardTitle>",
    },
  },
};
