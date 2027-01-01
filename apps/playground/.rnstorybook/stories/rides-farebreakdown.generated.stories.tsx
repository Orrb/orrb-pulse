import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Fares & payments/FareBreakdown",
  id: "rides-farebreakdown",
  component: getFixture("FareBreakdown").component,
  args: {
    ...{ currencyCode: "INR", showMismatch: false },
    ...getFixture("FareBreakdown").props,
  },
  argTypes: {
    lines: {
      control: false,
      description: "",
      type: { name: "other", value: "FareLine[]", required: true },
      table: { type: { summary: "FareLine[]" } },
    },
    total: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    locale: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    currencyCode: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"INR"' },
      },
    },
    totalLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    showMismatch: {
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
    pulseDocId: "rides-farebreakdown",
    docs: {
      description: {
        component: "Transparent quoted contribution and line items.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="FareBreakdown" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FareBreakdown",
      fields: [
        {
          name: "lines",
          expression: '[{label:"Fuel",amount:70},{label:"Tolls",amount:15}]',
        },
        { name: "total", expression: "85" },
      ],
      explicit: [],
      defaults: { currencyCode: '"INR"', showMismatch: "false" },
      imports: 'import { FareBreakdown } from "@orrb/pulse-rides";',
      setup: "",
      code: '<FareBreakdown lines={[{label:"Fuel",amount:70},{label:"Tolls",amount:15}]} total={85} />',
    },
  },
};
export const Example1: Story = {
  name: "Mismatch",
  args: { showMismatch: true, total: 120 },
  render: (args) => <InteractiveExample name="FareBreakdown" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FareBreakdown",
      fields: [
        {
          name: "lines",
          expression: '[{label:"Fuel",amount:70},{label:"Tolls",amount:15}]',
        },
        { name: "total", expression: "85" },
      ],
      explicit: ["showMismatch", "total"],
      defaults: { currencyCode: '"INR"', showMismatch: "false" },
      imports: 'import { FareBreakdown } from "@orrb/pulse-rides";',
      setup: "",
      code: '<FareBreakdown\n  lines={[{label:"Fuel",amount:70},{label:"Tolls",amount:15}]}\n  total={120}\n  showMismatch\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Custom total label",
  args: { totalLabel: "Total payable" },
  render: (args) => <InteractiveExample name="FareBreakdown" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FareBreakdown",
      fields: [
        {
          name: "lines",
          expression: '[{label:"Fuel",amount:70},{label:"Tolls",amount:15}]',
        },
        { name: "total", expression: "85" },
      ],
      explicit: ["totalLabel"],
      defaults: { currencyCode: '"INR"', showMismatch: "false" },
      imports: 'import { FareBreakdown } from "@orrb/pulse-rides";',
      setup: "",
      code: '<FareBreakdown\n  lines={[{label:"Fuel",amount:70},{label:"Tolls",amount:15}]}\n  total={85}\n  totalLabel="Total payable"\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Hindi locale",
  args: { locale: "hi-IN" },
  render: (args) => <InteractiveExample name="FareBreakdown" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FareBreakdown",
      fields: [
        {
          name: "lines",
          expression: '[{label:"Fuel",amount:70},{label:"Tolls",amount:15}]',
        },
        { name: "total", expression: "85" },
      ],
      explicit: ["locale"],
      defaults: { currencyCode: '"INR"', showMismatch: "false" },
      imports: 'import { FareBreakdown } from "@orrb/pulse-rides";',
      setup: "",
      code: '<FareBreakdown\n  lines={[{label:"Fuel",amount:70},{label:"Tolls",amount:15}]}\n  total={85}\n  locale="hi-IN"\n/>',
    },
  },
};
