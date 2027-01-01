import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/LeftNav",
  id: "organisms-reference-data-leftnav",
  component: getFixture("LeftNav").component,
  args: { ...{}, ...getFixture("LeftNav").props },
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
      type: { name: "other", value: "Option[]", required: true },
      table: { type: { summary: "Option[]" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(value: string) => void", required: true },
      table: {
        category: "Events",
        type: { summary: "(value: string) => void" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-data-leftnav",
    docs: {
      description: {
        component:
          "Compatibility name for SideNav. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="LeftNav" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LeftNav",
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
      imports: 'import { LeftNav } from "@orrb/pulse";',
      setup: "",
      code: '<LeftNav\n  items={[{label:"Home",value:"home"},{label:"Rides",value:"rides"}]}\n  value="home"\n  onChange={() => undefined}\n/>',
    },
  },
};
