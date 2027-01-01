import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Disclosure/CollapsibleContainer",
  id: "molecules-display-collapsiblecontainer",
  component: getFixture("CollapsibleContainer").component,
  args: {
    ...{ defaultOpen: false, disabled: false, size: "medium" },
    ...getFixture("CollapsibleContainer").props,
  },
  argTypes: {
    title: {
      control: "text",
      description: "Visible heading of the disclosure.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    size: {
      control: "select",
      options: ["small", "medium", "large"],
      description: "Header and content density.",
      type: {
        name: "enum",
        value: ["small", "medium", "large"],
        required: false,
      },
      table: {
        type: { summary: '"small" | "medium" | "large" | undefined' },
        defaultValue: { summary: '"medium"' },
      },
    },
    disabled: {
      control: "boolean",
      description: "Prevents opening or closing the section.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    open: {
      control: "boolean",
      description: "Current expansion when controlled.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    defaultOpen: {
      control: "boolean",
      description: "Initial expansion when uncontrolled.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    description: {
      control: "text",
      description: "Optional supporting information below the heading.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    onOpenChange: {
      control: false,
      description:
        "Called with the next expanded state when the header is activated.",
      type: {
        name: "other",
        value: "((open: boolean) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((open: boolean) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-collapsiblecontainer",
    docs: {
      description: {
        component:
          "Compatibility name for Accordion. Uses the shared component implementation.",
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
    <InteractiveExample name="CollapsibleContainer" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CollapsibleContainer",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
        { name: "open", expression: "false" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: { defaultOpen: "false", disabled: "false", size: '"medium"' },
      imports:
        'import { CollapsibleContainer } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<CollapsibleContainer\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  open={false}\n>\n  <Text>Your morning commute</Text>\n</CollapsibleContainer>',
    },
  },
};
export const Example1: Story = {
  name: "Default open on",
  args: { defaultOpen: true },
  render: (args) => (
    <InteractiveExample name="CollapsibleContainer" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CollapsibleContainer",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
        { name: "open", expression: "false" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["defaultOpen"],
      defaults: { defaultOpen: "false", disabled: "false", size: '"medium"' },
      imports:
        'import { CollapsibleContainer } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<CollapsibleContainer\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  open={false}\n  defaultOpen\n>\n  <Text>Your morning commute</Text>\n</CollapsibleContainer>',
    },
  },
};
export const Example2: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => (
    <InteractiveExample name="CollapsibleContainer" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CollapsibleContainer",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
        { name: "open", expression: "false" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["open"],
      defaults: { defaultOpen: "false", disabled: "false", size: '"medium"' },
      imports:
        'import { CollapsibleContainer } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<CollapsibleContainer\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  open\n>\n  <Text>Your morning commute</Text>\n</CollapsibleContainer>',
    },
  },
};
export const Example3: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => (
    <InteractiveExample name="CollapsibleContainer" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CollapsibleContainer",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
        { name: "open", expression: "false" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["disabled"],
      defaults: { defaultOpen: "false", disabled: "false", size: '"medium"' },
      imports:
        'import { CollapsibleContainer } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<CollapsibleContainer\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  open={false}\n  disabled\n>\n  <Text>Your morning commute</Text>\n</CollapsibleContainer>',
    },
  },
};
export const Example4: Story = {
  name: "Size: Small",
  args: { size: "small" },
  render: (args) => (
    <InteractiveExample name="CollapsibleContainer" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CollapsibleContainer",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
        { name: "open", expression: "false" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["size"],
      defaults: { defaultOpen: "false", disabled: "false", size: '"medium"' },
      imports:
        'import { CollapsibleContainer } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<CollapsibleContainer\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  open={false}\n  size="small"\n>\n  <Text>Your morning commute</Text>\n</CollapsibleContainer>',
    },
  },
};
export const Example5: Story = {
  name: "Size: Medium",
  args: { size: "medium" },
  render: (args) => (
    <InteractiveExample name="CollapsibleContainer" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CollapsibleContainer",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
        { name: "open", expression: "false" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["size"],
      defaults: { defaultOpen: "false", disabled: "false", size: '"medium"' },
      imports:
        'import { CollapsibleContainer } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<CollapsibleContainer\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  open={false}\n  size="medium"\n>\n  <Text>Your morning commute</Text>\n</CollapsibleContainer>',
    },
  },
};
export const Example6: Story = {
  name: "Size: Large",
  args: { size: "large" },
  render: (args) => (
    <InteractiveExample name="CollapsibleContainer" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CollapsibleContainer",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
        { name: "open", expression: "false" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["size"],
      defaults: { defaultOpen: "false", disabled: "false", size: '"medium"' },
      imports:
        'import { CollapsibleContainer } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<CollapsibleContainer\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  open={false}\n  size="large"\n>\n  <Text>Your morning commute</Text>\n</CollapsibleContainer>',
    },
  },
};
