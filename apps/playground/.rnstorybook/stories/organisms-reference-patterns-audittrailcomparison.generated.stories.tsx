import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Workflows/AuditTrailComparison",
  id: "organisms-reference-patterns-audittrailcomparison",
  component: getFixture("AuditTrailComparison").component,
  args: {
    ...{ showUnchanged: false },
    ...getFixture("AuditTrailComparison").props,
  },
  argTypes: {
    changes: {
      control: false,
      description: "",
      type: { name: "other", value: "ChangeRecord[]", required: true },
      table: { type: { summary: "ChangeRecord[]" } },
    },
    showUnchanged: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-audittrailcomparison",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="AuditTrailComparison" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "AuditTrailComparison",
      fields: [
        {
          name: "changes",
          expression:
            '[{id:"1",label:"Pickup location",before:"Gate 1",after:"Gate 2",changedBy:"Driver",changedAt:"Today"}]',
        },
      ],
      explicit: [],
      defaults: { showUnchanged: "false" },
      imports: 'import { AuditTrailComparison } from "@orrb/pulse";',
      setup: "",
      code: '<AuditTrailComparison\n  changes={[{id:"1",label:"Pickup location",before:"Gate 1",after:"Gate 2",changedBy:"Driver",changedAt:"Today"}]}\n/>',
    },
  },
};
