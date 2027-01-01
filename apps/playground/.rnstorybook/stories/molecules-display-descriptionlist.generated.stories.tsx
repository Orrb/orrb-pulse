import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Lists/DescriptionList",
  id: "molecules-display-descriptionlist",
  component: getFixture("DescriptionList").component,
  args: {
    ...{ layout: "inline", dividers: true },
    ...getFixture("DescriptionList").props,
  },
  argTypes: {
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
    layout: {
      control: "select",
      options: ["stacked", "inline"],
      description: "",
      type: { name: "enum", value: ["stacked", "inline"], required: false },
      table: {
        type: { summary: '"stacked" | "inline" | undefined' },
        defaultValue: { summary: '"inline"' },
      },
    },
    dividers: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    testID: {
      control: "text",
      description: "Identifier for automated tests.",
      type: { name: "string", required: false },
      table: { category: "Advanced", type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-descriptionlist",
    docs: {
      description: {
        component:
          "Compatibility name for KeyValueList. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="DescriptionList" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DescriptionList",
      fields: [
        {
          name: "items",
          expression: '[{"label":"Book ride","value":exampleNode}]',
        },
      ],
      explicit: [],
      defaults: { layout: '"inline"', dividers: "true" },
      imports:
        'import { DescriptionList } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "const exampleNode = <Text>Your morning commute</Text>;",
      code: '<DescriptionList items={[{"label":"Book ride","value":exampleNode}]} />',
    },
  },
};
