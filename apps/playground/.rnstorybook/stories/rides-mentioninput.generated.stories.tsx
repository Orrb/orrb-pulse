import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Communication/MentionInput",
  id: "rides-mentioninput",
  component: getFixture("MentionInput").component,
  args: { ...{}, ...getFixture("MentionInput").props },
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
    suggestions: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ id: string; name: string; }[]",
        required: true,
      },
      table: { type: { summary: "{ id: string; name: string; }[]" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-mentioninput",
    docs: {
      description: { component: "Mention Input using the supplied value." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MentionInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MentionInput",
      fields: [
        { name: "value", expression: '"sample"' },
        { name: "onChange", expression: "() => undefined" },
        {
          name: "suggestions",
          expression: '[{"id":"example-1","name":"Ananya Rao"}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { MentionInput } from "@orrb/pulse-rides";',
      setup: "",
      code: '<MentionInput\n  value="sample"\n  onChange={() => undefined}\n  suggestions={[{"id":"example-1","name":"Ananya Rao"}]}\n/>',
    },
  },
};
