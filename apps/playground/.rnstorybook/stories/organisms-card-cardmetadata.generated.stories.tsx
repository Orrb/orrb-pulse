import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/CardMetadata",
  id: "organisms-card-cardmetadata",
  component: getFixture("CardMetadata").component,
  args: { ...{}, ...getFixture("CardMetadata").props },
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
    pulseDocId: "organisms-card-cardmetadata",
    docs: {
      description: { component: "Card Metadata using the supplied children." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CardMetadata" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CardMetadata",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: [],
      defaults: {},
      imports:
        'import { CardMetadata } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<CardMetadata><Text>Your morning commute</Text></CardMetadata>",
    },
  },
};
