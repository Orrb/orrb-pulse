import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/MobileDataCard",
  id: "molecules-display-mobiledatacard",
  component: getFixture("MobileDataCard").component,
  args: { ...{}, ...getFixture("MobileDataCard").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    items: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ id?: string; label: string; value: React.ReactNode; }[]",
        required: true,
      },
      table: {
        type: {
          summary: "{ id?: string; label: string; value: React.ReactNode; }[]",
        },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-mobiledatacard",
    docs: {
      description: {
        component: "Mobile Data Card using the supplied title, items.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MobileDataCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MobileDataCard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        {
          name: "items",
          expression: '[{"label":"Book ride","value":exampleNode}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { MobileDataCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "const exampleNode = <Text>Your morning commute</Text>;",
      code: '<MobileDataCard\n  title="Your upcoming commute"\n  items={[{"label":"Book ride","value":exampleNode}]}\n/>',
    },
  },
};
