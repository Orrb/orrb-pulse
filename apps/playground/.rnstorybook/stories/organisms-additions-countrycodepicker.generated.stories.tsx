import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Forms/CountryCodePicker",
  id: "organisms-additions-countrycodepicker",
  component: getFixture("CountryCodePicker").component,
  args: { ...{}, ...getFixture("CountryCodePicker").props },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
    countries: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ label: string; value: string; }[] | undefined",
        required: false,
      },
      table: {
        type: { summary: "{ label: string; value: string; }[] | undefined" },
        defaultValue: {
          summary:
            '[\n    { label: "India (+91)", value: "+91" },\n    { label: "United States (+1)", value: "+1" },\n    { label: "United Kingdom (+44)", value: "+44" },\n    { label: "Australia (+61)", value: "+61" },\n  ]',
        },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-additions-countrycodepicker",
    docs: {
      description: {
        component: "Country Code Picker using the supplied value.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CountryCodePicker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CountryCodePicker",
      fields: [
        { name: "value", expression: '"sample"' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {
        countries:
          '[\n    { label: "India (+91)", value: "+91" },\n    { label: "United States (+1)", value: "+1" },\n    { label: "United Kingdom (+44)", value: "+44" },\n    { label: "Australia (+61)", value: "+61" },\n  ]',
      },
      imports: 'import { CountryCodePicker } from "@orrb/pulse";',
      setup: "",
      code: '<CountryCodePicker value="sample" onChange={() => undefined} />',
    },
  },
};
