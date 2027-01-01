import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/StickyFooter",
  id: "mobile-navigation-stickyfooter",
  component: getFixture("StickyFooter").component,
  args: { ...{}, ...getFixture("StickyFooter").props },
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
    pulseDocId: "mobile-navigation-stickyfooter",
    docs: {
      description: { component: "Sticky Footer using the supplied children." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="StickyFooter" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StickyFooter",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: [],
      defaults: {},
      imports:
        'import { StickyFooter } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<StickyFooter><Text>Your morning commute</Text></StickyFooter>",
    },
  },
};
