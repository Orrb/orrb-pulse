import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Reusable patterns/FilterBar",
  id: "organisms-future-patterns-filterbar",
  component: getFixture("FilterBar").component,
  args: { ...{ defaultValue: "all" }, ...getFixture("FilterBar").props },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    options: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ value: string; label: string; }[]",
        required: true,
      },
      table: { type: { summary: "{ value: string; label: string; }[]" } },
    },
    defaultValue: {
      control: "text",
      description: "Initial value for uncontrolled use.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"all"' },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((value: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((value: string) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-future-patterns-filterbar",
    docs: {
      description: {
        component: "Presents a reusable single-choice filter group.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="FilterBar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FilterBar",
      fields: [
        {
          name: "options",
          expression:
            '[{value:"all",label:"All"},{value:"active",label:"Active"},{value:"done",label:"Completed"}]',
        },
      ],
      explicit: [],
      defaults: { defaultValue: '"all"' },
      imports: 'import { FilterBar } from "@orrb/pulse";',
      setup: "",
      code: '<FilterBar\n  options={[{value:"all",label:"All"},{value:"active",label:"Active"},{value:"done",label:"Completed"}]}\n/>',
    },
  },
};
