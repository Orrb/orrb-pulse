import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/CardDivider",
  id: "organisms-card-carddivider",
  component: getFixture("CardDivider").component,
  args: { ...{}, ...getFixture("CardDivider").props },
  argTypes: {},
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-card-carddivider",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CardDivider" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CardDivider",
      fields: [],
      explicit: [],
      defaults: {},
      imports: 'import { CardDivider } from "@orrb/pulse";',
      setup: "",
      code: "<CardDivider />",
    },
  },
};
