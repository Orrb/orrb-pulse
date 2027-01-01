import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/NavigationBar",
  id: "organisms-reference-patterns-navigationbar",
  component: getFixture("NavigationBar").component,
  args: {
    ...{ floating: false, label: "Main navigation" },
    ...getFixture("NavigationBar").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Main navigation"' },
      },
    },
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
    floating: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-navigationbar",
    docs: {
      description: {
        component:
          "Compatibility name for BottomNavigation. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="NavigationBar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NavigationBar",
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
      defaults: { floating: "false", label: '"Main navigation"' },
      imports: 'import { NavigationBar } from "@orrb/pulse";',
      setup: "",
      code: '<NavigationBar\n  items={[{label:"Home",value:"home"},{label:"Rides",value:"rides"}]}\n  value="home"\n  onChange={() => undefined}\n/>',
    },
  },
};
