import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/StickyHeader",
  id: "mobile-navigation-stickyheader",
  component: getFixture("StickyHeader").component,
  args: { ...{}, ...getFixture("StickyHeader").props },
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
    pulseDocId: "mobile-navigation-stickyheader",
    docs: {
      description: { component: "Sticky Header using the supplied children." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="StickyHeader" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StickyHeader",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: [],
      defaults: {},
      imports:
        'import { StickyHeader } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<StickyHeader><Text>Your morning commute</Text></StickyHeader>",
    },
  },
};
