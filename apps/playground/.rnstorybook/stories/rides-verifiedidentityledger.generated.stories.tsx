import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Safety & verification/VerifiedIdentityLedger",
  id: "rides-verifiedidentityledger",
  component: getFixture("VerifiedIdentityLedger").component,
  args: { ...{}, ...getFixture("VerifiedIdentityLedger").props },
  argTypes: {
    summary: {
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
    evidence: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "VerificationEvidence[] | undefined",
        required: false,
      },
      table: {
        type: { summary: "VerificationEvidence[] | undefined" },
        defaultValue: { summary: "[]" },
      },
    },
    onInspect: {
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
    pulseDocId: "rides-verifiedidentityledger",
    docs: {
      description: {
        component:
          "Typed verification evidence with optional inspection disclosure.",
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
    <InteractiveExample name="VerifiedIdentityLedger" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "VerifiedIdentityLedger",
      fields: [
        {
          name: "summary",
          expression: '"Demo: employer and driving licence checks recorded."',
        },
        {
          name: "evidence",
          expression:
            '[{id:"license",label:"Driving licence",status:"verified"},{id:"induction",label:"Safety induction",status:"pending"}]',
        },
      ],
      explicit: [],
      defaults: { evidence: "[]" },
      imports: 'import { VerifiedIdentityLedger } from "@orrb/pulse-rides";',
      setup: "",
      code: '<VerifiedIdentityLedger\n  summary="Demo: employer and driving licence checks recorded."\n  evidence={[{id:"license",label:"Driving licence",status:"verified"},{id:"induction",label:"Safety induction",status:"pending"}]}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "No evidence",
  args: { evidence: [], summary: "" },
  render: (args) => (
    <InteractiveExample name="VerifiedIdentityLedger" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "VerifiedIdentityLedger",
      fields: [
        {
          name: "summary",
          expression: '"Demo: employer and driving licence checks recorded."',
        },
        {
          name: "evidence",
          expression:
            '[{id:"license",label:"Driving licence",status:"verified"},{id:"induction",label:"Safety induction",status:"pending"}]',
        },
      ],
      explicit: ["evidence", "summary"],
      defaults: { evidence: "[]" },
      imports: 'import { VerifiedIdentityLedger } from "@orrb/pulse-rides";',
      setup: "",
      code: '<VerifiedIdentityLedger summary="" evidence={[]} />',
    },
  },
};
export const Example2: Story = {
  name: "Expired evidence",
  args: {
    evidence: [{ id: "license", label: "Driving licence", status: "expired" }],
  },
  render: (args) => (
    <InteractiveExample name="VerifiedIdentityLedger" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "VerifiedIdentityLedger",
      fields: [
        {
          name: "summary",
          expression: '"Demo: employer and driving licence checks recorded."',
        },
        {
          name: "evidence",
          expression:
            '[{id:"license",label:"Driving licence",status:"verified"},{id:"induction",label:"Safety induction",status:"pending"}]',
        },
      ],
      explicit: ["evidence"],
      defaults: { evidence: "[]" },
      imports: 'import { VerifiedIdentityLedger } from "@orrb/pulse-rides";',
      setup: "",
      code: '<VerifiedIdentityLedger\n  summary="Demo: employer and driving licence checks recorded."\n  evidence={[\n    {\n      "id": "license",\n      "label": "Driving licence",\n      "status": "expired"\n    }\n  ]}\n/>',
    },
  },
};
