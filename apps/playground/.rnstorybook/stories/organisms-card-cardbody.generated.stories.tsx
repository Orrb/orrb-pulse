import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/CardBody",
  id: "organisms-card-cardbody",
  component: getFixture("CardBody").component,
  args: { ...{}, ...getFixture("CardBody").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    style: {
      control: false,
      description: "Additional native styles.",
      type: { name: "other", value: "StyleProp<ViewStyle>", required: false },
      table: {
        category: "Advanced",
        type: { summary: "StyleProp<ViewStyle>" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-card-cardbody",
    docs: {
      description: { component: "Card Body using the supplied children." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CardBody" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CardBody",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: [],
      defaults: {},
      imports:
        'import { CardBody } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<CardBody><Text>Your morning commute</Text></CardBody>",
    },
  },
};
