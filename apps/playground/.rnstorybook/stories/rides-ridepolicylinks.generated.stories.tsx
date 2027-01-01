import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/RidePolicyLinks",
  id: "rides-ridepolicylinks",
  component: getFixture("RidePolicyLinks").component,
  args: { ...{}, ...getFixture("RidePolicyLinks").props },
  argTypes: {
    policy: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    locale: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    onPolicyPress: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-ridepolicylinks",
    docs: {
      description: { component: "Policy information and optional action." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RidePolicyLinks" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RidePolicyLinks",
      fields: [
        {
          name: "policy",
          expression: '"Demo cancellation policy: review before confirming."',
        },
        { name: "onPolicyPress", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RidePolicyLinks } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RidePolicyLinks\n  policy="Demo cancellation policy: review before confirming."\n  onPolicyPress={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Hindi",
  args: { locale: "hi-IN", policy: "रद्द करने की नीति की समीक्षा करें।" },
  render: (args) => <InteractiveExample name="RidePolicyLinks" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RidePolicyLinks",
      fields: [
        {
          name: "policy",
          expression: '"Demo cancellation policy: review before confirming."',
        },
        { name: "onPolicyPress", expression: "()=>undefined" },
      ],
      explicit: ["locale", "policy"],
      defaults: {},
      imports: 'import { RidePolicyLinks } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RidePolicyLinks\n  policy="रद्द करने की नीति की समीक्षा करें।"\n  onPolicyPress={() => undefined}\n  locale="hi-IN"\n/>',
    },
  },
};
