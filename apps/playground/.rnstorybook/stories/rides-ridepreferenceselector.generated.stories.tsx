import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/RidePreferenceSelector",
  id: "rides-ridepreferenceselector",
  component: getFixture("RidePreferenceSelector").component,
  args: { ...{}, ...getFixture("RidePreferenceSelector").props },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    options: {
      control: false,
      description: "",
      type: { name: "other", value: "Option[]", required: true },
      table: { type: { summary: "Option[]" } },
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
    pulseDocId: "rides-ridepreferenceselector",
    docs: {
      description: {
        component:
          "Ride Preference Selector using the supplied options, value.",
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
    <InteractiveExample name="RidePreferenceSelector" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RidePreferenceSelector",
      fields: [
        {
          name: "options",
          expression: '[{"label":"Book ride","value":"sample"}]',
        },
        { name: "value", expression: '"sample"' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RidePreferenceSelector } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RidePreferenceSelector\n  options={[{"label":"Book ride","value":"sample"}]}\n  value="sample"\n  onChange={() => undefined}\n/>',
    },
  },
};
