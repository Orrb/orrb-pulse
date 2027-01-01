import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/BreadcrumbLegendsPanel",
  id: "organisms-reference-patterns-breadcrumblegendspanel",
  component: getFixture("BreadcrumbLegendsPanel").component,
  args: { ...{}, ...getFixture("BreadcrumbLegendsPanel").props },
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
      table: { type: { summary: "number | undefined" } },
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
    legend: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          '{ label: string; tone?: React.ComponentProps<typeof Badge>["tone"]; }[] | undefined',
        required: false,
      },
      table: {
        type: {
          summary:
            '{ label: string; tone?: React.ComponentProps<typeof Badge>["tone"]; }[] | undefined',
        },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-breadcrumblegendspanel",
    docs: {
      description: {
        component: "Breadcrumb Legends Panel using the supplied items.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="BreadcrumbLegendsPanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "BreadcrumbLegendsPanel",
      fields: [
        {
          name: "items",
          expression: '[{id:"home",label:"Home"},{id:"rides",label:"Rides"}]',
        },
        { name: "legend", expression: '[{label:"Confirmed",tone:"success"}]' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { BreadcrumbLegendsPanel } from "@orrb/pulse";',
      setup: "",
      code: '<BreadcrumbLegendsPanel\n  items={[{id:"home",label:"Home"},{id:"rides",label:"Rides"}]}\n  legend={[{label:"Confirmed",tone:"success"}]}\n/>',
    },
  },
};
