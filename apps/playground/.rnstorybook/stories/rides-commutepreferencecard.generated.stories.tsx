import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Scheduling/CommutePreferenceCard",
  id: "rides-commutepreferencecard",
  component: getFixture("CommutePreferenceCard").component,
  args: { ...{}, ...getFixture("CommutePreferenceCard").props },
  argTypes: {
    value: {
      control: false,
      description: "Current value supplied to the component.",
      type: { name: "other", value: "string[]", required: true },
      table: { type: { summary: "string[]" } },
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
      type: { name: "other", value: "(v: string[]) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string[]) => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-commutepreferencecard",
    docs: {
      description: {
        component: "Commute Preference Card using the supplied options, value.",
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
    <InteractiveExample name="CommutePreferenceCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CommutePreferenceCard",
      fields: [
        {
          name: "options",
          expression: '[{"label":"Book ride","value":"sample"}]',
        },
        { name: "value", expression: '["sample"]' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { CommutePreferenceCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<CommutePreferenceCard\n  options={[{"label":"Book ride","value":"sample"}]}\n  value={["sample"]}\n  onChange={() => undefined}\n/>',
    },
  },
};
