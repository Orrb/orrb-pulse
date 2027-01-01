import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Safety & verification/MaskedRegistrationCopy",
  id: "rides-maskedregistrationcopy",
  component: getFixture("MaskedRegistrationCopy").component,
  args: {
    ...{ copyable: true },
    ...getFixture("MaskedRegistrationCopy").props,
  },
  argTypes: {
    registration: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    copyable: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    locale: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-maskedregistrationcopy",
    docs: {
      description: {
        component: "Pre-booking masked plate display and copy feedback.",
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
    <InteractiveExample name="MaskedRegistrationCopy" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "MaskedRegistrationCopy",
      fields: [{ name: "registration", expression: '"TS 09 •• 4821"' }],
      explicit: [],
      defaults: { copyable: "true" },
      imports: 'import { MaskedRegistrationCopy } from "@orrb/pulse-rides";',
      setup: "",
      code: '<MaskedRegistrationCopy registration="TS 09 •• 4821" />',
    },
  },
};
export const Example1: Story = {
  name: "Unmasked input",
  args: { registration: "TS09AB4821" },
  render: (args) => (
    <InteractiveExample name="MaskedRegistrationCopy" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "MaskedRegistrationCopy",
      fields: [{ name: "registration", expression: '"TS 09 •• 4821"' }],
      explicit: ["registration"],
      defaults: { copyable: "true" },
      imports: 'import { MaskedRegistrationCopy } from "@orrb/pulse-rides";',
      setup: "",
      code: '<MaskedRegistrationCopy registration="TS09AB4821" />',
    },
  },
};
export const Example2: Story = {
  name: "No copy",
  args: { copyable: false },
  render: (args) => (
    <InteractiveExample name="MaskedRegistrationCopy" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "MaskedRegistrationCopy",
      fields: [{ name: "registration", expression: '"TS 09 •• 4821"' }],
      explicit: ["copyable"],
      defaults: { copyable: "true" },
      imports: 'import { MaskedRegistrationCopy } from "@orrb/pulse-rides";',
      setup: "",
      code: '<MaskedRegistrationCopy registration="TS 09 •• 4821" copyable={false} />',
    },
  },
};
export const Example3: Story = {
  name: "Unavailable",
  args: { registration: "" },
  render: (args) => (
    <InteractiveExample name="MaskedRegistrationCopy" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "MaskedRegistrationCopy",
      fields: [{ name: "registration", expression: '"TS 09 •• 4821"' }],
      explicit: ["registration"],
      defaults: { copyable: "true" },
      imports: 'import { MaskedRegistrationCopy } from "@orrb/pulse-rides";',
      setup: "",
      code: '<MaskedRegistrationCopy registration="" />',
    },
  },
};
