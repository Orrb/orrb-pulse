import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Workflows/ElectronicSignature",
  id: "organisms-reference-workflows-electronicsignature",
  component: getFixture("ElectronicSignature").component,
  args: {
    ...{
      meaning: "I confirm that I have reviewed this record.",
      disabled: false,
    },
    ...getFixture("ElectronicSignature").props,
  },
  argTypes: {
    disabled: {
      control: "boolean",
      description: "Prevents user interaction when true.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    signer: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onVerify: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "(payload: { signer: string; password: string; reason: string; }) => Promise<boolean>",
        required: true,
      },
      table: {
        category: "Events",
        type: {
          summary:
            "(payload: { signer: string; password: string; reason: string; }) => Promise<boolean>",
        },
      },
    },
    meaning: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: {
          summary: '"I confirm that I have reviewed this record."',
        },
      },
    },
    onSigned: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "((signature: { signer: string; reason: string; }) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: {
          summary:
            "((signature: { signer: string; reason: string; }) => void) | undefined",
        },
      },
    },
    onCancel: {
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
    pulseDocId: "organisms-reference-workflows-electronicsignature",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="ElectronicSignature" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "ElectronicSignature",
      fields: [
        { name: "signer", expression: '"Ananya Rao"' },
        { name: "onVerify", expression: "async()=>false" },
      ],
      explicit: [],
      defaults: {
        meaning: '"I confirm that I have reviewed this record."',
        disabled: "false",
      },
      imports: 'import { ElectronicSignature } from "@orrb/pulse";',
      setup: "",
      code: '<ElectronicSignature signer="Ananya Rao" onVerify={async()=>false} />',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => (
    <InteractiveExample name="ElectronicSignature" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "ElectronicSignature",
      fields: [
        { name: "signer", expression: '"Ananya Rao"' },
        { name: "onVerify", expression: "async()=>false" },
      ],
      explicit: ["disabled"],
      defaults: {
        meaning: '"I confirm that I have reviewed this record."',
        disabled: "false",
      },
      imports: 'import { ElectronicSignature } from "@orrb/pulse";',
      setup: "",
      code: '<ElectronicSignature signer="Ananya Rao" onVerify={async()=>false} disabled />',
    },
  },
};
