import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title:
    "Domain components/Safety & verification/OrganizationVerificationBadge",
  id: "rides-organizationverificationbadge",
  component: getFixture("OrganizationVerificationBadge").component,
  args: {
    ...{ verified: true, variant: "stroke" },
    ...getFixture("OrganizationVerificationBadge").props,
  },
  argTypes: {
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
    name: {
      control: "text",
      description: "Name to display.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    verified: {
      control: "boolean",
      description:
        "Legacy callers are verified unless an explicit status or false is supplied.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    status: {
      control: "select",
      options: ["pending", "verified", "unverified", "expired", "rejected"],
      description: "",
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
    pulseDocId: "rides-organizationverificationbadge",
    docs: {
      description: {
        component:
          "Organization verification lifecycle badge with flexible name and explicit status.",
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
    <InteractiveExample name="OrganizationVerificationBadge" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "OrganizationVerificationBadge",
      fields: [
        { name: "name", expression: '"ORRB Corporate"' },
        { name: "status", expression: '"verified"' },
      ],
      explicit: [],
      defaults: { verified: "true", variant: '"stroke"' },
      imports:
        'import { OrganizationVerificationBadge } from "@orrb/pulse-rides";',
      setup: "",
      code: '<OrganizationVerificationBadge name="ORRB Corporate" status="verified" />',
    },
  },
};
export const Example1: Story = {
  name: "Verified off",
  args: { verified: false },
  render: (args) => (
    <InteractiveExample name="OrganizationVerificationBadge" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "OrganizationVerificationBadge",
      fields: [
        { name: "name", expression: '"ORRB Corporate"' },
        { name: "status", expression: '"verified"' },
      ],
      explicit: ["verified"],
      defaults: { verified: "true", variant: '"stroke"' },
      imports:
        'import { OrganizationVerificationBadge } from "@orrb/pulse-rides";',
      setup: "",
      code: '<OrganizationVerificationBadge name="ORRB Corporate" status="verified" verified={false} />',
    },
  },
};
export const Example2: Story = {
  name: "Variant: Standard",
  args: { variant: "standard" },
  render: (args) => (
    <InteractiveExample name="OrganizationVerificationBadge" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "OrganizationVerificationBadge",
      fields: [
        { name: "name", expression: '"ORRB Corporate"' },
        { name: "status", expression: '"verified"' },
      ],
      explicit: ["variant"],
      defaults: { verified: "true", variant: '"stroke"' },
      imports:
        'import { OrganizationVerificationBadge } from "@orrb/pulse-rides";',
      setup: "",
      code: '<OrganizationVerificationBadge name="ORRB Corporate" status="verified" variant="standard" />',
    },
  },
};
export const Example3: Story = {
  name: "Variant: Stroke",
  args: { variant: "stroke" },
  render: (args) => (
    <InteractiveExample name="OrganizationVerificationBadge" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "OrganizationVerificationBadge",
      fields: [
        { name: "name", expression: '"ORRB Corporate"' },
        { name: "status", expression: '"verified"' },
      ],
      explicit: ["variant"],
      defaults: { verified: "true", variant: '"stroke"' },
      imports:
        'import { OrganizationVerificationBadge } from "@orrb/pulse-rides";',
      setup: "",
      code: '<OrganizationVerificationBadge name="ORRB Corporate" status="verified" variant="stroke" />',
    },
  },
};
export const Example4: Story = {
  name: "Status verified",
  args: { status: "verified" },
  render: (args) => (
    <InteractiveExample name="OrganizationVerificationBadge" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "OrganizationVerificationBadge",
      fields: [
        { name: "name", expression: '"ORRB Corporate"' },
        { name: "status", expression: '"verified"' },
      ],
      explicit: ["status"],
      defaults: { verified: "true", variant: '"stroke"' },
      imports:
        'import { OrganizationVerificationBadge } from "@orrb/pulse-rides";',
      setup: "",
      code: '<OrganizationVerificationBadge name="ORRB Corporate" status="verified" />',
    },
  },
};
export const Example5: Story = {
  name: "Status pending",
  args: { status: "pending" },
  render: (args) => (
    <InteractiveExample name="OrganizationVerificationBadge" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "OrganizationVerificationBadge",
      fields: [
        { name: "name", expression: '"ORRB Corporate"' },
        { name: "status", expression: '"verified"' },
      ],
      explicit: ["status"],
      defaults: { verified: "true", variant: '"stroke"' },
      imports:
        'import { OrganizationVerificationBadge } from "@orrb/pulse-rides";',
      setup: "",
      code: '<OrganizationVerificationBadge name="ORRB Corporate" status="pending" />',
    },
  },
};
export const Example6: Story = {
  name: "Status unverified",
  args: { status: "unverified" },
  render: (args) => (
    <InteractiveExample name="OrganizationVerificationBadge" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "OrganizationVerificationBadge",
      fields: [
        { name: "name", expression: '"ORRB Corporate"' },
        { name: "status", expression: '"verified"' },
      ],
      explicit: ["status"],
      defaults: { verified: "true", variant: '"stroke"' },
      imports:
        'import { OrganizationVerificationBadge } from "@orrb/pulse-rides";',
      setup: "",
      code: '<OrganizationVerificationBadge name="ORRB Corporate" status="unverified" />',
    },
  },
};
export const Example7: Story = {
  name: "Status expired",
  args: { status: "expired" },
  render: (args) => (
    <InteractiveExample name="OrganizationVerificationBadge" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "OrganizationVerificationBadge",
      fields: [
        { name: "name", expression: '"ORRB Corporate"' },
        { name: "status", expression: '"verified"' },
      ],
      explicit: ["status"],
      defaults: { verified: "true", variant: '"stroke"' },
      imports:
        'import { OrganizationVerificationBadge } from "@orrb/pulse-rides";',
      setup: "",
      code: '<OrganizationVerificationBadge name="ORRB Corporate" status="expired" />',
    },
  },
};
export const Example8: Story = {
  name: "Status rejected",
  args: { status: "rejected" },
  render: (args) => (
    <InteractiveExample name="OrganizationVerificationBadge" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "OrganizationVerificationBadge",
      fields: [
        { name: "name", expression: '"ORRB Corporate"' },
        { name: "status", expression: '"verified"' },
      ],
      explicit: ["status"],
      defaults: { verified: "true", variant: '"stroke"' },
      imports:
        'import { OrganizationVerificationBadge } from "@orrb/pulse-rides";',
      setup: "",
      code: '<OrganizationVerificationBadge name="ORRB Corporate" status="rejected" />',
    },
  },
};
export const Example9: Story = {
  name: "Long organization name",
  args: { name: "Hyderabad Technology Park Corporate Commuter Association" },
  render: (args) => (
    <InteractiveExample name="OrganizationVerificationBadge" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "OrganizationVerificationBadge",
      fields: [
        { name: "name", expression: '"ORRB Corporate"' },
        { name: "status", expression: '"verified"' },
      ],
      explicit: ["name"],
      defaults: { verified: "true", variant: '"stroke"' },
      imports:
        'import { OrganizationVerificationBadge } from "@orrb/pulse-rides";',
      setup: "",
      code: '<OrganizationVerificationBadge\n  name="Hyderabad Technology Park Corporate Commuter Association"\n  status="verified"\n/>',
    },
  },
};
