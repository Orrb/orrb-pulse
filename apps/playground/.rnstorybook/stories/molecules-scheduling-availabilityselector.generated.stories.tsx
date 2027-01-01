import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Scheduling/AvailabilitySelector",
  id: "molecules-scheduling-availabilityselector",
  component: getFixture("AvailabilitySelector").component,
  args: { ...{}, ...getFixture("AvailabilitySelector").props },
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
    pulseDocId: "molecules-scheduling-availabilityselector",
    docs: {
      description: {
        component:
          "Compatibility name for TimeSlotPicker. Uses the shared component implementation.",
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
    <InteractiveExample name="AvailabilitySelector" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "AvailabilitySelector",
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
      imports: 'import { AvailabilitySelector } from "@orrb/pulse";',
      setup: "",
      code: '<AvailabilitySelector\n  slots={[{"label":"Book ride","value":"sample"}]}\n  value="sample"\n  onChange={() => undefined}\n/>',
    },
  },
};
