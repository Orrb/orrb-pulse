import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Safety & verification/IdentityVerificationStatus",
  id: "rides-identityverificationstatus",
  component: getFixture("IdentityVerificationStatus").component,
  args: {
    ...{ verified: false, variant: "stroke" },
    ...getFixture("IdentityVerificationStatus").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    variant: {
      control: "radio",
      options: ["standard", "stroke"],
      description: "Visual or functional variant.",
      type: { name: "enum", value: ["standard", "stroke"], required: false },
      table: {
        type: { summary: '"standard" | "stroke" | undefined' },
        defaultValue: { summary: '"stroke"' },
      },
    },
    verified: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    status: {
      control: "select",
      options: ["pending", "verified", "unverified", "expired", "rejected"],
      description:
        "Explicit lifecycle status takes precedence over the legacy boolean.",
      type: {
        name: "enum",
        value: ["pending", "verified", "unverified", "expired", "rejected"],
        required: false,
      },
      table: { type: { summary: "VerificationState | undefined" } },
    },
    accessibilityLabel: {
      control: "text",
      description: "Accessible name announced by assistive technology.",
      type: { name: "string", required: false },
      table: {
        category: "Accessibility",
        type: { summary: "string | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-identityverificationstatus",
    docs: {
      description: {
        component:
          "Identity verification lifecycle badge with explicit status overriding legacy verified boolean.",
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
    <InteractiveExample name="IdentityVerificationStatus" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "IdentityVerificationStatus",
      fields: [{ name: "verified", expression: "true" }],
      explicit: [],
      defaults: { verified: "false", variant: '"stroke"' },
      imports:
        'import { IdentityVerificationStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: "<IdentityVerificationStatus verified />",
    },
  },
};
export const Example1: Story = {
  name: "Verified on",
  args: { verified: true },
  render: (args) => (
    <InteractiveExample name="IdentityVerificationStatus" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "IdentityVerificationStatus",
      fields: [{ name: "verified", expression: "true" }],
      explicit: ["verified"],
      defaults: { verified: "false", variant: '"stroke"' },
      imports:
        'import { IdentityVerificationStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: "<IdentityVerificationStatus verified />",
    },
  },
};
export const Example2: Story = {
  name: "Variant: Standard",
  args: { variant: "standard" },
  render: (args) => (
    <InteractiveExample name="IdentityVerificationStatus" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "IdentityVerificationStatus",
      fields: [{ name: "verified", expression: "true" }],
      explicit: ["variant"],
      defaults: { verified: "false", variant: '"stroke"' },
      imports:
        'import { IdentityVerificationStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: '<IdentityVerificationStatus verified variant="standard" />',
    },
  },
};
export const Example3: Story = {
  name: "Variant: Stroke",
  args: { variant: "stroke" },
  render: (args) => (
    <InteractiveExample name="IdentityVerificationStatus" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "IdentityVerificationStatus",
      fields: [{ name: "verified", expression: "true" }],
      explicit: ["variant"],
      defaults: { verified: "false", variant: '"stroke"' },
      imports:
        'import { IdentityVerificationStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: '<IdentityVerificationStatus verified variant="stroke" />',
    },
  },
};
export const Example4: Story = {
  name: "Status verified",
  args: { status: "verified" },
  render: (args) => (
    <InteractiveExample name="IdentityVerificationStatus" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "IdentityVerificationStatus",
      fields: [{ name: "verified", expression: "true" }],
      explicit: ["status"],
      defaults: { verified: "false", variant: '"stroke"' },
      imports:
        'import { IdentityVerificationStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: '<IdentityVerificationStatus verified status="verified" />',
    },
  },
};
export const Example5: Story = {
  name: "Status pending",
  args: { status: "pending" },
  render: (args) => (
    <InteractiveExample name="IdentityVerificationStatus" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "IdentityVerificationStatus",
      fields: [{ name: "verified", expression: "true" }],
      explicit: ["status"],
      defaults: { verified: "false", variant: '"stroke"' },
      imports:
        'import { IdentityVerificationStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: '<IdentityVerificationStatus verified status="pending" />',
    },
  },
};
export const Example6: Story = {
  name: "Status unverified",
  args: { status: "unverified" },
  render: (args) => (
    <InteractiveExample name="IdentityVerificationStatus" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "IdentityVerificationStatus",
      fields: [{ name: "verified", expression: "true" }],
      explicit: ["status"],
      defaults: { verified: "false", variant: '"stroke"' },
      imports:
        'import { IdentityVerificationStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: '<IdentityVerificationStatus verified status="unverified" />',
    },
  },
};
export const Example7: Story = {
  name: "Status expired",
  args: { status: "expired" },
  render: (args) => (
    <InteractiveExample name="IdentityVerificationStatus" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "IdentityVerificationStatus",
      fields: [{ name: "verified", expression: "true" }],
      explicit: ["status"],
      defaults: { verified: "false", variant: '"stroke"' },
      imports:
        'import { IdentityVerificationStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: '<IdentityVerificationStatus verified status="expired" />',
    },
  },
};
export const Example8: Story = {
  name: "Status rejected",
  args: { status: "rejected" },
  render: (args) => (
    <InteractiveExample name="IdentityVerificationStatus" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "IdentityVerificationStatus",
      fields: [{ name: "verified", expression: "true" }],
      explicit: ["status"],
      defaults: { verified: "false", variant: '"stroke"' },
      imports:
        'import { IdentityVerificationStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: '<IdentityVerificationStatus verified status="rejected" />',
    },
  },
};
