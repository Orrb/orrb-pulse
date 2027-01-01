import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/NavigationRail",
  id: "mobile-navigation-navigationrail",
  component: getFixture("NavigationRail").component,
  args: { ...{}, ...getFixture("NavigationRail").props },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    items: {
      control: false,
      description: "",
      type: { name: "other", value: "NavigationOption[]", required: true },
      table: { type: { summary: "NavigationOption[]" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-navigation-navigationrail",
    docs: {
      description: {
        component: "Navigation Rail using the supplied items, value.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="NavigationRail" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NavigationRail",
      fields: [
        {
          name: "items",
          expression:
            '[{label:"Home",value:"home"},{label:"Rides",value:"rides"}]',
        },
        { name: "value", expression: '"home"' },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { NavigationRail } from "@orrb/pulse";',
      setup: "",
      code: '<NavigationRail\n  items={[{label:"Home",value:"home"},{label:"Rides",value:"rides"}]}\n  value="home"\n  onChange={() => undefined}\n/>',
    },
  },
};
