import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Disclosure/AccordionGroup",
  id: "molecules-display-accordiongroup",
  component: getFixture("AccordionGroup").component,
  args: { ...{}, ...getFixture("AccordionGroup").props },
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
    pulseDocId: "molecules-display-accordiongroup",
    docs: {
      description: {
        component: "Displays a group of independent expandable sections.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="AccordionGroup" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AccordionGroup",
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
        'import { AccordionGroup } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "const exampleNode = <Text>Your morning commute</Text>;",
      code: '<AccordionGroup\n  items={[{"id":"example-1","title":"Your upcoming commute","content":exampleNode}]}\n/>',
    },
  },
};
