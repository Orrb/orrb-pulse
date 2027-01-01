import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Data/MetaData",
  id: "organisms-reference-patterns-metadata",
  component: getFixture("MetaData").component,
  args: { ...{}, ...getFixture("MetaData").props },
  argTypes: {
    items: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ label: string; value: string; }[]",
        required: true,
      },
      table: { type: { summary: "{ label: string; value: string; }[]" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-metadata",
    docs: { description: { component: "Meta Data using the supplied items." } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MetaData" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MetaData",
      fields: [
        {
          name: "items",
          expression: '[{"label":"Book ride","value":"sample"}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { MetaData } from "@orrb/pulse";',
      setup: "",
      code: '<MetaData items={[{"label":"Book ride","value":"sample"}]} />',
    },
  },
};
