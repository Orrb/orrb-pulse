import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/Breadcrumbs",
  id: "organisms-reference-controls-breadcrumbs",
  component: getFixture("Breadcrumbs").component,
  args: { ...{ maxItems: 4 }, ...getFixture("Breadcrumbs").props },
  argTypes: {
    items: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ id: string; label: string; }[]",
        required: true,
      },
      table: { type: { summary: "{ id: string; label: string; }[]" } },
    },
    maxItems: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "4" },
      },
    },
    onSelect: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((id: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((id: string) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-controls-breadcrumbs",
    docs: {
      description: { component: "Breadcrumbs using the supplied items." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Breadcrumbs" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Breadcrumbs",
      fields: [
        {
          name: "items",
          expression:
            '[{id:"home",label:"Home"},{id:"rides",label:"Rides"},{id:"details",label:"Details"}]',
        },
        { name: "onSelect", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { maxItems: "4" },
      imports: 'import { Breadcrumbs } from "@orrb/pulse";',
      setup: "",
      code: '<Breadcrumbs\n  items={[{id:"home",label:"Home"},{id:"rides",label:"Rides"},{id:"details",label:"Details"}]}\n  onSelect={() => undefined}\n/>',
    },
  },
};
