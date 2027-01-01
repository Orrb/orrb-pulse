import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Scheduling/TimeSlotPicker",
  id: "molecules-scheduling-timeslotpicker",
  component: getFixture("TimeSlotPicker").component,
  args: { ...{}, ...getFixture("TimeSlotPicker").props },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    slots: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ label: string; value: string; disabled?: boolean; }[]",
        required: true,
      },
      table: {
        type: {
          summary: "{ label: string; value: string; disabled?: boolean; }[]",
        },
      },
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
    pulseDocId: "molecules-scheduling-timeslotpicker",
    docs: {
      description: { component: "Time Slot Picker using the supplied value." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="TimeSlotPicker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TimeSlotPicker",
      fields: [
        {
          name: "slots",
          expression: '[{"label":"Book ride","value":"sample"}]',
        },
        { name: "value", expression: '"sample"' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { TimeSlotPicker } from "@orrb/pulse";',
      setup: "",
      code: '<TimeSlotPicker\n  slots={[{"label":"Book ride","value":"sample"}]}\n  value="sample"\n  onChange={() => undefined}\n/>',
    },
  },
};
