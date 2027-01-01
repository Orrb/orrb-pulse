import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Disclosure/ExpandableList",
  id: "molecules-display-expandablelist",
  component: getFixture("ExpandableList").component,
  args: { ...{}, ...getFixture("ExpandableList").props },
  argTypes: {
    items: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ id: string; title: string; content: React.ReactNode; }[]",
        required: true,
      },
      table: {
        type: {
          summary: "{ id: string; title: string; content: React.ReactNode; }[]",
        },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-expandablelist",
    docs: {
      description: {
        component:
          "Compatibility name for AccordionGroup. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ExpandableList" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ExpandableList",
      fields: [
        {
          name: "items",
          expression:
            '[{"id":"example-1","title":"Your upcoming commute","content":exampleNode}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { ExpandableList } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "const exampleNode = <Text>Your morning commute</Text>;",
      code: '<ExpandableList\n  items={[{"id":"example-1","title":"Your upcoming commute","content":exampleNode}]}\n/>',
    },
  },
};
